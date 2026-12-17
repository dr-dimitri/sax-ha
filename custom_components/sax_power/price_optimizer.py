"""Preisoptimiertes Laden: Auswertung der Preisdaten und Ladeplanung.

Reine Rechen- und Auswertungslogik ohne jeden Modbus-Zugriff (siehe
AGENTS.md: sämtliche Register-Reads/-Writes gehören in den Coordinator).
Dieses Modul liest ausschließlich Home-Assistant-Zustände - den vom
Anwender im Options Flow ausgewählten Strompreis-Sensor sowie optional
einen PV-Prognose-Sensor - und leitet daraus ab, ob und wann aus dem Netz
geladen werden soll. Den normalisierten Prognosewert stellt es außerdem
dem Coordinator für die optionale Freigabe des netzdienlichen Ladens bereit.
Der Coordinator übernimmt alle Entscheidungen und setzt sie über den
vorhandenen SunSpec-Schreibpfad um.

Siehe anforderung.yaml, REQ-DYNAMIC-PRICE-CHARGE.
"""

from __future__ import annotations

import asyncio
import logging
import math
from collections.abc import Iterable, Mapping, Sequence, Sized
from dataclasses import dataclass, replace
from datetime import UTC, datetime, timedelta
from itertools import pairwise
from typing import TYPE_CHECKING, Any

from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.event import (
    async_track_point_in_utc_time,
    async_track_state_change_event,
    async_track_time_interval,
)
from homeassistant.util import dt as dt_util

from .const import (
    CONF_GRID_SERVING_PV_FORECAST_SENSOR,
    CONF_INTERNAL_PV_FORECAST,
    CONF_PRICE_ATTRIBUTE,
    CONF_PRICE_SENSOR,
    CONF_PRICE_UNIT,
    CONF_PV_FORECAST_FACTOR,
    CONF_PV_FORECAST_SENSOR,
    DEFAULT_PRICE_SLOT_MINUTES,
    DEFAULT_PRICE_UNIT,
    DEFAULT_PV_FORECAST_FACTOR,
    PRICE_EVAL_INTERVAL,
    PRICE_PLAN_HORIZON_HOURS,
    PRICE_STATUS_CHARGING,
    PRICE_STATUS_NO_PRICE_DATA,
    PRICE_STATUS_OFF,
    PRICE_STATUS_PAUSED_MAX_SOC,
    PRICE_STATUS_PV_FORECAST_COVERS,
    PRICE_STATUS_WAITING,
    PRICE_STRATEGY_ABSOLUTE,
    PRICE_STRATEGY_OFF,
    PRICE_STRATEGY_RELATIVE,
    PRICE_STRATEGY_SMART,
)
from .domain.charge_curve import GridChargeCurve
from .domain.forecast import normalize_energy_kwh
from .domain.price_units import price_in_eur_kwh, unit_factor
from .domain.tariff import QuoteSource, TariffType, is_valid_import_price
from .infrastructure.price_plan_store import (
    PricePlanCycleState,
    PricePlanCycleStore,
    PricePlanInterval,
    SmartBudgetInputs,
)

if TYPE_CHECKING:
    from .coordinator import SaxPowerCoordinator

_LOGGER = logging.getLogger(__name__)

# Attributnamen, unter denen verbreitete Strompreis-Integrationen ihre
# Preisvorschau ablegen. Gruppenweise geprüft (erste Gruppe, die überhaupt
# Slots liefert, gewinnt), damit Sensoren mit mehreren parallelen
# Darstellungen nicht doppelt eingelesen werden:
#   ("raw_today", "raw_tomorrow")  Nordpool, EPEX Spot
#   ("today", "tomorrow")          Tibber (Listen aus Zahlen)
#   ("data",)                      ENTSO-e, Awattar
#   ("forecast",)/("prices",)      diverse Template-/HACS-Sensoren
# Über CONF_PRICE_ATTRIBUTE lässt sich stattdessen ein einzelnes Attribut
# fest vorgeben, falls die Automatik bei einem Sensor danebenliegt.
ATTRIBUTE_GROUPS: tuple[tuple[str, ...], ...] = (
    ("raw_today", "raw_tomorrow"),
    ("today", "tomorrow"),
    ("data",),
    ("forecast",),
    ("prices",),
    ("price_data",),
    ("raw_two_days",),
)

# Schlüssel innerhalb eines Listeneintrags (dict), unter denen Startzeit
# bzw. Preis stehen können - in dieser Reihenfolge geprüft.
_START_KEYS = (
    "start",
    "start_time",
    "startsAt",
    "starts_at",
    "from",
    "time",
    "datetime",
    "hour",
    "start_timestamp",
)
_END_KEYS = ("end", "end_time", "endsAt", "ends_at", "to", "end_timestamp")
_PRICE_KEYS = (
    "value",
    "price",
    "total",
    "cost",
    "marketprice",
    "price_per_kwh",
    "amount",
)


@dataclass(frozen=True)
class PriceSlot:
    """Ein Preis-Zeitfenster (üblicherweise 60 oder 15 Minuten)."""

    start: datetime
    end: datetime
    price: float

    def overlaps(self, moment: datetime) -> bool:
        instant = _instant(moment)
        return _instant(self.start) <= instant < _instant(self.end)

    def as_dict(self) -> dict[str, Any]:
        return {
            "start": self.start.isoformat(),
            "end": self.end.isoformat(),
            "price": round(self.price, 5),
        }


@dataclass(frozen=True)
class PriceChargeContext:
    """Alle Eingangsgrößen einer Planberechnung.

    Bewusst ein reines Datenobjekt statt eines Zugriffs auf den Coordinator:
    macht compute_plan() ohne Home-Assistant-Instanz testbar.
    """

    enabled: bool
    strategy: str
    max_price: float | None
    hours: int
    target_soc: int
    current_soc: int | None
    capacity_kwh: float | None
    charge_power_w: int | None
    pv_forecast_kwh: float | None
    pv_factor: float


@dataclass(frozen=True)
class PricePlan:
    """Ergebnis einer Planberechnung.

    `status` ist der rein preisseitige Status. Der Coordinator kann ihn
    überschreiben, sobald ein Grund außerhalb der Preislogik das Laden
    verhindert (Max-SOC-Sperre, PV-Überschuss, fehlende Ladeleistung) -
    siehe SaxPowerCoordinator._price_charge_status_text.
    """

    status: str = PRICE_STATUS_OFF
    charge_now: bool = False
    next_start: datetime | None = None
    slots: tuple[PriceSlot, ...] = ()
    current_price: float | None = None
    threshold: float | None = None
    needed_hours: int | None = None
    pv_forecast_kwh: float | None = None

    def active_slot(self, moment: datetime) -> PriceSlot | None:
        """REQ-DYNAMIC-PRICE-CHARGE: permissions use half-open UTC intervals."""
        return next((slot for slot in self.slots if slot.overlaps(moment)), None)


EMPTY_PLAN = PricePlan()


# --------------------------------------------------------------------------
# Preisdaten einlesen
# --------------------------------------------------------------------------
def _instant(value: datetime) -> datetime:
    """Eindeutiger UTC-Zeitpunkt für sämtliche Slotvergleiche.

    Datetimes ohne Offset sind Anbieter-Wandzeiten und werden in der lokalen
    Home-Assistant-Zeitzone interpretiert. Offset-behaftete Werte bleiben
    dadurch über beide Folds der Herbstumstellung eindeutig (Issue #149).
    """
    if value.tzinfo is None:
        value = value.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)
    return value.astimezone(UTC)


def _local_datetime(value: datetime) -> datetime:
    if value.tzinfo is None:
        value = value.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)
    return dt_util.as_local(value)


def _unit_factor(configured_unit: str, sensor_unit: Any) -> float | None:
    """REQ-VUE-ELECTRICITY-TARIFF: planning and accounting share price units."""
    return unit_factor(configured_unit, sensor_unit)


def _coerce_datetime(
    value: Any, base_day: datetime | None, *, epoch_milliseconds: bool = False
) -> datetime | None:
    """Startzeit eines Listeneintrags in eine lokale datetime umwandeln.

    Neben ISO-Strings und datetime-Objekten wird auch eine reine
    Stundenzahl unterstützt (Attribut "hour" mancher Template-Sensoren) -
    dafür wird `base_day` (lokale Mitternacht des betreffenden Tages)
    benötigt. aWATTars *_timestamp-Felder enthalten dagegen Epoch-Millisekunden.
    """
    try:
        if epoch_milliseconds:
            if not isinstance(value, int | float) or isinstance(value, bool):
                return None
            return _local_datetime(datetime.fromtimestamp(value / 1000, UTC))
        if isinstance(value, datetime):
            return _local_datetime(value)
        if isinstance(value, str):
            parsed = dt_util.parse_datetime(value)
            if parsed is not None:
                return _local_datetime(parsed)
        elif isinstance(value, (int, float)) and not isinstance(value, bool):
            if base_day is not None:
                return base_day + timedelta(hours=float(value))
    except OSError, ValueError, OverflowError:
        # REQ-DYNAMIC-PRICE-CHARGE: Auch wohlgeformte, aber unmögliche
        # ISO-Daten und nicht-endliche Stundenangaben sind Sensorfehler.
        return None
    return None


def _coerce_price(value: Any) -> float | None:
    if isinstance(value, bool) or value is None:
        return None
    try:
        price = float(value)
    except TypeError, ValueError, OverflowError:
        return None
    if not math.isfinite(price):
        return None
    return price


def _entry_values(
    entry: Any, base_day: datetime | None, index: int, count: int
) -> tuple[datetime | None, datetime | None, float | None]:
    """(start, end, preis) eines einzelnen Listeneintrags.

    Reine Zahlen werden gleichmäßig über die reale Dauer des lokalen
    Kalendertags verteilt, dafür wird `base_day` benötigt. Dicts liefern
    Start (und optional Ende) selbst.
    """
    if isinstance(entry, Mapping):
        start = None
        for key in _START_KEYS:
            if key in entry:
                start = _coerce_datetime(
                    entry[key], base_day, epoch_milliseconds=key == "start_timestamp"
                )
                if start is not None:
                    break
        end = None
        for key in _END_KEYS:
            if key in entry:
                end = _coerce_datetime(
                    entry[key], base_day, epoch_milliseconds=key == "end_timestamp"
                )
                if end is not None:
                    break
        if end is None and any(entry.get(key) is not None for key in _END_KEYS):
            return start, None, None
        price = None
        for key in _PRICE_KEYS:
            if key in entry:
                price = _coerce_price(entry[key])
                if price is not None:
                    break
        return start, end, price

    price = _coerce_price(entry)
    if price is None or base_day is None or count <= 0:
        return None, None, price
    day_start = _instant(base_day)
    day_end = _instant(dt_util.start_of_local_day(base_day.date() + timedelta(days=1)))
    day_duration = day_end - day_start
    # REQ-DYNAMIC-PRICE-CHARGE: UTC erhält beide Herbststunden. Jede Grenze
    # wird separat berechnet, damit gerundete Teildauern nicht kumulieren.
    start = day_start + day_duration * index / count
    end = day_start + day_duration * (index + 1) / count
    return start.astimezone(base_day.tzinfo), end.astimezone(base_day.tzinfo), price


def _base_day(attribute: str, now: datetime) -> datetime:
    """Lokale Mitternacht des Tages, auf den sich ein Attribut bezieht."""
    day = dt_util.start_of_local_day(now)
    if "tomorrow" in attribute:
        return dt_util.start_of_local_day(day.date() + timedelta(days=1))
    return day


def _parse_entries(
    entries: Sequence[Any], base_day: datetime | None
) -> list[tuple[datetime, datetime | None, float | None]]:
    parsed: list[tuple[datetime, datetime | None, float | None]] = []
    count = len(entries)
    for index, entry in enumerate(entries):
        start, end, price = _entry_values(entry, base_day, index, count)
        if start is None:
            continue
        parsed.append((start, end, price))
    return parsed


def _finalize_slots(
    raw: Iterable[tuple[datetime, datetime | None, float | None]], factor: float
) -> list[PriceSlot]:
    """Rohdaten zu einer sortierten, entdoppelten Slot-Liste.

    Fehlt bei einem Eintrag das Ende, wird der Beginn des nächsten Slots
    verwendet; beim letzten Eintrag der kleinste positive Abstand zwischen
    den bekannten Startzeitpunkten (Fallback DEFAULT_PRICE_SLOT_MINUTES).
    REQ-DYNAMIC-PRICE-CHARGE: Bei unregelmäßigen Daten begrenzt diese
    vorsichtige Annahme die unbestätigte Gültigkeit des letzten Preises.
    """
    by_start: dict[datetime, list[tuple[datetime, datetime | None, float | None]]] = {}
    for start, end, price in raw:
        instant = _instant(start)
        by_start.setdefault(instant, []).append((start, end, price))
    instants = sorted(by_start)
    if not instants:
        return []

    gaps = [
        (instants[i + 1] - instants[i]).total_seconds()
        for i in range(len(instants) - 1)
    ]
    positive_gaps = [gap for gap in gaps if gap > 0]
    default_seconds = (
        min(positive_gaps)
        if positive_gaps
        else DEFAULT_PRICE_SLOT_MINUTES * 60  # nur ein einziger Slot bekannt
    )

    slots: list[PriceSlot] = []
    seen: set[tuple[datetime, datetime, float]] = set()
    for index, start_instant in enumerate(instants):
        for start, end, price in by_start[start_instant]:
            # Invalid entries still bound their predecessor. Conflicting
            # duplicates must survive so consumers can mark ambiguous coverage.
            if price is None or (end is not None and _instant(end) <= start_instant):
                continue
            if end is None:
                if index + 1 < len(instants):
                    end = by_start[instants[index + 1]][0][0]
                else:
                    end = (
                        start_instant + timedelta(seconds=default_seconds)
                    ).astimezone(start.tzinfo)
            normalized_price = price_in_eur_kwh(price, factor)
            identity = start_instant, _instant(end), normalized_price
            if identity not in seen:
                seen.add(identity)
                slots.append(PriceSlot(start=start, end=end, price=normalized_price))
    return slots


def parse_price_slots(
    state: Any,
    *,
    attribute: str | None = None,
    unit: str = DEFAULT_PRICE_UNIT,
    now: datetime | None = None,
) -> list[PriceSlot]:
    """Preis-Slots aus dem Zustand einer beliebigen Preis-Sensor-Entity.

    Unterstützt die verbreiteten Attributformate (siehe ATTRIBUTE_GROUPS):
    Listen von Dicts mit Start-/Preisfeldern (Nordpool, EPEX Spot, ENTSO-e,
    Awattar) ebenso wie reine Zahlenlisten für einen Kalendertag (Tibber).
    Gibt eine leere Liste zurück, wenn sich nichts Verwertbares finden
    lässt - der Aufrufer meldet das dann als "Keine Preisdaten".
    """
    if state is None or getattr(state, "state", None) in (
        STATE_UNKNOWN,
        STATE_UNAVAILABLE,
        "",
    ):
        return []
    attributes: Mapping[str, Any] = getattr(state, "attributes", {}) or {}
    factor = _unit_factor(unit, attributes.get("unit_of_measurement"))
    if factor is None:
        return []
    now = now or dt_util.now()

    groups: tuple[tuple[str, ...], ...] = (
        ((attribute,),) if attribute else ATTRIBUTE_GROUPS
    )
    for group in groups:
        raw: list[tuple[datetime, datetime | None, float | None]] = []
        for name in group:
            entries = attributes.get(name)
            if not isinstance(entries, (list, tuple)) or not entries:
                continue
            raw.extend(_parse_entries(entries, _base_day(name, now)))
        if raw:
            slots = _finalize_slots(raw, factor)
            if slots:
                return slots
    return []


def has_price_forecast(state: Any, *, attribute: str | None = None) -> bool:
    """Ob der Sensor überhaupt eine Preisvorschau mitbringt.

    Bewusst getrennt von parse_price_slots: eine leere Slot-Liste bedeutet
    dort sowohl "gar keine Vorschau vorhanden" als auch "Vorschau vorhanden,
    aber vollständig unlesbar". Für die Ladeplanung ist beides gleich
    (kein Plan), für die Wirtschaftlichkeit nicht - eine vorhandene, aber
    unbrauchbare Vorschau darf nicht stillschweigend durch den
    Sensorzustand ersetzt werden (siehe economics.SaxTariffProvider).

    Ein über CONF_PRICE_ATTRIBUTE ausdrücklich benanntes Attribut zählt
    schon dann als Vorschau, wenn es überhaupt einen nicht leeren Wert hat:
    Der Anwender hat genau dieses Attribut als Preisquelle bestimmt, also
    ist ein Typwechsel (etwa auf ein Mapping oder einen String) eine
    unlesbare Vorschau und keine fehlende. Ohne ausdrückliche Angabe wird
    dagegen nur geraten - dann gilt ausschließlich die Listenform der
    bekannten Attributnamen als Vorschau, damit ein gleichnamiges Attribut
    mit anderer Bedeutung nicht fälschlich als solche durchgeht.
    """
    if state is None:
        return False
    attributes: Mapping[str, Any] = getattr(state, "attributes", {}) or {}
    if attribute:
        return _has_value(attributes.get(attribute))
    return any(
        isinstance(attributes.get(name), (list, tuple)) and attributes.get(name)
        for group in ATTRIBUTE_GROUPS
        for name in group
    )


def _has_value(value: Any) -> bool:
    """Ob ein Attribut überhaupt einen Inhalt hat.

    Bewusst nicht bool(value): Ein Attribut, das auf den skalaren Wert 0
    oder False wechselt, ist vorhanden - nur eben nicht lesbar. Leer sind
    ausschließlich ein fehlender/None-Wert und ein leerer Container
    (Liste, Tupel, Mapping, String).
    """
    if value is None:
        return False
    if isinstance(value, Sized):
        return len(value) > 0
    return True


def current_price(slots: Sequence[PriceSlot], moment: datetime) -> float | None:
    matches = [slot for slot in slots if slot.overlaps(moment)]
    return matches[0].price if len(matches) == 1 else None


def unambiguous_price_slots(slots: Sequence[PriceSlot]) -> list[PriceSlot]:
    """Keep known prices around a conflicting overlap without inventing its price."""
    ordered = sorted(slots, key=lambda slot: _instant(slot.start))
    if all(
        _instant(left.end) <= _instant(right.start) for left, right in pairwise(ordered)
    ):
        return ordered
    boundaries = sorted(
        {_instant(boundary) for slot in ordered for boundary in (slot.start, slot.end)}
    )
    result: list[PriceSlot] = []
    for start, end in pairwise(boundaries):
        matches = [slot for slot in ordered if slot.overlaps(start)]
        if len(matches) == 1:
            slot = matches[0]
            result.append(
                PriceSlot(
                    start.astimezone(slot.start.tzinfo),
                    end.astimezone(slot.end.tzinfo),
                    slot.price,
                )
            )
    return result


# --------------------------------------------------------------------------
# Planberechnung
# --------------------------------------------------------------------------
def _cheapest_slots(
    slots: Sequence[PriceSlot],
    hours: float,
    now: datetime,
    *,
    end_at: datetime | None = None,
) -> list[PriceSlot]:
    """Die günstigsten Slots, bis `hours` Ladedauer zusammenkommen.

    Aufsummiert wird die noch verbleibende Dauer (bei einem bereits
    laufenden Slot also nur der Rest), damit "3 günstigste Stunden" auch
    dann drei tatsächlich nutzbare Stunden ergibt, wenn die Auswahl mitten
    in einem Slot berechnet wird. Bei Preisgleichheit gewinnt der frühere
    Slot, damit der Plan bei identischen Preisen stabil bleibt.
    """
    if hours <= 0:
        return []
    target = timedelta(hours=hours)
    collected = timedelta()
    chosen: list[PriceSlot] = []
    now_instant = _instant(now)
    end_at_instant = None if end_at is None else _instant(end_at)
    for slot in sorted(slots, key=lambda item: (item.price, _instant(item.start))):
        if collected >= target:
            break
        start = max(_instant(slot.start), now_instant)
        end = _instant(slot.end)
        if end_at_instant is not None:
            end = min(end, end_at_instant)
        available = end - start
        if available <= timedelta():
            continue
        duration = min(available, target - collected)
        chosen.append(
            PriceSlot(
                start=start.astimezone(slot.start.tzinfo),
                end=(start + duration).astimezone(slot.end.tzinfo),
                price=slot.price,
            )
        )
        collected += duration
    return sorted(chosen, key=lambda item: _instant(item.start))


def _smart_required_hours(ctx: PriceChargeContext) -> tuple[float | None, float]:
    """(benötigte Ladestunden, eingerechnete PV-Prognose in kWh).

    Rechnet den noch fehlenden Energiebedarf bis zu ctx.target_soc ("Max.
    SOC", keine eigene Einstellung) aus und zieht davon den Teil der
    PV-Prognose ab, der laut Konfiguration tatsächlich
    im Speicher landen dürfte. Bleibt nichts übrig, wird gar nicht aus dem
    Netz geladen (Rückgabe 0.0) - genau das ist der Zweck des Smart-Modus:
    nachts keinen teuren Netzstrom kaufen, wenn morgen genug kostenlose
    Sonne kommt.

    Fehlen die dafür nötigen Größen (Kapazität aus dem SunSpec-Block, SOC
    oder Ladeleistung), ist keine Bedarfsrechnung möglich - Rückgabe None,
    der Aufrufer fällt dann auf die reine Stundenauswahl zurück.
    """
    usable_pv = max(0.0, (ctx.pv_forecast_kwh or 0.0) * ctx.pv_factor)
    if (
        ctx.capacity_kwh is None
        or not 0 < ctx.capacity_kwh < math.inf
        or ctx.current_soc is None
        or not 0 <= ctx.current_soc <= 100
        or ctx.charge_power_w is None
        or not 0 < ctx.charge_power_w < math.inf
    ):
        return None, usable_pv

    grid_target_soc = ctx.target_soc - usable_pv / ctx.capacity_kwh * 100
    curve = GridChargeCurve(ctx.capacity_kwh * 1000, ctx.charge_power_w)
    return curve.seconds_between(ctx.current_soc, grid_target_soc) / 3600, usable_pv


def compute_plan(
    now: datetime,
    slots: Sequence[PriceSlot],
    ctx: PriceChargeContext,
    *,
    available_hours: float | None = None,
    horizon_end: datetime | None = None,
) -> PricePlan:
    """Ladeplan für den aktuellen Zeitpunkt.

    Der Plan beschreibt ausschließlich die Preis-/Prognoseseite: welche
    Zeitfenster ausgewählt sind, ob eines davon gerade läuft und wann das
    nächste beginnt. Ob tatsächlich geladen wird, entscheidet der
    Coordinator zusätzlich anhand von Max-SOC-Sperre, PV-Überschuss und
    Vorrang der (zeitgesteuerten) Netzladung.
    """
    slots = unambiguous_price_slots(slots)
    price_now = current_price(slots, now)
    if not ctx.enabled or ctx.strategy == PRICE_STRATEGY_OFF:
        return PricePlan(status=PRICE_STATUS_OFF, current_price=price_now)

    now_instant = _instant(now)
    rolling_horizon_end = now_instant + timedelta(hours=PRICE_PLAN_HORIZON_HOURS)
    if horizon_end is not None:
        rolling_horizon_end = min(rolling_horizon_end, _instant(horizon_end))
    future = [
        slot
        for slot in slots
        if _instant(slot.end) > now_instant
        and _instant(slot.start) < rolling_horizon_end
    ]
    if not future:
        return PricePlan(
            status=PRICE_STATUS_NO_PRICE_DATA,
            current_price=price_now,
        )

    needed_hours: float | None = None
    pv_usable: float | None = None
    status = PRICE_STATUS_WAITING

    if ctx.strategy == PRICE_STRATEGY_ABSOLUTE:
        threshold = ctx.max_price
        selected = (
            []
            if threshold is None
            else [slot for slot in future if slot.price <= threshold]
        )
    else:
        if ctx.strategy == PRICE_STRATEGY_SMART:
            required, pv_usable = _smart_required_hours(ctx)
            if required is not None and required <= 0:
                return PricePlan(
                    status=(
                        PRICE_STATUS_PAUSED_MAX_SOC
                        if ctx.current_soc is not None
                        and ctx.current_soc >= ctx.target_soc
                        else PRICE_STATUS_PV_FORECAST_COVERS
                    ),
                    current_price=price_now,
                    needed_hours=0,
                    pv_forecast_kwh=pv_usable,
                )
            # Der Schieberegler "Anzahl Stunden" bleibt im Smart-Modus die
            # Obergrenze: er begrenzt, wie viel Netzstrom der Anwender
            # maximal einkaufen möchte, auch wenn rechnerisch mehr nötig
            # wäre.
            needed_hours = (
                float(ctx.hours)
                if required is None
                else min(float(ctx.hours), required)
            )
        else:
            needed_hours = float(ctx.hours)
        selection_hours = (
            needed_hours
            if available_hours is None
            else min(needed_hours, max(0.0, available_hours))
        )
        selected = _cheapest_slots(
            future,
            selection_hours,
            now,
            end_at=rolling_horizon_end,
        )
        threshold = max((slot.price for slot in selected), default=None)

    charge_now = any(slot.overlaps(now) for slot in selected)
    if charge_now:
        status = PRICE_STATUS_CHARGING
        selected_now = next(slot for slot in selected if slot.overlaps(now))
        # Die budgetierte Auswahl kann den laufenden Slot auf `now` kürzen,
        # damit nur seine noch nutzbare Dauer zählt. Der sichtbare Sensor
        # "Nächster Start" soll während des Ladens trotzdem wie bisher den
        # stabilen Beginn des Anbieter-Slots zeigen und nicht bei jeder
        # 60-Sekunden-Neuberechnung weiterspringen.
        next_start = next(
            (
                slot.start
                for slot in future
                if slot.overlaps(now) and slot.price == selected_now.price
            ),
            selected_now.start,
        )
    else:
        next_start = next(
            (slot.start for slot in selected if _instant(slot.start) > now_instant),
            None,
        )

    return PricePlan(
        status=status,
        charge_now=charge_now,
        next_start=next_start,
        slots=tuple(selected),
        current_price=price_now,
        threshold=threshold,
        needed_hours=None if needed_hours is None else math.ceil(needed_hours),
        pv_forecast_kwh=pv_usable,
    )


# --------------------------------------------------------------------------
# Anbindung an Home Assistant
# --------------------------------------------------------------------------
class SaxPricePlanner:
    """Hält den aktuellen Ladeplan und rechnet ihn periodisch neu.

    Die Neuberechnung läuft in PRICE_EVAL_INTERVAL (60s, siehe
    anforderung.yaml REQ-DYNAMIC-PRICE-CHARGE) - zusätzlich sofort, sobald
    sich der Preis- oder Prognose-Sensor ändert oder der Anwender eine
    Einstellung anpasst. Der Coordinator liest bei jedem seiner (deutlich
    kürzeren) Poll-Zyklen nur noch das zwischengespeicherte Ergebnis, damit
    SOC-abhängige Abbrüche trotzdem ohne 60-Sekunden-Verzögerung greifen.
    """

    def __init__(self, hass: HomeAssistant, coordinator: SaxPowerCoordinator) -> None:
        self.hass = hass
        self.coordinator = coordinator
        self.plan: PricePlan = EMPTY_PLAN
        self._unsub: list[Any] = []
        self._unsub_boundary: Any = None
        self._price_slots: tuple[PriceSlot, ...] = ()
        self._pending_tasks: set[asyncio.Task[None]] = set()
        self._shutdown = False
        self._cycle_store = PricePlanCycleStore(hass, coordinator.entry_id)
        self._cycle_state: PricePlanCycleState | None = None
        self._remaining_budget_hours: float | None = None
        # Direkt instanziierte Coordinatoren in Unit-Tests laden bewusst
        # keinen Store. Sie dürfen rechnen, aber dabei keine neue Datei
        # anlegen; im regulären Setup öffnet async_load_cycle_state diese
        # Schranke vor der ersten Planauswertung.
        self._cycle_store_loaded = False

    # -- Konfiguration aus dem Options Flow --------------------------------
    @property
    def price_entity_id(self) -> str | None:
        return self.coordinator.options.get(CONF_PRICE_SENSOR) or None

    @property
    def internal_pv_enabled(self) -> bool:
        return self.coordinator.options.get(CONF_INTERNAL_PV_FORECAST) is True

    @property
    def pv_forecast_entity_id(self) -> str | None:
        if self.internal_pv_enabled:
            return None
        return self.coordinator.options.get(CONF_PV_FORECAST_SENSOR) or None

    @property
    def grid_serving_pv_forecast_entity_id(self) -> str | None:
        if self.internal_pv_enabled:
            return None
        return (
            self.coordinator.options.get(CONF_GRID_SERVING_PV_FORECAST_SENSOR) or None
        )

    @property
    def price_attribute(self) -> str | None:
        return self.coordinator.options.get(CONF_PRICE_ATTRIBUTE) or None

    @property
    def price_unit(self) -> str:
        return self.coordinator.options.get(CONF_PRICE_UNIT) or DEFAULT_PRICE_UNIT

    @property
    def has_unsupported_price_unit(self) -> bool:
        """REQ-SELF-DIAGNOSIS-REPAIRS: Fremde Einheiten sind kein Datenaussetzer."""
        entity_id = self.price_entity_id
        state = self.hass.states.get(entity_id) if entity_id else None
        return (
            state is not None
            and _unit_factor(
                self.price_unit, state.attributes.get("unit_of_measurement")
            )
            is None
        )

    @property
    def pv_factor(self) -> float:
        percent = self.coordinator.options.get(
            CONF_PV_FORECAST_FACTOR, DEFAULT_PV_FORECAST_FACTOR
        )
        try:
            return max(0.0, min(100.0, float(percent))) / 100
        except TypeError, ValueError:
            return DEFAULT_PV_FORECAST_FACTOR / 100

    # -- Lebenszyklus -------------------------------------------------------
    async def async_load_cycle_state(self) -> None:
        """Persistiertes Zeitbudget vor der ersten Planauswertung laden."""
        try:
            self._cycle_state = await self._cycle_store.async_load()
        except (HomeAssistantError, NotImplementedError, OSError, ValueError) as err:
            # Ein defekter Preisplan darf das Laden der gesamten Integration
            # nicht verhindern. Er enthält nur abgeleitete Zeitintervalle;
            # die sichere Wiederherstellung ist deshalb ein neuer, wieder
            # strikt begrenzter Zyklus.
            _LOGGER.warning(
                "Preisplan-Zyklus konnte nicht geladen werden; ein neuer "
                "24-Stunden-Zyklus wird begonnen: %s",
                err,
            )
            self._cycle_state = None
        self._cycle_store_loaded = True

    async def async_flush_cycle_state(self) -> None:
        """Aktuellen Zyklus beim Entladen unmittelbar sichern."""
        if not self._cycle_store_loaded:
            return
        try:
            await self._cycle_store.async_save(self._cycle_state, final=True)
        except (HomeAssistantError, OSError, ValueError) as err:
            _LOGGER.warning(
                "Preisplan-Zyklus konnte beim Entladen nicht gespeichert werden: %s",
                err,
            )

    @callback
    def async_setup(self) -> None:
        """Timer und Zustandsbeobachter registrieren (idempotent)."""
        if self._shutdown:
            return
        self._async_remove_listeners()
        self._unsub.append(
            async_track_time_interval(
                self.hass,
                self._async_interval_evaluate,
                timedelta(seconds=PRICE_EVAL_INTERVAL),
                name="sax_power_price_plan",
            )
        )
        tracked = [
            entity_id
            for entity_id in dict.fromkeys(
                (
                    self.price_entity_id,
                    self.pv_forecast_entity_id,
                    self.grid_serving_pv_forecast_entity_id,
                )
            )
            if entity_id
        ]
        if tracked:
            self._unsub.append(
                async_track_state_change_event(
                    self.hass, tracked, self._async_source_changed
                )
            )
        self.evaluate()

    @callback
    def _async_remove_listeners(self) -> None:
        if self._unsub_boundary is not None:
            self._unsub_boundary()
            self._unsub_boundary = None
        while self._unsub:
            self._unsub.pop()()

    @callback
    def _schedule_boundary(self, now: datetime) -> None:
        if self._unsub_boundary is not None:
            self._unsub_boundary()
            self._unsub_boundary = None
        if self._shutdown or not self._unsub:
            return
        boundary = min(
            (
                _instant(bound)
                for slot in (*self._price_slots, *self.plan.slots)
                for bound in (slot.start, slot.end)
                if _instant(bound) > _instant(now)
            ),
            default=None,
        )
        if boundary is not None:
            self._unsub_boundary = async_track_point_in_utc_time(
                self.hass, self._async_boundary_evaluate, boundary
            )

    async def _async_boundary_evaluate(self, now: datetime) -> None:
        """Apply the selected budget without extending it through reoptimization."""
        if self._shutdown:
            return
        task = asyncio.current_task()
        if task is not None:
            self._pending_tasks.add(task)
        try:
            now = dt_util.utcnow()
            self.plan_at(now)
            self._schedule_boundary(now)
            await self.coordinator.async_apply_price_plan()
        finally:
            if task is not None:
                self._pending_tasks.discard(task)

    async def async_shutdown(self) -> None:
        """Finish callbacks before the coordinator performs its final reset."""
        self._shutdown = True
        self._async_remove_listeners()
        # REQ-SETUP-ROLLBACK: Cancelling a callback could interrupt its
        # acknowledged mode/setpoint sequence before the rollback marker.
        if self._pending_tasks:
            await asyncio.gather(*self._pending_tasks, return_exceptions=True)

    async def _async_interval_evaluate(self, _now: datetime) -> None:
        """Periodische Prüfung der Ladebedingungen (PRICE_EVAL_INTERVAL).

        Rechnet den Plan neu und lässt den Coordinator das Ergebnis sofort
        auf das Gerät anwenden, statt bis zu einem Poll-Zyklus zu warten.
        """
        if self._shutdown:
            return
        task = asyncio.current_task()
        if task is not None:
            self._pending_tasks.add(task)
        try:
            self.evaluate()
            await self.coordinator.async_apply_price_plan()
        finally:
            if task is not None:
                self._pending_tasks.discard(task)

    @callback
    def _async_source_changed(self, _event: Event[EventStateChangedData]) -> None:
        if self._shutdown:
            return
        self.evaluate()
        task = self.hass.async_create_task(
            self.coordinator.async_apply_price_plan(),
            "sax_power_apply_forecast_or_price_change",
        )
        self._pending_tasks.add(task)
        task.add_done_callback(self._pending_tasks.discard)

    # -- Auswertung ---------------------------------------------------------
    def forecast_kwh(self) -> float | None:
        """Erwarteter PV-Ertrag für morgen für die Smart-Bedarfsrechnung.

        Erwartet wird ein Sensor, dessen Zustand die noch zu erwartende
        Erzeugung als Energie liefert - typischerweise
        `sensor.energy_production_tomorrow` (Forecast.Solar) oder das
        Solcast-Pendant. Wh werden anhand der Einheit auf kWh umgerechnet.
        """
        if self.internal_pv_enabled:
            return self.coordinator.internal_pv.energy(remaining=False)
        return self.forecast_sensor_kwh(self.pv_forecast_entity_id)

    def grid_serving_forecast_kwh(self) -> float | None:
        """REQ-GRID-SERVING-CHARGE: Nur die ausdrücklich gewählte Heute-Quelle."""
        if self.internal_pv_enabled:
            return self.coordinator.internal_pv.energy(remaining=True)
        return self.forecast_sensor_kwh(self.grid_serving_pv_forecast_entity_id)

    def forecast_sensor_kwh(self, entity_id: str | None) -> float | None:
        if not entity_id:
            return None
        state = self.hass.states.get(entity_id)
        if state is None or state.state in (STATE_UNKNOWN, STATE_UNAVAILABLE, ""):
            return None
        value = normalize_energy_kwh(
            state.state, state.attributes.get("unit_of_measurement")
        )
        return value if value is not None and value >= 0 else None

    @property
    def _price_planning_enabled(self) -> bool:
        return (
            self.coordinator.price_charge_enabled
            and not self.coordinator.fixed_time_charge_enabled
        )

    def _context(self) -> PriceChargeContext:
        coordinator = self.coordinator
        data = coordinator.data or {}
        capacity_wh = data.get("battery_capacity")
        return PriceChargeContext(
            enabled=self._price_planning_enabled,
            strategy=coordinator.price_charge_strategy,
            max_price=coordinator.price_charge_max_price,
            hours=coordinator.price_charge_hours,
            target_soc=coordinator.effective_max_soc,
            current_soc=data.get("soc"),
            capacity_kwh=None if not capacity_wh else float(capacity_wh) / 1000,
            # Seit dem Wegfall der Software-Einstellung "Max.
            # Netzladeleistung" (siehe anforderung.yaml,
            # REQ-TIMED-SOC-CHARGE) lädt die Integration immer mit
            # maximal möglicher Leistung - "ic_max_power_reference"
            # (Register 40053, "Referenzwert Maximalleistung") ist der vom
            # Gerät selbst gemeldete Bezugspunkt dafür und damit die
            # realistischere Grundlage für die Bedarfsrechnung als der
            # frühere, in der Praxis wirkungslose Nutzerwert.
            charge_power_w=data.get("ic_max_power_reference"),
            pv_forecast_kwh=self.forecast_kwh(),
            pv_factor=self.pv_factor,
        )

    @callback
    def evaluate(self) -> PricePlan:
        """Ladeplan neu berechnen und zwischenspeichern."""
        entity_id = self.price_entity_id
        now = dt_util.now()
        slots: list[PriceSlot] = []
        if entity_id:
            state = self.hass.states.get(entity_id)
            slots = parse_price_slots(
                state,
                attribute=self.price_attribute,
                unit=self.price_unit,
                now=dt_util.as_local(state.last_updated) if state is not None else now,
            )
            slots = [
                slot
                for slot in unambiguous_price_slots(slots)
                if is_valid_import_price(slot.price)
            ]
            if not slots:
                _LOGGER.debug(
                    "Preisoptimiertes Laden: keine auswertbaren Preisdaten in %s",
                    entity_id,
                )
        self._price_slots = tuple(slots)
        self.plan = self._evaluate_price_charge(now, slots, entity_id)
        self.plan_at(now)
        self._schedule_boundary(now)
        return self.plan

    @callback
    def plan_at(self, now: datetime) -> PricePlan:
        """Validate cached selection and current price without optimizing again."""
        selected = self.plan.active_slot(now)
        charge_now = (
            selected is not None
            and self._price_planning_enabled
            and self.coordinator.price_charge_strategy != PRICE_STRATEGY_OFF
        )
        price_now = (
            current_price(self._price_slots, now)
            if self._price_slots
            else self.plan.current_price
        )
        planning_price_available = price_now is not None
        if self.coordinator.tariff_provider.config.tariff_type is TariffType.DYNAMIC:
            quote = self.coordinator.tariff_provider.quote(now)
            price_now = quote.price_eur_kwh
            # A state-only quote prices current consumption without authorizing a slot.
            planning_price_available = (
                quote.quote is not None
                and quote.quote.source is QuoteSource.DYNAMIC_FORECAST
            )
            charge_now = charge_now and planning_price_available
            # A changed source cannot reuse selection made for another price.
            if selected is not None and price_now != selected.price:
                charge_now = False
        status = self.plan.status
        if status in (
            PRICE_STATUS_CHARGING,
            PRICE_STATUS_WAITING,
            PRICE_STATUS_NO_PRICE_DATA,
        ):
            status = PRICE_STATUS_CHARGING if charge_now else PRICE_STATUS_WAITING
            if not planning_price_available:
                status = PRICE_STATUS_NO_PRICE_DATA
        next_start = None
        if charge_now and selected is not None:
            provider_slot = next(
                (slot for slot in self._price_slots if slot.overlaps(now)), selected
            )
            next_start = provider_slot.start
        elif self.plan.slots:
            next_start = next(
                (
                    slot.start
                    for slot in self.plan.slots
                    if _instant(slot.start) > _instant(now)
                ),
                None,
            )
        self.plan = replace(
            self.plan,
            charge_now=charge_now,
            current_price=price_now,
            status=status,
            next_start=next_start,
        )
        return self.plan

    def discharge_hold_end(
        self, now: datetime, *, price_charge: bool
    ) -> datetime | None:
        """REQ-DYNAMIC-PRICE-CHARGE: freeze whole supplier intervals, not a budget.

        Equal or cheaper prices, consecutive selected intervals and the configured
        protection band form one low-price period. A gap ends the known period.
        Daily and manual charging must not inherit an inactive price strategy.
        """
        slots = self._price_slots or (self.plan.slots if price_charge else ())
        current = next((slot for slot in slots if slot.overlaps(now)), None)
        if current is None:
            return None
        limit = current.price
        if (
            price_charge
            and self.coordinator.price_charge_strategy == PRICE_STRATEGY_ABSOLUTE
        ):
            maximum = self.coordinator.price_charge_max_price
            if maximum is not None:
                limit = max(limit, maximum)
        neutral = self.coordinator.price_charge_neutral_price
        end = _instant(current.end)
        for slot in slots:
            start = _instant(slot.start)
            if start < end:
                continue
            if start != end:
                break
            if not (
                slot.price <= limit
                or (neutral is not None and slot.price < neutral)
                or (price_charge and self.plan.active_slot(start) is not None)
            ):
                break
            end = _instant(slot.end)
        return end

    def _evaluate_price_charge(
        self, now: datetime, slots: Sequence[PriceSlot], entity_id: str | None
    ) -> PricePlan:
        ctx = self._context()
        # Der aktuelle Preis ist eine reine Info-Anzeige (price_charge_-
        # current_price-Sensor) und wird deshalb schon vor den Enabled-/
        # Strategie-Prüfungen ermittelt - sonst zeigt der Sensor "unbekannt",
        # obwohl der Preis-Sensor korrekt konfiguriert ist, nur weil die
        # Lade-Automatik (noch) ausgeschaltet ist.
        price_now = current_price(slots, now)
        if not ctx.enabled or ctx.strategy == PRICE_STRATEGY_OFF:
            self._set_cycle_state(None)
            return PricePlan(status=PRICE_STATUS_OFF, current_price=price_now)
        if not entity_id:
            # Feature eingeschaltet, aber im Options Flow ist (noch) kein
            # Preis-Sensor hinterlegt - ohne Preise gibt es nichts zu planen.
            self._set_cycle_state(None)
            return PricePlan(status=PRICE_STATUS_NO_PRICE_DATA, current_price=price_now)
        if ctx.strategy not in (PRICE_STRATEGY_RELATIVE, PRICE_STRATEGY_SMART):
            self._set_cycle_state(None)
            return compute_plan(now, slots, ctx)
        return self._compute_budgeted_plan(now, slots, ctx)

    def _compute_budgeted_plan(
        self,
        now: datetime,
        slots: Sequence[PriceSlot],
        ctx: PriceChargeContext,
    ) -> PricePlan:
        """Relativ-/Smart-Plan innerhalb eines festen Zeitbudgets berechnen.

        Die gespeicherten Intervalle enthalten vergangene Auswahl als
        verbrauchtes Budget und die aktuelle zukünftige Auswahl. Eine
        Neuplanung darf zukünftige Fenster ersetzen, vergangene Zeit aber
        nie wieder freigeben (Issue #154).
        """
        now_instant = _instant(now)
        cycle = self._active_cycle(now_instant, ctx)
        elapsed = _merge_intervals(
            (
                PricePlanInterval(interval.start, min(interval.end, now_instant))
                for interval in cycle.intervals
                if interval.start < now_instant
            ),
            cycle.anchor,
            cycle.end,
        )
        consumed_seconds = _interval_seconds(elapsed)
        budget_seconds, smart_inputs = self._updated_budget(
            cycle, ctx, consumed_seconds
        )
        available_hours = max(0.0, budget_seconds - consumed_seconds) / 3600

        plan = compute_plan(
            now,
            slots,
            ctx,
            available_hours=available_hours,
            horizon_end=cycle.end,
        )
        allocations = _merge_intervals(
            (
                *elapsed,
                *(
                    PricePlanInterval(_instant(slot.start), _instant(slot.end))
                    for slot in plan.slots
                ),
            ),
            cycle.anchor,
            cycle.end,
        )
        self._set_cycle_state(
            PricePlanCycleState(
                anchor=cycle.anchor,
                end=cycle.end,
                strategy=cycle.strategy,
                budget_seconds=budget_seconds,
                intervals=allocations,
                smart_inputs=smart_inputs,
            )
        )
        # REQ-DYNAMIC-PRICE-CHARGE: Sensor attributes describe this plan;
        # reading them between evaluations must not consume more budget.
        self._remaining_budget_hours = available_hours
        return plan

    def _active_cycle(
        self, now: datetime, ctx: PriceChargeContext
    ) -> PricePlanCycleState:
        cycle = self._cycle_state
        if cycle is not None and cycle.strategy == ctx.strategy:
            if cycle.anchor <= now < cycle.end:
                return cycle
            if now >= cycle.end:
                # Den ursprünglichen Anker auch nach längerer Downtime
                # stabil weiterführen; sonst driftet der tägliche Reset mit
                # jedem verspäteten 60-Sekunden-Tick.
                elapsed_cycles = int(
                    (now - cycle.anchor).total_seconds()
                    // (PRICE_PLAN_HORIZON_HOURS * 3600)
                )
                anchor = cycle.anchor + timedelta(
                    hours=elapsed_cycles * PRICE_PLAN_HORIZON_HOURS
                )
                return self._new_cycle(anchor, ctx)
        return self._new_cycle(now, ctx)

    def _new_cycle(
        self, anchor: datetime, ctx: PriceChargeContext
    ) -> PricePlanCycleState:
        budget_hours, smart_inputs = self._initial_budget(ctx)
        return PricePlanCycleState(
            anchor=anchor,
            end=anchor + timedelta(hours=PRICE_PLAN_HORIZON_HOURS),
            strategy=ctx.strategy,
            budget_seconds=budget_hours * 3600,
            smart_inputs=smart_inputs,
        )

    def _initial_budget(
        self, ctx: PriceChargeContext
    ) -> tuple[float, SmartBudgetInputs | None]:
        if ctx.strategy != PRICE_STRATEGY_SMART:
            return float(ctx.hours), None
        required, _pv_usable = _smart_required_hours(ctx)
        return (
            float(ctx.hours) if required is None else min(float(ctx.hours), required),
            _smart_budget_inputs(ctx),
        )

    def _updated_budget(
        self,
        cycle: PricePlanCycleState,
        ctx: PriceChargeContext,
        consumed_seconds: float,
    ) -> tuple[float, SmartBudgetInputs | None]:
        if ctx.strategy == PRICE_STRATEGY_RELATIVE:
            # Eine bewusste Änderung des Stundenreglers ändert das
            # Gesamtbudget, bereits verbrauchte Zeit bleibt jedoch erhalten.
            return float(ctx.hours) * 3600, None

        smart_inputs = _smart_budget_inputs(ctx)
        if cycle.smart_inputs == smart_inputs:
            return cycle.budget_seconds, smart_inputs

        # Nur eine echte Änderung bedarfsrelevanter Werte darf den Smart-
        # Bedarf neu bemessen. Ein identischer Sensor-State-Event oder der
        # 60-Sekunden-Timer füllt ihn dadurch nicht rollend wieder auf.
        required, _pv_usable = _smart_required_hours(ctx)
        remaining_need = (
            float(ctx.hours) if required is None else min(float(ctx.hours), required)
        )
        total_budget = min(
            float(ctx.hours) * 3600,
            consumed_seconds + remaining_need * 3600,
        )
        return total_budget, smart_inputs

    def _set_cycle_state(self, state: PricePlanCycleState | None) -> None:
        if state == self._cycle_state:
            return
        self._cycle_state = state
        if self._cycle_store_loaded:
            try:
                self._cycle_store.async_delay_save(state)
            except (HomeAssistantError, OSError, ValueError) as err:
                _LOGGER.warning(
                    "Preisplan-Zyklus konnte nicht zum Speichern vorgemerkt werden: %s",
                    err,
                )

    @property
    def plan_attributes(self) -> dict[str, Any]:
        """Zusatzattribute für den Status-Sensor (Nachvollziehbarkeit)."""
        plan = self.plan
        cycle = self._cycle_state
        return {
            "strategie": self.coordinator.price_charge_strategy,
            "aktueller_preis": (
                None if plan.current_price is None else round(plan.current_price, 5)
            ),
            "preisgrenze": (
                None if plan.threshold is None else round(plan.threshold, 5)
            ),
            "neutralpreis": (
                None
                if self.coordinator.price_charge_neutral_price is None
                else round(self.coordinator.price_charge_neutral_price, 5)
            ),
            "benoetigte_stunden": plan.needed_hours,
            "pv_prognose_kwh": (
                None if plan.pv_forecast_kwh is None else round(plan.pv_forecast_kwh, 2)
            ),
            "preis_sensor": self.price_entity_id,
            "pv_prognose_sensor": self.pv_forecast_entity_id,
            **({"internal_pv": True} if self.internal_pv_enabled else {}),
            "planungszyklus_start": (
                None if cycle is None else cycle.anchor.isoformat()
            ),
            "planungszyklus_ende": None if cycle is None else cycle.end.isoformat(),
            "verbleibendes_zeitbudget_stunden": (
                None
                if cycle is None or self._remaining_budget_hours is None
                else round(self._remaining_budget_hours, 3)
            ),
            "geplante_fenster": [slot.as_dict() for slot in plan.slots],
        }


def _smart_budget_inputs(ctx: PriceChargeContext) -> SmartBudgetInputs:
    return SmartBudgetInputs(
        target_soc=ctx.target_soc,
        configured_hours=ctx.hours,
        current_soc=ctx.current_soc,
        capacity_kwh=ctx.capacity_kwh,
        charge_power_w=ctx.charge_power_w,
        pv_forecast_kwh=ctx.pv_forecast_kwh,
        pv_factor=ctx.pv_factor,
    )


def _merge_intervals(
    intervals: Iterable[PricePlanInterval],
    lower_bound: datetime,
    upper_bound: datetime,
) -> tuple[PricePlanInterval, ...]:
    """Intervalle auf den Zyklus begrenzen, sortieren und vereinigen."""
    bounded = sorted(
        (
            PricePlanInterval(
                max(_instant(interval.start), lower_bound),
                min(_instant(interval.end), upper_bound),
            )
            for interval in intervals
            if _instant(interval.end) > lower_bound
            and _instant(interval.start) < upper_bound
        ),
        key=lambda interval: interval.start,
    )
    merged: list[PricePlanInterval] = []
    for interval in bounded:
        if interval.end <= interval.start:
            continue
        if merged and interval.start <= merged[-1].end:
            merged[-1] = PricePlanInterval(
                merged[-1].start, max(merged[-1].end, interval.end)
            )
        else:
            merged.append(interval)
    return tuple(merged)


def _interval_seconds(intervals: Iterable[PricePlanInterval]) -> float:
    return sum(
        (interval.end - interval.start).total_seconds() for interval in intervals
    )
