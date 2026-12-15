"""Private, incremental storage for REQ-CONSUMPTION-HISTORY."""

from __future__ import annotations

import asyncio
import hashlib
import logging
import math
import sqlite3
from contextlib import closing
from dataclasses import astuple
from datetime import datetime
from pathlib import Path
from uuid import uuid4

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from ..domain.consumption import QUARTER, History, Interval, quarter, retention_start

_LOGGER = logging.getLogger(__name__)
_STORAGE_ERRORS = (sqlite3.Error, OSError, TypeError, ValueError, OverflowError)


def archive_path(hass: HomeAssistant, entry_id: str) -> Path:
    key = hashlib.sha256(entry_id.encode()).hexdigest()
    return Path(hass.config.path(".storage", f"sax_power.consumption.{key}.sqlite"))


def _open(path: Path) -> sqlite3.Connection:
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists():
        path.touch(mode=0o600)
    db = sqlite3.connect(path)
    try:
        version = db.execute("PRAGMA user_version").fetchone()[0]
        if version == 0:
            with db:
                db.execute("BEGIN")
                db.execute(
                    "CREATE TABLE settings (id INTEGER PRIMARY KEY, recording INTEGER,"
                    " planning INTEGER)"
                )
                db.execute(
                    "CREATE TABLE quarters (start INTEGER PRIMARY KEY, seconds REAL,"
                    " wh REAL, source TEXT, issued REAL, short_w REAL, seasonal_w REAL,"
                    " solar INTEGER)"
                )
                db.execute("PRAGMA user_version=1")
        elif version != 1:
            raise ValueError("Unsupported history format")
    except BaseException:
        db.close()
        raise
    return db


def _restore(path: Path, now: datetime) -> tuple[bool, bool, History]:
    assert now.tzinfo is not None
    if not path.exists():
        return False, False, History(now.tzinfo, [])
    with closing(_open(path)) as db, db:
        cutoff = retention_start(now)
        db.execute("DELETE FROM quarters WHERE start < ?", (cutoff,))
        settings = db.execute(
            "SELECT recording, planning FROM settings WHERE id=1"
        ).fetchone()
        if settings is None:
            settings = (0, 0)
        if settings not in ((0, 0), (1, 0), (1, 1)):
            raise ValueError("Invalid history settings")
        rows = []
        for record in db.execute("SELECT * FROM quarters ORDER BY start"):
            row = Interval(*record)
            if (
                row.start % QUARTER
                or row.start > quarter(now.timestamp()) + QUARTER
                or not 0 <= row.seconds <= QUARTER
                or row.source not in (None, "battery", "meter", "mixed")
                or (row.source is None) != (row.seconds == 0)
                or (row.seconds == 0 and row.wh != 0)
                or row.wh < 0
                or not math.isfinite(row.wh)
                or (row.issued is None)
                != (row.short_w is None and row.seasonal_w is None)
                or (
                    row.issued is not None and not 0 < row.start - row.issued <= QUARTER
                )
                or (
                    row.solar is not None
                    and (
                        row.issued is None
                        or row.solar % QUARTER
                        or row.solar < row.issued
                    )
                )
                or any(
                    value is not None and (not math.isfinite(value) or value < 0)
                    for value in (row.short_w, row.seasonal_w)
                )
            ):
                raise ValueError("Invalid quarter")
            rows.append(row)
        return bool(settings[0]), bool(settings[1]), History(now.tzinfo, rows)


def _save(
    path: Path,
    rows: list[Interval],
    cutoff: int,
    switches: tuple[bool, bool],
    clear: bool,
) -> None:
    with closing(_open(path)) as db, db:
        db.execute("REPLACE INTO settings VALUES (1, ?, ?)", switches)
        if clear:
            db.execute("DELETE FROM quarters")
        else:
            db.executemany(
                "REPLACE INTO quarters VALUES (?,?,?,?,?,?,?,?)",
                (astuple(item) for item in rows),
            )
            db.execute("DELETE FROM quarters WHERE start < ?", (cutoff,))


class ConsumptionStore:
    """Serialize only changed quarters outside the device lock and event loop."""

    def __init__(self, hass: HomeAssistant, entry_id: str) -> None:
        self.hass = hass
        self.entry_id = entry_id
        self.history = History(dt_util.DEFAULT_TIME_ZONE, [])
        self.recording = False
        self.planning = False
        self.revision = uuid4().hex
        self.error = False
        self._loaded = False
        self._lock = asyncio.Lock()
        self._dirty: set[int] = set()
        self._next_save = 0.0
        self._cutoff = 0
        self._task: asyncio.Task[None] | None = None

    async def async_load(self) -> None:
        now = dt_util.now()
        try:
            self.recording, self.planning, self.history = (
                await self.hass.async_add_executor_job(
                    _restore, archive_path(self.hass, self.entry_id), now
                )
            )
        except _STORAGE_ERRORS:
            self.error = True
            _LOGGER.exception("Verbrauchshistorie konnte nicht geladen werden")
            return
        self._loaded = True
        self._cutoff = retention_start(now)

    def updated(self, now: datetime) -> None:
        """Checkpoint open intervals, including the pending next forecast."""
        if not self._loaded:
            return
        stamp = now.timestamp()
        if self.recording:
            current = quarter(stamp)
            self._dirty.update((current - QUARTER, current, current + QUARTER))
        if stamp < self._next_save or self._task is not None:
            return
        self._next_save = stamp + 60
        if self._dirty or (self.history.rows and self._cutoff < retention_start(now)):
            self._task = self.hass.async_create_task(self._flush())

    async def _commit(
        self, switches: tuple[bool, bool], *, clear: bool = False
    ) -> None:
        now = dt_util.now()
        cutoff = retention_start(now)
        pending = self._dirty
        self._dirty = set()
        rows = [self.history.rows[k] for k in pending if k in self.history.rows]
        try:
            await self.hass.async_add_executor_job(
                _save,
                archive_path(self.hass, self.entry_id),
                rows,
                cutoff,
                switches,
                clear,
            )
        except _STORAGE_ERRORS as err:
            self._dirty.update(pending)
            self.error = True
            raise HomeAssistantError("History storage failed") from err
        if clear:
            self.history = History(self.history.zone, [])
            self._dirty.clear()
        elif cutoff != self._cutoff:
            self.history.prune(cutoff)
        self._cutoff = cutoff
        self.error = False

    async def _flush(self) -> None:
        try:
            async with self._lock:
                if self._loaded:
                    await self._commit((self.recording, self.planning))
        except HomeAssistantError:
            _LOGGER.exception("Verbrauchshistorie konnte nicht gespeichert werden")
        finally:
            self._task = None

    async def async_change(
        self, revision: str, action: str, enabled: bool, confirmed: bool
    ) -> None:
        """Apply one explicit action, preserving the previous state on failure."""
        async with self._lock:
            if not self._loaded or revision != self.revision:
                raise HomeAssistantError("History state changed")
            recording, planning = self.recording, self.planning
            if action == "recording":
                recording = enabled
                planning = recording and planning
            elif action == "planning" and recording:
                planning = enabled
            elif action != "clear" or not confirmed:
                raise HomeAssistantError("Invalid history action")
            await self._commit((recording, planning), clear=action == "clear")
            if recording != self.recording:
                self.history.interrupt()
            self.recording, self.planning = recording, planning
            self.revision = uuid4().hex

    async def async_shutdown(self) -> None:
        if self._task is not None:
            await self._task
        async with self._lock:
            if self._loaded and self._dirty:
                try:
                    await self._commit((self.recording, self.planning))
                except HomeAssistantError:
                    _LOGGER.exception(
                        "Verbrauchshistorie beim Entladen nicht gespeichert"
                    )
            self._loaded = False
