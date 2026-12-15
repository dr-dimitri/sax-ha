"""Observed residual demand and seasonal comparisons (REQ-CONSUMPTION-HISTORY)."""

from __future__ import annotations

import math
from bisect import bisect_left
from dataclasses import dataclass, field, replace
from datetime import date, datetime, timedelta, tzinfo
from functools import lru_cache
from statistics import median

QUARTER = 900
MIN_COVERAGE = 720
SEASON_DAYS = 21
MIN_DAYS = 3


def quarter(timestamp: float) -> int:
    return math.floor(timestamp / QUARTER) * QUARTER


def retention_start(now: datetime) -> int:
    """Keep 24 calendar months, including the corresponding day two years ago."""
    try:
        first = now.date().replace(year=now.year - 2)
    except ValueError:  # February 29
        first = now.date().replace(year=now.year - 2, day=28)
    return int(datetime.combine(first, datetime.min.time(), now.tzinfo).timestamp())


@dataclass(frozen=True, slots=True)
class Interval:
    """UTC quarter, including predictions issued strictly before its start."""

    start: int
    seconds: float = 0
    wh: float = 0
    source: str | None = None
    issued: float | None = None
    short_w: float | None = None
    seasonal_w: float | None = None
    solar: int | None = None

    def add(self, seconds: float, watts: float, source: str) -> Interval:
        duration = min(QUARTER - self.seconds, seconds)
        return replace(
            self,
            seconds=self.seconds + duration,
            wh=self.wh + watts * duration / 3600,
            source=source if self.source in (None, source) else "mixed",
        )


@dataclass(frozen=True, slots=True)
class Comparison:
    watts: float | None
    used: tuple[date, ...]
    excluded: dict[date, str]


def _near(day: date, target: date) -> bool:
    # Use actual calendar days around the anniversary, including Dec/Jan.
    year = (
        day.year
        + (day.month == 12 and target.month == 1)
        - (day.month == 1 and target.month == 12)
    )
    try:
        anniversary = target.replace(year=year)
    except ValueError:
        anniversary = target.replace(year=year, day=28)
    return abs((day - anniversary).days) <= SEASON_DAYS


@lru_cache(maxsize=8)
def _season(target: date) -> tuple[date, ...]:
    # REQ-CONSUMPTION-HISTORY: reuse the same calendar selection for up to
    # 96 slots per day. Full exclusion lists are needed only by the UI.
    return tuple(
        day
        for offset in range(1, 736)
        if _near(day := target - timedelta(days=offset), target)
        and (day.weekday() < 5) == (target.weekday() < 5)
    )


def compare(intervals: list[Interval], target: datetime, as_of: float) -> Comparison:
    """Group both occurrences of a repeated local hour under one comparison day."""
    totals: dict[date, tuple[float, float]] = {}
    excluded: dict[date, str] = {}
    limit = min(as_of, target.timestamp())
    for item in intervals:
        if item.start + QUARTER > limit:
            continue
        local = datetime.fromtimestamp(item.start, target.tzinfo)
        if (local.hour, local.minute) != (target.hour, target.minute):
            continue
        day = local.date()
        if day == target.date():
            continue
        if not _near(day, target.date()):
            excluded[day] = "season"
        elif (day.weekday() < 5) != (target.weekday() < 5):
            excluded[day] = "weekday"
        else:
            seconds, wh = totals.get(day, (0.0, 0.0))
            totals[day] = seconds + item.seconds, wh + item.wh
    powers: dict[date, float] = {}
    for day, (seconds, wh) in totals.items():
        if seconds < MIN_COVERAGE:
            excluded[day] = "coverage"
        else:
            powers[day] = wh * 3600 / seconds
    return Comparison(
        median(powers.values()) if len(powers) >= MIN_DAYS else None,
        tuple(sorted(powers)),
        excluded,
    )


@dataclass(frozen=True, slots=True)
class LoadProfile:
    """A fixed sequence of real 15-minute loads, anchored in UTC."""

    start: int
    watts: tuple[float, ...]
    _cumulative: tuple[float, ...] = field(init=False, repr=False)

    def __post_init__(self) -> None:
        energy = [0.0]
        for power in self.watts:
            if not math.isfinite(power) or power < 0:
                raise ValueError("Invalid consumption forecast")
            energy.append(energy[-1] + power / 4)
        object.__setattr__(self, "_cumulative", tuple(energy))

    def wh_at(self, timestamp: float) -> float:
        """Cumulative energy up to an instant, including the partial quarter."""
        elapsed = max(0.0, timestamp - self.start)
        index = int(elapsed // QUARTER)
        if index >= len(self.watts):
            return self._cumulative[-1]
        return self._cumulative[index] + self.watts[index] * (elapsed % QUARTER) / 3600

    def energy(self, start: datetime, end: datetime) -> float:
        return max(0.0, self.wh_at(end.timestamp()) - self.wh_at(start.timestamp()))

    def solar_start(
        self,
        now: datetime,
        pv: tuple[tuple[datetime, datetime, float], ...],
        fallback_w: float | None = None,
    ) -> datetime | None:
        """Validate a still active plan without moving its original end.

        A later PV pair may fall beyond the known profile. Only for that
        validity check use the live observation frozen with the plan.
        """
        previous: datetime | None = None
        for left, _, solar_w in pv:
            index = (int(left.timestamp()) - self.start) // QUARTER
            if left < now or index < 0:
                continue
            demand = self.watts[index] if index < len(self.watts) else fallback_w
            if demand is not None and solar_w > 0 and solar_w >= demand:
                if (
                    previous is not None
                    and (left - previous).total_seconds() == QUARTER
                ):
                    return previous
                previous = left
            else:
                previous = None
        return None

    def hours_until(self, origin: float, wh: float) -> float:
        """First time the cumulative demand reaches wh, or infinity if unknown."""
        if wh <= 0:
            return 0.0
        initial = self.wh_at(origin)
        energy = initial + wh
        if energy <= initial:
            return 0.0
        i = bisect_left(self._cumulative, energy)
        if i >= len(self._cumulative):
            return math.inf
        elapsed = (self.start - origin + (i - 1) * QUARTER) / 3600
        return elapsed + (energy - self._cumulative[i - 1]) / self.watts[i - 1]


class History:
    """Index by local clock time once, then reuse each quarter's comparisons."""

    def __init__(self, zone: tzinfo, rows: list[Interval]) -> None:
        self.zone = zone
        self.rows: dict[int, Interval] = {}
        self._clock: dict[int, dict[tuple[date, int], Interval]] = {}
        self._power: dict[int, float | None] = {}
        self._as_of: int | None = None
        self._previous: tuple[float, float, str] | None = None
        for row in rows:
            self.put(row)

    def _index(self, local: datetime) -> dict[tuple[date, int], Interval]:
        return self._clock.setdefault(local.hour * 60 + local.minute, {})

    def put(self, row: Interval) -> None:
        self.rows[row.start] = row
        local = datetime.fromtimestamp(row.start, self.zone)
        self._index(local)[local.date(), local.fold] = row

    def prune(self, before: int) -> None:
        for tick in tuple(self.rows):
            if tick < before:
                del self.rows[tick]
                local = datetime.fromtimestamp(tick, self.zone)
                del self._index(local)[local.date(), local.fold]
        self._power.clear()

    def comparison(self, tick: int, now: float) -> Comparison:
        local = datetime.fromtimestamp(tick, self.zone)
        return compare(list(self._index(local).values()), local, quarter(now))

    def _watts(self, tick: int, now: float) -> float | None:
        current = quarter(now)
        if current != self._as_of:
            self._as_of = current
            self._power.clear()
        if tick not in self._power:
            local = datetime.fromtimestamp(tick, self.zone)
            clock = self._index(local)
            rows = [
                row
                for day in _season(local.date())
                for fold in (0, 1)
                if (row := clock.get((day, fold))) is not None
            ]
            self._power[tick] = compare(rows, local, current).watts
        return self._power[tick]

    def interrupt(self) -> None:
        self._previous = None

    def observe(self, now: float, watts: float, source: str, max_gap: float) -> None:
        """Split actual measured seconds at UTC boundaries. Never span a gap."""
        previous = self._previous
        if previous is not None and now <= previous[0]:
            return
        self._previous = (now, watts, source)
        if previous is None or now - previous[0] > max_gap:
            return
        left, value, origin = previous
        while left < now:
            tick = quarter(left)
            end = min(now, tick + QUARTER)
            row = self.rows.get(tick, Interval(tick))
            self.put(row.add(end - left, value, origin))
            left = end

    def predict(self, now: float, short_w: float | None, solar: int | None) -> None:
        """Store only the last available issue for the next unopened quarter."""
        tick = quarter(now) + QUARTER
        seasonal_w = self._watts(tick, now)
        row = self.rows.get(tick)
        if row is not None and (row.seconds or (row.issued or 0) >= now):
            return
        if seasonal_w is None and short_w is None:
            return
        self.put(
            Interval(
                tick, issued=now, short_w=short_w, seasonal_w=seasonal_w, solar=solar
            )
        )

    def forecast(
        self, now: datetime, pv: tuple[tuple[datetime, datetime, float], ...]
    ) -> tuple[LoadProfile | None, datetime | None]:
        """Require complete history through both PV-covering quarters."""
        instant = now.timestamp()
        start = quarter(instant)
        powers: list[float] = []
        if not pv:
            return None, None
        end = int(pv[-1][0].timestamp())
        # Retain contiguous later slots for revalidating confirmed plans.
        # A gap after a qualifying pair must not suppress a valid forecast.
        for tick in range(start, end + 1, QUARTER):
            value = self._watts(tick, instant)
            if value is None:
                break
            powers.append(value)
        profile = LoadProfile(start, tuple(powers))
        solar = profile.solar_start(now, pv)
        if solar is None and start + len(powers) * QUARTER <= end:
            return None, None
        return profile, solar
