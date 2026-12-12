"""Tests für das preisoptimierte Laden (anforderung.yaml,
REQ-DYNAMIC-PRICE-CHARGE).

Aufgeteilt in drei Blöcke:
  1. Einlesen der Preisdaten aus den Attributformaten verbreiteter
     Strompreis-Integrationen (parse_price_slots).
  2. Reine Planberechnung je Strategie (compute_plan) - ohne Home Assistant.
  3. Zusammenspiel mit dem Coordinator (Schreibpfad, Vorrangregeln,
     Konfliktdialog gegenüber der Netzladung).
"""

from __future__ import annotations

import asyncio
from collections.abc import Iterator
from contextlib import contextmanager
from datetime import UTC, datetime, timedelta
from datetime import time as dt_time
from unittest.mock import AsyncMock, MagicMock, patch
from zoneinfo import ZoneInfo

import pytest
from homeassistant.components import persistent_notification
from homeassistant.core import State
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import issue_registry as ir
from homeassistant.util import dt as dt_util
from pymodbus.constants import ExcCodes
from pymodbus.exceptions import ModbusException
from pymodbus.pdu import ExceptionResponse

from custom_components.sax_power.application.calibration import CalibrationState
from custom_components.sax_power.const import (
    CELL_CALIBRATION_INTERVAL,
    CONF_GRID_SERVING_PV_FORECAST_SENSOR,
    CONF_PRICE_SENSOR,
    CONF_PV_FORECAST_SENSOR,
    DATA_COORDINATOR,
    DEFAULT_PRICE_STRATEGY,
    DOMAIN,
    ISSUE_PRICE_CHARGE_CONFLICT,
    ISSUE_TIMED_CHARGE_CONFLICT,
    MAX_SOC,
    PRICE_STATUS_CHARGING,
    PRICE_STATUS_CONTROL_UNCONFIRMED,
    PRICE_STATUS_NO_PRICE_DATA,
    PRICE_STATUS_NO_SOC,
    PRICE_STATUS_OFF,
    PRICE_STATUS_PAUSED_GRID_SERVING,
    PRICE_STATUS_PAUSED_MAX_SOC,
    PRICE_STATUS_PAUSED_NEUTRAL_BAND,
    PRICE_STATUS_PAUSED_PV_SURPLUS,
    PRICE_STATUS_PAUSED_TIMED_CHARGE,
    PRICE_STATUS_PV_FORECAST_COVERS,
    PRICE_STATUS_UNCONFIRMED,
    PRICE_STATUS_UPDATING,
    PRICE_STATUS_WAITING,
    PRICE_STRATEGY_ABSOLUTE,
    PRICE_STRATEGY_OFF,
    PRICE_STRATEGY_RELATIVE,
    PRICE_STRATEGY_SMART,
    PRICE_UNIT_AUTO,
    PRICE_UNIT_CT_KWH,
    PV_SURPLUS_HYSTERESIS_CYCLES,
    REG_SUN_IC_CONTROL_MODE,
    REG_SUN_IC_POWER_SETPOINT_PCT,
    SMARTMETER_PV_SURPLUS_THRESHOLD_WATT,
    SUN_IC_CONTROL_MODE_SETPOINT,
    SUN_IC_CONTROL_MODE_SMARTMETER,
)
from custom_components.sax_power.coordinator import SaxPowerCoordinator, to_unsigned16
from custom_components.sax_power.price_optimizer import (
    PriceChargeContext,
    PricePlan,
    PriceSlot,
    compute_plan,
    current_price,
    parse_price_slots,
)
from custom_components.sax_power.repairs import async_create_fix_flow
from custom_components.sax_power.select import SaxPowerPriceStrategySelect
from custom_components.sax_power.switch import SaxPowerPriceChargeSwitch
from tests.ha import MockConfigEntry

from .sun_comm import expire_sun_comm_backoff


def _local(hour: int, minute: int = 0, day: int = 15) -> datetime:
    """Lokale Zeit in der von den Tests genutzten Zeitzone.

    Bewusst eine Funktion statt einer Modulkonstanten: dt_util.
    DEFAULT_TIME_ZONE wird erst von der hass-Fixture gesetzt, ein zur
    Importzeit ausgewerteter Wert läge noch in UTC.
    """
    return datetime(2024, 1, day, hour, minute, tzinfo=dt_util.DEFAULT_TIME_ZONE)


@contextmanager
def _patched_now(hour: int, minute: int = 0):
    """Patcht dt_util.now() auf einen festen Zeitpunkt - siehe
    tests/test_coordinator.py für die Begründung (freezegun würde den
    Hintergrund-Task für die Netzladung/netzdienliches Laden einfrieren)."""
    now = _local(hour, minute, day=1)
    with (
        patch("custom_components.sax_power.coordinator.dt_util.now", return_value=now),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=now.astimezone(UTC),
        ),
    ):
        yield


def _now() -> datetime:
    return _local(12)


class _FakeState:
    """Minimaler Ersatz für homeassistant.core.State - parse_price_slots
    braucht nur `attributes`."""

    def __init__(self, state: str = "0.25", **attributes: object) -> None:
        self.state = state
        self.attributes = attributes


# ===========================================================================
# 1. Preisdaten einlesen
# ===========================================================================
def test_parse_price_slots_nordpool_raw_today_and_tomorrow() -> None:
    """Nordpool/EPEX-Stil: raw_today/raw_tomorrow mit start/end/value."""
    state = _FakeState(
        raw_today=[
            {
                "start": _local(12).isoformat(),
                "end": _local(13).isoformat(),
                "value": 0.30,
            },
            {
                "start": _local(13).isoformat(),
                "end": _local(14).isoformat(),
                "value": 0.10,
            },
        ],
        raw_tomorrow=[
            {
                "start": _local(0, day=16).isoformat(),
                "end": _local(1, day=16).isoformat(),
                "value": 0.05,
            },
        ],
    )
    slots = parse_price_slots(state, now=_now())

    assert len(slots) == 3
    assert slots[0].price == pytest.approx(0.30)
    assert slots[1].start == _local(13)
    assert slots[2].price == pytest.approx(0.05)


def test_parse_price_slots_tibber_number_lists() -> None:
    """Tibber-Stil: `today`/`tomorrow` sind reine Zahlenlisten für einen
    Kalendertag - die Startzeiten müssen daraus abgeleitet werden."""
    state = _FakeState(today=[0.10 + i / 100 for i in range(24)])
    slots = parse_price_slots(state, now=_now())

    assert len(slots) == 24
    assert slots[0].start == _local(0)
    assert slots[0].end == _local(1)
    assert slots[23].price == pytest.approx(0.33)


def test_parse_price_slots_quarter_hourly_entries() -> None:
    """96 Werte pro Tag ergeben Viertelstunden-Slots."""
    state = _FakeState(today=[0.2] * 96)
    slots = parse_price_slots(state, now=_now())

    assert len(slots) == 96
    assert slots[0].end - slots[0].start == timedelta(minutes=15)


@pytest.fixture
def berlin_time_zone() -> Iterator[ZoneInfo]:
    berlin = ZoneInfo("Europe/Berlin")
    previous = dt_util.DEFAULT_TIME_ZONE
    dt_util.set_default_time_zone(berlin)
    try:
        yield berlin
    finally:
        dt_util.set_default_time_zone(previous)


@pytest.mark.parametrize("attribute", ["today", "tomorrow"])
@pytest.mark.parametrize("slot_minutes", [60, 15])
@pytest.mark.parametrize(
    ("month", "day", "day_hours"), [(1, 15, 24), (3, 29, 23), (10, 25, 25)]
)
def test_numeric_price_arrays_cover_local_calendar_day(
    berlin_time_zone: ZoneInfo,
    attribute: str,
    slot_minutes: int,
    month: int,
    day: int,
    day_hours: int,
) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: Tagespreise behalten reale Tarifintervalle."""
    day_start = datetime(2026, month, day, tzinfo=berlin_time_zone)
    now = day_start - timedelta(days=attribute == "tomorrow")
    count = day_hours * 60 // slot_minutes
    prices = [index / 1000 for index in range(count)]

    slots = parse_price_slots(_FakeState(**{attribute: prices}), now=now)

    assert len(slots) == count
    assert [slot.price for slot in slots] == prices
    for index, slot in enumerate(slots):
        assert slot.start.astimezone(UTC) == day_start.astimezone(UTC) + timedelta(
            minutes=index * slot_minutes
        )
        assert slot.end.astimezone(UTC) == day_start.astimezone(UTC) + timedelta(
            minutes=(index + 1) * slot_minutes
        )
    assert slots[-1].end.isoformat() == (day_start + timedelta(days=1)).isoformat()


@pytest.mark.parametrize("attribute", ["today", "tomorrow"])
@pytest.mark.parametrize(("month", "day"), [(1, 15), (3, 29), (10, 25)])
def test_numeric_price_arrays_keep_exact_day_end_for_fractional_slots(
    berlin_time_zone: ZoneInfo, attribute: str, month: int, day: int
) -> None:
    """Issue #105: Gerundete Teildauern dürfen die Tagesgrenze nicht verschieben."""
    day_start = datetime(2026, month, day, tzinfo=berlin_time_zone)
    now = day_start - timedelta(days=attribute == "tomorrow")

    slots = parse_price_slots(_FakeState(**{attribute: [0.20] * 7}), now=now)

    assert len(slots) == 7
    assert slots[0].start.isoformat() == day_start.isoformat()
    assert slots[-1].end.isoformat() == (day_start + timedelta(days=1)).isoformat()
    assert all(
        previous.end.astimezone(UTC) == following.start.astimezone(UTC)
        for previous, following in zip(slots, slots[1:], strict=False)
    )


def test_numeric_price_arrays_report_spring_price_after_clock_change(
    berlin_time_zone: ZoneInfo,
) -> None:
    """Issue #105: Nach dem Uhrsprung gilt um 03:30 der dritte Stundenpreis."""
    now = datetime(2026, 3, 29, 3, 30, tzinfo=berlin_time_zone)
    slots = parse_price_slots(
        _FakeState(today=[index / 100 for index in range(23)]), now=now
    )

    assert current_price(slots, now) == pytest.approx(0.02)
    assert compute_plan(now, slots, _ctx(max_price=0.02)).charge_now


def test_numeric_price_arrays_preserve_autumn_folds_and_price_limit(
    berlin_time_zone: ZoneInfo,
) -> None:
    """Issue #105: Ein verschobener Billigpreis darf keine Netzladung auslösen."""
    day_start = datetime(2026, 10, 25, tzinfo=berlin_time_zone)
    slots = parse_price_slots(
        _FakeState(today=[index / 100 for index in range(25)]), now=day_start
    )
    first = datetime(2026, 10, 25, 2, 55, tzinfo=berlin_time_zone, fold=0)
    second = datetime(2026, 10, 25, 2, 55, tzinfo=berlin_time_zone, fold=1)

    assert slots[2].start.hour == slots[3].start.hour == 2
    assert slots[2].start.fold == 0
    assert slots[3].start.fold == 1
    assert current_price(slots, first) == pytest.approx(0.02)
    assert current_price(slots, second) == pytest.approx(0.03)

    now = datetime(2026, 10, 25, 3, 5, tzinfo=berlin_time_zone)
    plan = compute_plan(now, slots, _ctx(max_price=0.03))

    assert plan.current_price == pytest.approx(0.04)
    assert not plan.charge_now
    relative = compute_plan(
        first, slots, _ctx(strategy=PRICE_STRATEGY_RELATIVE, hours=2)
    )
    assert relative.charge_now
    assert sum(
        (
            slot.end.astimezone(UTC) - slot.start.astimezone(UTC)
            for slot in relative.slots
        ),
        timedelta(),
    ) == timedelta(hours=2)
    assert relative.slots[1].start.fold == 1


def test_parse_price_slots_data_attribute_with_start_time() -> None:
    """ENTSO-e/Awattar-Stil: `data` mit start_time/price, ohne Endzeit -
    das Ende ergibt sich aus dem Beginn des Folge-Slots."""
    state = _FakeState(
        data=[
            {"start_time": _local(12).isoformat(), "price": 0.22},
            {"start_time": _local(13).isoformat(), "price": 0.18},
        ]
    )
    slots = parse_price_slots(state, now=_now())

    assert slots[0].end == _local(13)
    # Letzter Slot ohne Nachfolger: Länge aus dem kleinsten bekannten Abstand.
    assert slots[1].end == _local(14)


@pytest.mark.parametrize("explicit_end", [False, True])
def test_last_irregular_slot_uses_shortest_gap_unless_end_is_known(
    explicit_end: bool,
) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: Unbestätigte Preisgültigkeit kurz halten (#217)."""
    starts = [_local(8), _local(9), _local(9, 15), _local(10, 15), _local(11, 15)]
    entries = [{"start_time": start.isoformat(), "price": 0.20} for start in starts]
    if explicit_end:
        entries[-1]["end_time"] = _local(12, 15).isoformat()
    slots = parse_price_slots(_FakeState(data=entries), now=_local(8))

    assert [slot.end for slot in slots[:-1]] == starts[1:]
    assert slots[-1].end == (_local(12, 15) if explicit_end else _local(11, 30))
    if not explicit_end:
        assert current_price(slots, _local(11, 30)) is None


def test_explicit_slots_keep_both_autumn_folds() -> None:
    berlin = ZoneInfo("Europe/Berlin")
    first = datetime(2026, 10, 25, 2, 30, tzinfo=berlin, fold=0)
    second = datetime(2026, 10, 25, 2, 30, tzinfo=berlin, fold=1)
    state = _FakeState(
        forecast=[
            {
                "start": "2026-10-25T02:00:00+02:00",
                "end": "2026-10-25T02:00:00+01:00",
                "price": 0.10,
            },
            {
                "start": "2026-10-25T02:00:00+01:00",
                "end": "2026-10-25T03:00:00+01:00",
                "price": 0.30,
            },
        ]
    )

    slots = parse_price_slots(state, now=first)

    assert len(slots) == 2
    assert current_price(slots, first) == pytest.approx(0.10)
    assert current_price(slots, second) == pytest.approx(0.30)
    assert [
        slot.end.astimezone(UTC) - slot.start.astimezone(UTC) for slot in slots
    ] == [timedelta(hours=1), timedelta(hours=1)]
    plan = compute_plan(
        datetime(2026, 10, 25, 1, 59, tzinfo=berlin),
        slots,
        _ctx(strategy=PRICE_STRATEGY_RELATIVE, hours=2),
    )
    assert len(plan.slots) == 2
    assert sum(
        (slot.end.astimezone(UTC) - slot.start.astimezone(UTC) for slot in plan.slots),
        timedelta(),
    ) == timedelta(hours=2)


def test_explicit_slot_across_spring_jump_has_one_real_hour() -> None:
    berlin = ZoneInfo("Europe/Berlin")
    state = _FakeState(
        forecast=[
            {
                "start": "2026-03-29T01:00:00+01:00",
                "end": "2026-03-29T03:00:00+02:00",
                "price": 0.20,
            }
        ]
    )

    slot = parse_price_slots(state, now=datetime(2026, 3, 29, 1, 30, tzinfo=berlin))[0]

    assert slot.end.astimezone(UTC) - slot.start.astimezone(UTC) == timedelta(hours=1)
    assert slot.overlaps(datetime(2026, 3, 29, 1, 30, tzinfo=berlin))


def test_parse_price_slots_converts_cent_via_unit() -> None:
    """ct/kWh wird anhand der Sensor-Einheit automatisch auf EUR/kWh
    umgerechnet."""
    state = _FakeState(
        unit_of_measurement="ct/kWh",
        today=[25.0] * 24,
    )
    slots = parse_price_slots(state, now=_now(), unit=PRICE_UNIT_AUTO)

    assert slots[0].price == pytest.approx(0.25)


@pytest.mark.parametrize(("marketprice", "expected"), [(80, 0.08), (1, 0.001)])
def test_parse_awattar_marketprice_converts_eur_per_mwh(
    marketprice: float, expected: float
) -> None:
    state = _FakeState(
        unit_of_measurement="Eur/MWh",
        forecast=[
            {
                "start": _local(12).isoformat(),
                "end": _local(13).isoformat(),
                "marketprice": marketprice,
            }
        ],
    )

    slots = parse_price_slots(state, now=_now(), unit=PRICE_UNIT_AUTO)

    assert slots[0].price == pytest.approx(expected)


@pytest.mark.parametrize("marketprice", [-42.09, 0, 42.09])
def test_parse_awattar_data_uses_epoch_milliseconds(marketprice: float) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: Read the documented aWATTar data contract."""
    start = datetime(2026, 9, 26, 8, tzinfo=UTC)
    end = start + timedelta(minutes=15)
    state = _FakeState(
        unit_of_measurement="Eur/MWh",
        data=[
            {
                "start_timestamp": int(start.timestamp() * 1000),
                "end_timestamp": int(end.timestamp() * 1000),
                "marketprice": marketprice,
                "unit": "Eur/MWh",
            }
        ],
    )

    slots = parse_price_slots(state, now=_now())

    assert len(slots) == 1
    assert slots[0].start.astimezone(UTC) == start
    assert slots[0].end.astimezone(UTC) == end
    assert slots[0].price == pytest.approx(marketprice / 1000)


@pytest.mark.parametrize(
    "invalid_start", [None, True, "bad", float("nan"), float("inf"), 10**400]
)
def test_invalid_awattar_timestamp_preserves_other_slots(invalid_start: object) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: One malformed timestamp cannot lose valid prices."""
    start = datetime(2026, 9, 26, 8, tzinfo=UTC)
    state = _FakeState(
        unit_of_measurement="Eur/MWh",
        data=[
            {"start_timestamp": invalid_start, "marketprice": 10},
            {
                "start_timestamp": int(start.timestamp() * 1000),
                "end_timestamp": int(start.timestamp() * 1000) + 3600000,
                "marketprice": 80,
            },
        ],
    )

    slots = parse_price_slots(state, now=_now())

    assert len(slots) == 1
    assert slots[0].start.astimezone(UTC) == start
    assert slots[0].price == pytest.approx(0.08)


@pytest.mark.parametrize("unit", ["SEK/kWh", "USD/MWh", "kWh", "%"])
def test_parse_price_slots_rejects_foreign_units(unit: str) -> None:
    """REQ-ECONOMICS-TARIFFS: Fremde Werte sind keine Euro-Preisvorschau."""
    state = _FakeState(unit_of_measurement=unit, today=[1.25] * 24)
    assert parse_price_slots(state, now=_now(), unit=PRICE_UNIT_AUTO) == []


def test_parse_price_slots_explicit_unit_overrides_sensor_unit() -> None:
    """Fehlt am Sensor eine (brauchbare) Einheit, lässt sie sich erzwingen."""
    state = _FakeState(today=[25.0] * 24)
    slots = parse_price_slots(state, now=_now(), unit=PRICE_UNIT_CT_KWH)

    assert slots[0].price == pytest.approx(0.25)


def test_parse_price_slots_explicit_attribute_wins() -> None:
    """Ein konfiguriertes Attribut hat Vorrang vor der Auto-Erkennung."""
    state = _FakeState(
        today=[0.10] * 24,
        eigene_vorschau=[
            {"start": _local(12).isoformat(), "value": 0.99},
        ],
    )
    slots = parse_price_slots(state, now=_now(), attribute="eigene_vorschau")

    assert len(slots) == 1
    assert slots[0].price == pytest.approx(0.99)


@pytest.mark.parametrize(
    "state",
    [
        None,
        _FakeState(),  # gar keine Attribute
        _FakeState(today=[]),  # leere Liste
        _FakeState(today=["keine Zahl"]),  # unbrauchbare Einträge
    ],
)
def test_parse_price_slots_returns_empty_without_usable_data(state: object) -> None:
    assert parse_price_slots(state, now=_now()) == []


@pytest.mark.parametrize("invalid_price", [None, "unavailable", "nan", True])
def test_invalid_price_keeps_its_slot_boundary(invalid_price: object) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: Fehlende Preise verlängern keine Ladefreigabe."""
    state = _FakeState(
        forecast=[
            {"start": _local(12).isoformat(), "price": 0.10},
            {"start": _local(13).isoformat(), "price": invalid_price},
            {"start": _local(14).isoformat(), "price": 0.30},
        ]
    )

    slots = parse_price_slots(state, now=_now())
    plan = compute_plan(_local(13, 30), slots, _ctx())

    assert slots[0].end == _local(13)
    assert current_price(slots, _local(13, 30)) is None
    assert not plan.charge_now


@pytest.mark.parametrize(
    ("prices", "expected"),
    [
        ([None, 0.10], 0.10),
        ([0.10, None], 0.10),
        ([0.10, 0.10], 0.10),
        ([0.10, 0.20], None),
    ],
)
def test_duplicate_forecast_starts_require_an_unambiguous_readable_price(
    prices: list[float | None], expected: float | None
) -> None:
    """REQ-VUE-ELECTRICITY-TARIFF: Grenzen sind keine widersprüchlichen Preise."""
    state = _FakeState(
        forecast=[
            *({"start": _local(12).isoformat(), "price": price} for price in prices),
            {"start": _local(13).isoformat(), "price": 0.30},
        ]
    )

    slots = parse_price_slots(state, now=_now())

    assert len(slots) == (3 if expected is None else 2)
    if expected is None:
        assert current_price(slots, _now()) is None
        assert not compute_plan(_now(), slots, _ctx()).charge_now
    else:
        assert current_price(slots, _now()) == pytest.approx(expected)
    assert slots[0].end == _local(13)


@pytest.mark.parametrize(
    "invalid_start",
    ["2024-02-30T12:00:00", "2024-01-15T25:00:00", float("nan"), float("inf")],
)
def test_malformed_forecast_timestamps_do_not_abort_planning(
    invalid_start: object,
) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: Einzelne defekte Anbieterwerte isolieren."""
    state = _FakeState(
        forecast=[
            {"start": invalid_start, "price": 0.05},
            {"start": _local(12).isoformat(), "price": 0.30},
        ]
    )

    slots = parse_price_slots(state, now=_now())

    assert len(slots) == 1
    assert current_price(slots, _now()) == pytest.approx(0.30)


# ===========================================================================
# 2. Planberechnung
# ===========================================================================
def _slots(*prices: float, start_hour: int = 12) -> list[PriceSlot]:
    """Stündliche Slots ab `start_hour` mit den übergebenen Preisen."""
    return [
        PriceSlot(
            start=_local(start_hour + index),
            end=_local(start_hour + index + 1),
            price=price,
        )
        for index, price in enumerate(prices)
    ]


def _ctx(**overrides: object) -> PriceChargeContext:
    defaults: dict[str, object] = {
        "enabled": True,
        "strategy": PRICE_STRATEGY_ABSOLUTE,
        "max_price": 0.20,
        "hours": 3,
        "target_soc": 80,
        "current_soc": 40,
        "capacity_kwh": 10.0,
        "charge_power_w": 3000,
        "pv_forecast_kwh": None,
        "pv_factor": 0.8,
    }
    defaults.update(overrides)
    return PriceChargeContext(**defaults)  # type: ignore[arg-type]


def test_compute_plan_off_when_disabled() -> None:
    plan = compute_plan(_now(), _slots(0.01), _ctx(enabled=False))

    assert plan.status == PRICE_STATUS_OFF
    assert plan.charge_now is False


def test_compute_plan_off_when_strategy_off() -> None:
    plan = compute_plan(_now(), _slots(0.01), _ctx(strategy=PRICE_STRATEGY_OFF))

    assert plan.status == PRICE_STATUS_OFF


def test_compute_plan_reports_missing_price_data() -> None:
    plan = compute_plan(_now(), [], _ctx())

    assert plan.status == PRICE_STATUS_NO_PRICE_DATA
    assert plan.next_start is None


def test_compute_plan_ignores_slots_in_the_past() -> None:
    """Nur Slots, die jetzt oder später enden, gehen in die Auswahl ein."""
    past = PriceSlot(start=_local(8), end=_local(9), price=0.01)
    plan = compute_plan(_now(), [past, *_slots(0.30)], _ctx())

    assert plan.charge_now is False
    assert plan.status == PRICE_STATUS_WAITING


def test_compute_plan_absolute_charges_below_threshold() -> None:
    plan = compute_plan(_now(), _slots(0.15, 0.30), _ctx(max_price=0.20))

    assert plan.charge_now is True
    assert plan.status == PRICE_STATUS_CHARGING
    assert plan.next_start == _local(12)
    assert plan.current_price == pytest.approx(0.15)


def test_compute_plan_absolute_waits_and_reports_next_start() -> None:
    """Über der Preisgrenze wird nicht geladen - der Sensor zeigt aber, wann
    das nächste günstige Fenster beginnt."""
    plan = compute_plan(_now(), _slots(0.30, 0.28, 0.12), _ctx(max_price=0.20))

    assert plan.charge_now is False
    assert plan.status == PRICE_STATUS_WAITING
    assert plan.next_start == _local(14)


def test_compute_plan_relative_selects_cheapest_hours() -> None:
    """ "Lade in den 2 günstigsten Stunden" wählt genau diese aus - unabhängig
    davon, ob sie am Anfang oder Ende des Horizonts liegen."""
    plan = compute_plan(
        _now(),
        _slots(0.30, 0.10, 0.40, 0.05),
        _ctx(strategy=PRICE_STRATEGY_RELATIVE, hours=2),
    )

    assert [slot.start for slot in plan.slots] == [_local(13), _local(15)]
    assert plan.charge_now is False
    assert plan.next_start == _local(13)
    # Die Preisgrenze des Plans ist der teuerste noch ausgewählte Slot.
    assert plan.threshold == pytest.approx(0.10)


def test_compute_plan_relative_charges_when_cheapest_slot_is_now() -> None:
    plan = compute_plan(
        _now(),
        _slots(0.05, 0.30, 0.40),
        _ctx(strategy=PRICE_STRATEGY_RELATIVE, hours=1),
    )

    assert plan.charge_now is True
    assert plan.status == PRICE_STATUS_CHARGING


def test_compute_plan_relative_limits_to_planning_horizon() -> None:
    """Slots jenseits von PRICE_PLAN_HORIZON_HOURS gehen nicht in die
    Auswahl ein, auch wenn sie billiger wären."""
    far_away = PriceSlot(
        start=_now() + timedelta(hours=30),
        end=_now() + timedelta(hours=31),
        price=0.01,
    )
    plan = compute_plan(
        _now(),
        [*_slots(0.30, 0.20), far_away],
        _ctx(strategy=PRICE_STRATEGY_RELATIVE, hours=1),
    )

    assert [slot.start for slot in plan.slots] == [_local(13)]


def test_compute_plan_smart_skips_grid_charge_when_pv_forecast_covers_demand() -> None:
    """Kernnutzen des Smart-Modus: 40 % -> 80 % bei 10 kWh sind 4 kWh; die
    Prognose liefert davon nutzbar 8 kWh * 0.8 = 6.4 kWh - es wird gar kein
    Netzstrom eingekauft."""
    plan = compute_plan(
        _now(),
        _slots(0.05, 0.05, 0.05),
        _ctx(strategy=PRICE_STRATEGY_SMART, pv_forecast_kwh=8.0, pv_factor=0.8),
    )

    assert plan.status == PRICE_STATUS_PV_FORECAST_COVERS
    assert plan.charge_now is False
    assert plan.slots == ()
    assert plan.needed_hours == 0


@pytest.mark.parametrize("forecast", [None, 0, 3])
def test_smart_reached_target_does_not_credit_the_forecast(
    forecast: float | None,
) -> None:
    plan = compute_plan(
        _now(),
        _slots(0.1),
        _ctx(
            strategy=PRICE_STRATEGY_SMART,
            current_soc=80,
            target_soc=80,
            pv_forecast_kwh=forecast,
        ),
    )
    assert plan.status == PRICE_STATUS_PAUSED_MAX_SOC
    assert not plan.charge_now and not plan.slots


def test_compute_plan_smart_derives_hours_from_remaining_demand() -> None:
    """4 kWh Bedarf minus 1.6 kWh nutzbare Prognose = 2.4 kWh; bei 3 kW
    Ladeleistung also 0.8 h -> ein einziger (der günstigste) Slot."""
    plan = compute_plan(
        _now(),
        _slots(0.30, 0.10, 0.20),
        _ctx(
            strategy=PRICE_STRATEGY_SMART,
            hours=3,
            pv_forecast_kwh=2.0,
            pv_factor=0.8,
        ),
    )

    assert plan.needed_hours == 1
    assert [slot.start for slot in plan.slots] == [_local(13)]


def test_compute_plan_smart_respects_hours_slider_as_upper_bound() -> None:
    """Auch wenn rechnerisch mehr nötig wäre, kauft die Automatik nie mehr
    Stunden ein, als der Schieberegler erlaubt."""
    plan = compute_plan(
        _now(),
        _slots(0.30, 0.10, 0.20, 0.15),
        _ctx(
            strategy=PRICE_STRATEGY_SMART,
            hours=1,
            current_soc=0,
            target_soc=100,
            capacity_kwh=20.0,
            charge_power_w=1000,
        ),
    )

    assert len(plan.slots) == 1


@pytest.mark.parametrize(
    ("pv_kwh", "expected_start", "expected_minutes"),
    [(0, 13, 94), (0.9, 14, 36)],
)
def test_smart_chooses_earlier_slot_only_for_the_soc_range_charged_from_grid(
    pv_kwh: float, expected_start: int, expected_minutes: int
) -> None:
    plan = compute_plan(
        _now(),
        _slots(0.30, 0.20, 0.10),
        _ctx(
            strategy=PRICE_STRATEGY_SMART,
            current_soc=75,
            target_soc=99,
            charge_power_w=5000,
            pv_forecast_kwh=pv_kwh,
            pv_factor=1,
        ),
    )
    assert plan.next_start == _local(expected_start)
    assert sum(
        (slot.end - slot.start for slot in plan.slots), timedelta()
    ) == timedelta(minutes=expected_minutes)


def test_smart_reports_exact_hours_across_multiple_soc_bands() -> None:
    plan = compute_plan(
        _now(),
        _slots(*[0.1] * 5),
        _ctx(
            strategy=PRICE_STRATEGY_SMART,
            hours=5,
            current_soc=17,
            target_soc=77,
            charge_power_w=1500,
        ),
    )
    assert plan.needed_hours == len(plan.slots) == 4


def test_smart_exact_pv_coverage_has_no_residual_grid_slot() -> None:
    plan = compute_plan(
        _now(),
        _slots(0.1),
        _ctx(
            strategy=PRICE_STRATEGY_SMART,
            current_soc=24,
            target_soc=90,
            pv_forecast_kwh=6.6,
            pv_factor=1,
        ),
    )
    assert plan.status == PRICE_STATUS_PV_FORECAST_COVERS
    assert plan.needed_hours == 0
    assert not plan.slots


@pytest.mark.parametrize(
    "invalid",
    [
        {"capacity_kwh": None},
        {"capacity_kwh": float("nan")},
        {"charge_power_w": -1},
        {"charge_power_w": float("inf")},
        {"current_soc": 101},
    ],
)
def test_compute_plan_smart_falls_back_to_hours_without_valid_measurements(
    invalid: dict[str, float | None],
) -> None:
    """Ohne gültige Gerätewerte plant Smart die eingestellten Stunden."""
    plan = compute_plan(
        _now(),
        _slots(0.30, 0.10, 0.20),
        _ctx(strategy=PRICE_STRATEGY_SMART, hours=2, **invalid),
    )

    assert len(plan.slots) == 2


def test_compute_plan_clips_last_quarter_hour_to_exact_duration() -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: Teilslots dürfen das Zeitbudget nicht
    überschreiten - weder am bereits laufenden Anfang noch am Planende."""
    now = _local(12, 7)
    slots = [
        PriceSlot(
            start=_local(12) + timedelta(minutes=15 * index),
            end=_local(12) + timedelta(minutes=15 * (index + 1)),
            price=0.1 + index / 100,
        )
        for index in range(8)
    ]

    plan = compute_plan(
        now,
        slots,
        _ctx(strategy=PRICE_STRATEGY_RELATIVE, hours=1),
    )

    assert plan.slots[0].start == now
    assert plan.slots[-1].end == _local(13, 7)
    assert sum(
        (slot.end - slot.start for slot in plan.slots), timedelta()
    ) == timedelta(hours=1)


def test_relative_replanning_never_refills_elapsed_budget(hass) -> None:
    """Issue #154: Acht ansteigende Stunden dürfen durch rollende
    Neuberechnung nicht acht statt der konfigurierten drei Stunden laden."""
    coordinator = _make_coordinator(hass)
    planner = coordinator.price_planner
    ctx = _ctx(strategy=PRICE_STRATEGY_RELATIVE, hours=3)
    slots = _slots(*[0.1 + index / 100 for index in range(8)])

    for hour in range(8):
        planner._compute_budgeted_plan(_local(12 + hour), slots, ctx)

    cycle = planner._cycle_state
    assert cycle is not None
    assert sum(
        (interval.end - interval.start for interval in cycle.intervals),
        timedelta(),
    ) == timedelta(hours=3)


def test_replanning_replaces_future_slots_without_extending_budget(hass) -> None:
    """Neue Morgenpreise dürfen den Restplan verbessern; Timer und ein
    identischer Sensor-Event dürfen die Gesamtdauer aber nicht vergrößern."""
    coordinator = _make_coordinator(hass)
    planner = coordinator.price_planner
    ctx = _ctx(strategy=PRICE_STRATEGY_RELATIVE, hours=3)
    first_slots = _slots(0.10, 0.20, 0.30, 0.40)
    initial = planner._compute_budgeted_plan(_local(12), first_slots, ctx)
    original_state = planner._cycle_state

    repeated = planner._compute_budgeted_plan(_local(12), first_slots, ctx)

    assert repeated == initial
    assert planner._cycle_state == original_state

    updated_slots = [
        *first_slots,
        PriceSlot(_local(0, day=16), _local(1, day=16), 0.01),
        PriceSlot(_local(1, day=16), _local(2, day=16), 0.02),
    ]
    replanned = planner._compute_budgeted_plan(_local(13), updated_slots, ctx)
    cycle = planner._cycle_state

    assert [slot.start for slot in replanned.slots] == [
        _local(0, day=16),
        _local(1, day=16),
    ]
    assert cycle is not None
    assert sum(
        (interval.end - interval.start for interval in cycle.intervals),
        timedelta(),
    ) == timedelta(hours=3)


def test_smart_replanning_does_not_refill_unchanged_required_duration(hass) -> None:
    """Auch der berechnete Smart-Bedarf ist ein Zyklusbudget und kein bei
    jedem 60-Sekunden-Tick neu gewährtes Kontingent."""
    coordinator = _make_coordinator(hass)
    planner = coordinator.price_planner
    ctx = _ctx(
        strategy=PRICE_STRATEGY_SMART,
        hours=3,
        current_soc=40,
        target_soc=80,
        capacity_kwh=10.0,
        charge_power_w=3000,
        pv_forecast_kwh=None,
    )
    slots = _slots(*[0.1 + index / 100 for index in range(8)])

    planner._compute_budgeted_plan(_local(12), slots, ctx)
    planner._compute_budgeted_plan(_local(13), slots, ctx)
    cycle = planner._cycle_state

    assert cycle is not None
    # 40–75% at 3 kW takes 70 minutes, then the curve adds 12 minutes to 80%.
    assert cycle.budget_seconds == pytest.approx(82 * 60)
    assert sum(
        (interval.end - interval.start).total_seconds() for interval in cycle.intervals
    ) == pytest.approx(82 * 60)


async def test_price_cycle_survives_restart_without_refilling_budget(hass) -> None:
    """Ein HA-Neustart im laufenden Zyklus darf vergangene Auswahl nicht
    vergessen und dadurch wieder die vollen drei Stunden freigeben."""
    entry_id = "price-cycle-restart"
    coordinator = SaxPowerCoordinator(
        hass,
        _make_client(),
        slave_id=64,
        slave_id_extended=100,
        scan_interval=10,
        entry_id=entry_id,
    )
    planner = coordinator.price_planner
    await planner.async_load_cycle_state()
    ctx = _ctx(strategy=PRICE_STRATEGY_RELATIVE, hours=3)
    slots = _slots(*[0.1 + index / 100 for index in range(8)])
    planner._compute_budgeted_plan(_local(12), slots, ctx)
    await planner.async_flush_cycle_state()

    restarted = SaxPowerCoordinator(
        hass,
        _make_client(),
        slave_id=64,
        slave_id_extended=100,
        scan_interval=10,
        entry_id=entry_id,
    )
    await restarted.price_planner.async_load_cycle_state()
    replanned = restarted.price_planner._compute_budgeted_plan(
        _local(13, 30), slots, ctx
    )
    cycle = restarted.price_planner._cycle_state

    assert cycle is not None
    assert cycle.anchor == _local(12).astimezone(UTC)
    assert sum(
        (slot.end - slot.start for slot in replanned.slots), timedelta()
    ) == timedelta(hours=1, minutes=30)
    assert sum(
        (interval.end - interval.start for interval in cycle.intervals),
        timedelta(),
    ) == timedelta(hours=3)


# ===========================================================================
# 3. Zusammenspiel mit dem Coordinator
# ===========================================================================
def _make_client() -> MagicMock:
    client = MagicMock()
    client.connected = True
    client.connect = AsyncMock(return_value=True)
    client.read_holding_registers = AsyncMock(
        return_value=ExceptionResponse(3, ExcCodes.GATEWAY_NO_RESPONSE)
    )
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)
    return client


def _make_coordinator(hass, client: MagicMock | None = None) -> SaxPowerCoordinator:
    if hass.config_entries.async_get_entry("test_entry_id") is None:
        MockConfigEntry(domain=DOMAIN, entry_id="test_entry_id").add_to_hass(hass)
    coordinator = SaxPowerCoordinator(
        hass,
        client or _make_client(),
        slave_id=64,
        slave_id_extended=100,
        scan_interval=10,
        entry_id="test_entry_id",
    )
    coordinator._timed_charge_min_soc = MAX_SOC
    return coordinator


def _charging_plan() -> PricePlan:
    """Plan, der für "jetzt" ein ausgewähltes Preisfenster meldet."""
    now = dt_util.now()
    slot = PriceSlot(start=now, end=now + timedelta(hours=1), price=0.05)
    return PricePlan(
        status=PRICE_STATUS_CHARGING,
        charge_now=True,
        next_start=slot.start,
        slots=(slot,),
        current_price=slot.price,
        threshold=slot.price,
    )


def _waiting_plan() -> PricePlan:
    slot = PriceSlot(start=_local(20), end=_local(21), price=0.05)
    return PricePlan(
        status=PRICE_STATUS_WAITING,
        charge_now=False,
        next_start=slot.start,
        slots=(slot,),
        current_price=0.32,
        threshold=slot.price,
    )


def test_context_uses_ic_max_power_reference_as_charge_power(hass) -> None:
    """ "Max. Netzladeleistung" wurde entfernt (siehe anforderung.yaml,
    REQ-TIMED-SOC-CHARGE) - die Bedarfsrechnung im Smart-Modus nimmt
    stattdessen "ic_max_power_reference" (Register 40053, vom Gerät selbst
    gemeldet) als angenommene Ladeleistung."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}

    ctx = coordinator.price_planner._context()

    assert ctx.charge_power_w == 4600


def test_context_treats_missing_battery_capacity_as_unknown(hass) -> None:
    """REQ-SUNSPEC-DATATYPES: Ein nicht implementierter Skalierungsfaktor
    für Register 40097 decodiert battery_capacity als None (statt eines
    falschen Zahlenwerts) - die Bedarfsrechnung darf dann keine falsche
    Kapazität annehmen."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "battery_capacity": None,
    }

    ctx = coordinator.price_planner._context()

    assert ctx.capacity_kwh is None


def test_context_uses_effective_calibration_target(hass) -> None:
    coordinator = _make_coordinator(hass)
    now = datetime(2026, 8, 24, 8, 0, tzinfo=UTC)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}
    coordinator._max_soc = 80
    coordinator._cell_calibration_state = CalibrationState(
        now - CELL_CALIBRATION_INTERVAL,
        was_full=False,
    )
    coordinator._cell_calibration_active = True

    assert coordinator.price_planner._context().target_soc == 100

    coordinator._cell_calibration_active = False
    assert coordinator.price_planner._context().target_soc == 80


def test_evaluate_reports_current_price_even_when_price_charge_disabled(
    hass,
) -> None:
    """price_charge_current_price ist eine reine Info-Anzeige und darf nicht
    an der Lade-Automatik hängen - sonst zeigt sie "unbekannt", obwohl der
    Preis-Sensor korrekt konfiguriert ist und aktuelle Daten liefert (siehe
    anforderung.yaml, REQ-DYNAMIC-PRICE-CHARGE)."""
    hass.states.async_set(
        "sensor.epex_spot_data_market_price",
        "0.179",
        {
            "unit_of_measurement": "EUR/kWh",
            "data": [
                {
                    "start_time": _local(12).isoformat(),
                    "end_time": _local(13).isoformat(),
                    "price_per_kwh": 0.179,
                }
            ],
        },
    )
    coordinator = _make_coordinator(hass)
    coordinator.options = {CONF_PRICE_SENSOR: "sensor.epex_spot_data_market_price"}
    coordinator.data = {}

    with patch(
        "custom_components.sax_power.price_optimizer.dt_util.now",
        return_value=_local(12, 30),
    ):
        plan = coordinator.price_planner.evaluate()

    assert coordinator.price_charge_enabled is False
    assert plan.status == PRICE_STATUS_OFF
    assert plan.current_price == pytest.approx(0.179)


async def _enable_price_charge(coordinator: SaxPowerCoordinator) -> None:
    await coordinator.async_set_price_charge_strategy(PRICE_STRATEGY_RELATIVE)
    await coordinator.async_set_max_soc(80)
    await coordinator.async_set_price_charge_enabled(True)


async def test_price_charge_writes_setpoint_when_plan_says_charge(hass) -> None:
    """Erfüllte Bedingung -> Zwangsladung aus dem Netz über den
    SunSpec-Schreibpfad (Register 40051 + 40049)."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await _enable_price_charge(coordinator)
    coordinator.price_planner.plan = _charging_plan()

    try:
        await coordinator._async_enforce_grid_charge(
            {"ic_max_power_reference": 4600, "soc": 50}
        )
        await asyncio.sleep(0.1)

        assert coordinator.price_charge_active is True
        assert coordinator.sun_charge_active is True
        assert coordinator.price_charge_status == PRICE_STATUS_CHARGING
        client.write_register.assert_any_await(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SETPOINT,
            device_id=100,
        )
        # Lädt immer mit maximal möglicher Leistung (MIN_SETPOINT_POWER
        # sättigt in _watts_to_ic_setpoint_raw auf -100 %), sunssf -2 ->
        # -10000.
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=to_unsigned16(-10000),
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_price_charge_idle_returns_to_zero_feed_in_mode(hass) -> None:
    """Nicht erfüllte Bedingung -> zurück in die SmartMeter-Nullregelung."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}
    await _enable_price_charge(coordinator)
    coordinator.price_planner.plan = _waiting_plan()

    await coordinator._async_enforce_grid_charge({"soc": 50})

    assert coordinator.price_charge_active is False
    assert coordinator.sun_charge_active is False
    assert coordinator.price_charge_status == PRICE_STATUS_WAITING


@pytest.mark.parametrize(
    "status",
    [
        PRICE_STATUS_CHARGING,
        PRICE_STATUS_PV_FORECAST_COVERS,
        PRICE_STATUS_NO_PRICE_DATA,
    ],
)
async def test_price_charge_paused_by_max_soc_lock(hass, status: str) -> None:
    """ "Max. SOC" ist der einzige Ziel-SOC und beendet die Netzladung, sobald
    er erreicht ist."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 95, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await _enable_price_charge(coordinator)
    await coordinator.async_set_max_soc(90)
    coordinator.price_planner.plan = (
        _charging_plan()
        if status == PRICE_STATUS_CHARGING
        else PricePlan(status=status)
    )

    try:
        await coordinator._async_enforce_grid_charge({"soc": 95, "smartmeter_power": 0})

        assert coordinator.price_charge_active is False
        assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_MAX_SOC
    finally:
        await coordinator.async_stop_sun_charge()


async def test_price_status_tracks_device_confirmation_and_missing_soc(hass) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: a cached price slot cannot confirm a charge."""
    coordinator = _make_coordinator(hass)
    await _enable_price_charge(coordinator)
    coordinator.price_planner.plan = _charging_plan()
    coordinator._async_read_basic = AsyncMock(return_value={"soc": 50})
    coordinator._async_read_extended = AsyncMock(
        return_value={
            "ic_max_power_reference": 4600,
            "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        }
    )
    try:
        await coordinator.async_refresh()
        assert coordinator.data["price_charge_status"] == PRICE_STATUS_CHARGING
        coordinator.client.write_register.side_effect = ModbusException("no response")
        await coordinator.async_refresh()
        assert coordinator.last_update_success
        assert not coordinator.data["price_charge_active"]
        assert coordinator.data["price_charge_status"] == PRICE_STATUS_UNCONFIRMED
        coordinator.client.write_register.side_effect = None
        expire_sun_comm_backoff(coordinator)
        await coordinator.async_refresh()
        assert coordinator.data["price_charge_status"] == PRICE_STATUS_CHARGING
        coordinator._async_read_basic.return_value = {"soc": None}
        await coordinator.async_refresh()
        assert not coordinator.data["price_charge_active"]
        assert coordinator.data["price_charge_status"] == PRICE_STATUS_NO_SOC
        await coordinator.async_set_price_charge_strategy(PRICE_STRATEGY_OFF)
        assert coordinator.data["price_charge_status"] == PRICE_STATUS_OFF
    finally:
        await coordinator.async_shutdown()


@pytest.mark.parametrize(
    "source", ["charge-limit", "held-charge-limit", "manual-charge"]
)
async def test_failed_higher_priority_command_is_not_a_price_charge(
    hass, source: str
) -> None:
    coordinator = _make_coordinator(hass)
    await _enable_price_charge(coordinator)
    coordinator.price_planner.plan = _charging_plan()
    if source == "manual-charge":
        coordinator._grid_charge_power = -1000
    coordinator._async_read_basic = AsyncMock(
        return_value={"soc": 50 if source == "manual-charge" else 90}
    )
    coordinator._async_read_extended = AsyncMock(
        return_value={
            "ic_max_power_reference": 4600,
            "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        }
    )
    try:
        if source == "held-charge-limit":
            await coordinator.async_refresh()
            assert coordinator.max_soc_clamped
            coordinator._async_read_basic.return_value = {"soc": 79}
        coordinator.client.write_register.side_effect = ModbusException("no response")
        await coordinator.async_refresh()
        assert coordinator.last_update_success
        assert not coordinator.data["price_charge_active"]
        assert (
            coordinator.data["price_charge_status"] == PRICE_STATUS_CONTROL_UNCONFIRMED
        )
    finally:
        await coordinator.async_shutdown(reset_device=False)


@pytest.mark.parametrize("evaluate_while_off", [False, True])
async def test_reenabled_price_status_waits_for_the_current_control_decision(
    hass, evaluate_while_off: bool
) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: old orders and pauses cannot survive OFF → ON."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}
    await _enable_price_charge(coordinator)
    coordinator.price_planner.plan = _charging_plan()
    try:
        await coordinator._async_enforce_grid_charge(coordinator.data)
        assert coordinator.price_charge_status == PRICE_STATUS_CHARGING
        if evaluate_while_off:
            coordinator.data["soc"] = 95
            await coordinator.async_set_price_charge_enabled(False)
            coordinator.data["soc"] = 50
        async with coordinator._charge_control_lock:
            if not evaluate_while_off:
                await coordinator.async_set_price_charge_enabled(
                    False, defer_device_update=True
                )
            assert coordinator.data["price_charge_status"] == PRICE_STATUS_OFF
            await coordinator.async_set_price_charge_enabled(
                True, defer_device_update=True
            )
            assert coordinator.price_charge_status == PRICE_STATUS_UPDATING
            assert coordinator.data["price_charge_status"] == PRICE_STATUS_UPDATING
        await coordinator._month_control_task
        assert coordinator.data["price_charge_status"] == PRICE_STATUS_NO_PRICE_DATA
    finally:
        await coordinator.async_shutdown()


async def test_late_device_ack_cannot_republish_pause_after_reenabling(hass) -> None:
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}
    await _enable_price_charge(coordinator)
    coordinator.price_planner.plan = _charging_plan()
    ack = coordinator.client.write_register.return_value

    async def toggle_during_ack(**request: int) -> MagicMock:
        if request["address"] == REG_SUN_IC_POWER_SETPOINT_PCT:
            coordinator.client.write_register.side_effect = None
            await coordinator.async_set_price_charge_enabled(
                False, defer_device_update=True
            )
            await coordinator.async_set_price_charge_enabled(
                True, defer_device_update=True
            )
        return ack

    coordinator.client.write_register.side_effect = toggle_during_ack
    try:
        await coordinator._async_enforce_grid_charge({"soc": 95})
        assert coordinator.price_charge_status == PRICE_STATUS_UPDATING
        await coordinator._month_control_task
        assert coordinator.price_charge_status == PRICE_STATUS_NO_PRICE_DATA
    finally:
        await coordinator.async_shutdown()


async def test_price_charge_max_soc_hold_remains_bound_to_selected_slot(
    hass,
) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: Nach erreichtem Max-SOC bleibt der
    0-%-Sollwert trotz bestätigtem Netzbezug und SOC-Abfall bis zum Ende des
    ausgewählten Preis-Slots aktiv; danach folgt aktiv die Nullregelung."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 79,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    await _enable_price_charge(coordinator)
    coordinator.price_planner.plan = _charging_plan()
    grid_import_data = {
        "soc": 80,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50,
    }

    try:
        await coordinator._async_enforce_grid_charge(
            {"ic_max_power_reference": 4600, "soc": 79}
        )
        assert coordinator.price_charge_active is True

        for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES + 1):
            await coordinator._async_enforce_grid_charge(grid_import_data)

        assert coordinator.max_soc_clamped is True
        assert coordinator.price_charge_active is False
        assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_MAX_SOC
        assert coordinator._max_soc_hold_is_window_bound is True
        assert coordinator._max_soc_released_for_discharge is False
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=0,
            device_id=100,
        )

        client.write_register.reset_mock()
        await coordinator._async_enforce_grid_charge(
            {
                "soc": 79,
                "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50,
            }
        )

        assert coordinator.max_soc_clamped is True
        assert coordinator.price_charge_active is False
        assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_MAX_SOC
        client.write_register.assert_not_awaited()

        coordinator.price_planner.plan = _waiting_plan()
        await coordinator._async_enforce_grid_charge(grid_import_data)

        assert coordinator.max_soc_clamped is False
        assert coordinator.sun_charge_active is False
        assert coordinator._max_soc_hold_is_window_bound is False
        assert coordinator._max_soc_released_for_discharge is True
        client.write_register.assert_awaited_once_with(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        )

        client.write_register.reset_mock()
        await coordinator._async_enforce_grid_charge(grid_import_data)
        assert coordinator.max_soc_clamped is False
        client.write_register.assert_not_awaited()

        # REQ-TIMED-SOC-CHARGE: Die Freigabe nach dem Preis-Slot darf
        # späteres PV-Laden oberhalb des Zielwerts nicht unbegrenzt zulassen.
        await coordinator._async_enforce_grid_charge({"soc": 81})
        assert coordinator.max_soc_clamped is True
        assert coordinator._max_soc_released_for_discharge is False
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=0,
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_price_charge_paused_by_pv_surplus(hass) -> None:
    """PV-Überschuss am Smart Meter bricht die Netzladung ab - günstiger als
    Netzstrom ist die eigene Sonne immer."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}
    await _enable_price_charge(coordinator)
    coordinator.price_planner.plan = _charging_plan()

    # Vorzeichenkonvention: negativ = Einspeisung/PV-Überschuss.
    data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 500),
    }
    # Zyklen-Hysterese: erst nach mehreren bestätigten Zyklen wirksam.
    for _ in range(5):
        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge(data)

    assert coordinator.price_charge_active is False
    assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_PV_SURPLUS


async def test_price_charge_pauses_in_neutral_band(hass) -> None:
    """Preis liegt über der Preisgrenze, aber unterhalb des Neutralpreises:
    manueller Sollwertmodus mit Sollwert 0 statt Nullregelung - Laden UND
    Entladen bleiben gestoppt (siehe anforderung.yaml,
    REQ-DYNAMIC-PRICE-CHARGE, Abschnitt Neutralpreis-Pausezone)."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await _enable_price_charge(coordinator)
    await coordinator.async_set_price_charge_max_price(0.20)
    await coordinator.async_set_price_charge_neutral_price(0.40)
    coordinator.price_planner.plan = PricePlan(
        status=PRICE_STATUS_WAITING, charge_now=False, current_price=0.30
    )

    try:
        await coordinator._async_enforce_grid_charge({"soc": 50, "smartmeter_power": 0})
        await asyncio.sleep(0.1)

        assert coordinator.price_charge_active is False
        assert coordinator.sun_charge_active is True
        assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_NEUTRAL_BAND
        client.write_register.assert_any_await(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SETPOINT,
            device_id=100,
        )
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=0,
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


@pytest.mark.parametrize("strategy", [PRICE_STRATEGY_RELATIVE, PRICE_STRATEGY_SMART])
async def test_unselected_cheap_slot_pauses_then_releases_at_neutral_price(
    hass, strategy: str
) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: Nicht gewählte billige Slots entladen nicht."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": 0,
    }
    await _enable_price_charge(coordinator)
    await coordinator.async_set_price_charge_strategy(strategy)
    await coordinator.async_set_price_charge_max_price(0.40)
    await coordinator.async_set_price_charge_neutral_price(0.30)
    coordinator.price_planner.plan = PricePlan(
        status=PRICE_STATUS_WAITING, charge_now=False, current_price=0.10
    )
    try:
        await coordinator._async_enforce_grid_charge(coordinator.data)
        assert coordinator.sun_charge_active
        assert not coordinator.price_charge_active
        assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_NEUTRAL_BAND
        client.write_register.assert_any_await(
            address=REG_SUN_IC_POWER_SETPOINT_PCT, value=0, device_id=100
        )

        coordinator.price_planner.plan = PricePlan(
            status=PRICE_STATUS_WAITING, charge_now=False, current_price=0.30
        )
        await coordinator._async_enforce_grid_charge(coordinator.data)
        assert not coordinator.sun_charge_active
        assert coordinator.price_charge_status == PRICE_STATUS_WAITING
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        )
    finally:
        await coordinator.async_shutdown(reset_device=False)


async def test_price_charge_returns_to_nullregelung_above_neutral_price(hass) -> None:
    """Ab dem Neutralpreis lohnt sich die Entladung wieder - der Speicher
    geht zurück in die geräteeigene SmartMeter-Nullregelung, das Smart
    Meter regelt die Entladung."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}
    await _enable_price_charge(coordinator)
    await coordinator.async_set_price_charge_max_price(0.20)
    await coordinator.async_set_price_charge_neutral_price(0.40)
    coordinator.price_planner.plan = PricePlan(
        status=PRICE_STATUS_WAITING, charge_now=False, current_price=0.45
    )

    await coordinator._async_enforce_grid_charge({"soc": 50, "smartmeter_power": 0})

    assert coordinator.sun_charge_active is False
    assert coordinator.price_charge_status == PRICE_STATUS_WAITING


async def test_price_charge_neutral_band_yields_to_pv_surplus(hass) -> None:
    """PV-Überschuss hat auch gegenüber der Neutralpreis-Pausezone Vorrang -
    sonst würde der manuelle Sollwertmodus freie PV-Energie am Nachladen in
    den Speicher hindern."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}
    await _enable_price_charge(coordinator)
    await coordinator.async_set_price_charge_max_price(0.20)
    await coordinator.async_set_price_charge_neutral_price(0.40)
    coordinator.price_planner.plan = PricePlan(
        status=PRICE_STATUS_WAITING, charge_now=False, current_price=0.30
    )

    # Vorzeichenkonvention: negativ = Einspeisung/PV-Überschuss.
    data = {
        "soc": 50,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 500),
    }
    for _ in range(5):
        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge(data)

    assert coordinator.sun_charge_active is False
    assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_PV_SURPLUS


async def test_price_charge_neutral_band_inactive_without_neutral_price_configured(
    hass,
) -> None:
    """Fehlt der Neutralpreis (noch nicht restauriert), bleibt das Verhalten
    unverändert wie vor Einführung des Features - keine stille Annahme
    irgendeines Vorgabewerts."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}
    await _enable_price_charge(coordinator)
    await coordinator.async_set_price_charge_max_price(0.20)
    assert coordinator.price_charge_neutral_price is None
    coordinator.price_planner.plan = PricePlan(
        status=PRICE_STATUS_WAITING, charge_now=False, current_price=0.30
    )

    await coordinator._async_enforce_grid_charge({"soc": 50, "smartmeter_power": 0})

    assert coordinator.sun_charge_active is False
    assert coordinator.price_charge_status == PRICE_STATUS_WAITING


async def test_grid_serving_takes_priority_over_price_charge_neutral_band(hass) -> None:
    """Netzdienliches Laden hat Vorrang vor preisoptimiertem Laden -
    einschließlich dessen Neutralpreis-Pausezone (siehe anforderung.yaml,
    REQ-DYNAMIC-PRICE-CHARGE sowie REQ-GRID-SERVING-CHARGE). Vorher blockierte
    die Pausezone netzdienliches Laden; das führte dazu, dass sich beide
    Automatiken gegenseitig ein- und ausschalten konnten, sobald ihre
    Bedingungen gleichzeitig erfüllt waren - jetzt weicht die Pausezone
    stattdessen dem aktiven Zeitfenster des netzdienlichen Ladens, und
    _async_step_grid_serving darf normal anlaufen."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        # smartmeter_power bewusst unterhalb des Schwellwerts (kein
        # bestätigter PV-Überschuss, der auch netzdienliches Laden selbst
        # ausbremsen würde) - storage_power_active löst netzdienliches Laden
        # in Schritt a aus (siehe _async_step_grid_serving).
        "smartmeter_power": 0,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await _enable_price_charge(coordinator)
    await coordinator.async_set_price_charge_max_price(0.20)
    await coordinator.async_set_price_charge_neutral_price(0.40)
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    coordinator.price_planner.plan = PricePlan(
        status=PRICE_STATUS_WAITING, charge_now=False, current_price=0.30
    )

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            await asyncio.sleep(0.1)
            # Zweiter Zyklus bestätigt die Zyklen-Hysterese von Schritt a
            # (PV_SURPLUS_HYSTERESIS_CYCLES) - der erste allein reicht noch
            # nicht, netzdienliches Laden aktiv zu übernehmen.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

        assert coordinator.grid_serving_active is True
        assert coordinator.sun_charge_active is True
        assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_GRID_SERVING
    finally:
        await coordinator.async_stop_sun_charge()


async def test_grid_serving_takes_priority_over_price_charge_active_charging(
    hass,
) -> None:
    """Netzdienliches Laden hat auch dann Vorrang, wenn preisoptimiertes
    Laden gerade aktiv aus dem Netz laden würde (price_plan.charge_now
    True) - nicht nur gegenüber der Neutralpreis-Pausezone. Ohne diesen
    Vorrang würde sich price_should_charge bei jedem Neuberechnungszyklus
    des Ladeplans (alle 60 s) mit dem netzdienlichen Laden abwechseln,
    sobald beide Bedingungen gleichzeitig erfüllt sind - z. B. an einem
    Sommermittag mit PV-Überschuss und gleichzeitig günstigem Netzpreis."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": 0,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await _enable_price_charge(coordinator)
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    coordinator.price_planner.plan = PricePlan(
        status=PRICE_STATUS_WAITING, charge_now=True, current_price=0.10
    )

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            await asyncio.sleep(0.1)
            # Zweiter Zyklus bestätigt die Zyklen-Hysterese von Schritt a
            # (PV_SURPLUS_HYSTERESIS_CYCLES) - der erste allein reicht noch
            # nicht, netzdienliches Laden aktiv zu übernehmen.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

        assert coordinator.grid_serving_active is True
        assert coordinator.price_charge_active is False
        assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_GRID_SERVING
    finally:
        await coordinator.async_stop_sun_charge()


@pytest.mark.parametrize(
    ("threshold", "state", "unit", "expected_allowed"),
    [
        (0.0, "unknown", "kWh", True),
        (8.0, "7.9", "kWh", False),
        (8.0, "8.0", "kWh", True),
        (8.0, "8100", "Wh", True),
        (8.0, "0.0081", "MWh", True),
        (8.0, "8500", "W", False),
        (8.0, "1e308", "MWh", False),
        (8.0, "unknown", "kWh", False),
        (8.0, "unavailable", "kWh", False),
        (8.0, "kein Wert", "kWh", False),
        (8.0, None, "kWh", False),
    ],
)
async def test_grid_serving_forecast_controls_effective_window(
    hass, threshold: float, state: str | None, unit: str, expected_allowed: bool
) -> None:
    """0 deaktiviert die Prognoseprüfung; sonst gilt >= Schwellwert.

    Bei einem konfigurierten Sensor schalten nicht verfügbare oder ungültige
    Werte die Ladepause fail-open ab, damit der Speicher früh über seine
    Nullregelung laden darf.
    """
    if state is not None:
        hass.states.async_set(
            "sensor.pv_prognose_heute", state, {"unit_of_measurement": unit}
        )
    coordinator = _make_coordinator(hass)
    coordinator.options = {
        CONF_GRID_SERVING_PV_FORECAST_SENSOR: "sensor.pv_prognose_heute"
    }
    coordinator.data = {"soc": 50, "smartmeter_power": 0}
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_grid_serving_start(dt_time(10))
    await coordinator.async_set_grid_serving_end(dt_time(14))
    await coordinator.async_set_grid_serving_forecast_threshold_kwh(threshold)

    with _patched_now(12):
        coordinator._high_sample_revision += 1
        await coordinator.async_set_grid_serving_enabled(True)

    assert coordinator.grid_serving_forecast_allowed is expected_allowed
    assert coordinator.grid_serving_window_active is expected_allowed


async def test_legacy_forecast_needs_explicit_today_source_for_grid_serving(
    hass,
) -> None:
    """REQ-GRID-SERVING-CHARGE: Ein Altsensor bleibt ausschließlich bei Smart."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    hass.states.async_set("sensor.pv_morgen", "20", {"unit_of_measurement": "kWh"})
    coordinator.options = {CONF_PV_FORECAST_SENSOR: "sensor.pv_morgen"}
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_grid_serving_start(dt_time(10))
    await coordinator.async_set_grid_serving_end(dt_time(14))
    await coordinator.async_set_grid_serving_forecast_threshold_kwh(8)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

        assert coordinator.price_planner.forecast_kwh() == 20
        assert coordinator.price_planner.grid_serving_forecast_kwh() is None
        assert coordinator.grid_serving_forecast_allowed is False
        assert coordinator.grid_serving_window_active is False
        assert coordinator.grid_serving_active is False
        assert coordinator.data["grid_serving_pause_status"] == (
            "PV-Prognose für heute auswählen"
        )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_forecast_sources_keep_today_and_tomorrow_separate(hass) -> None:
    """REQ-GRID-SERVING-CHARGE/REQ-DYNAMIC-PRICE-CHARGE: Zwei Zeithorizonte."""
    hass.states.async_set("sensor.pv_heute", "8000", {"unit_of_measurement": "Wh"})
    hass.states.async_set("sensor.pv_morgen", "20", {"unit_of_measurement": "kWh"})
    coordinator = _make_coordinator(hass)
    coordinator.options = {
        CONF_PV_FORECAST_SENSOR: "sensor.pv_morgen",
        CONF_GRID_SERVING_PV_FORECAST_SENSOR: "sensor.pv_heute",
    }
    assert coordinator.price_planner._context().pv_forecast_kwh == 20
    assert coordinator.price_planner.grid_serving_forecast_kwh() == 8

    hass.states.async_set("sensor.pv_morgen", "unavailable")
    assert coordinator.price_planner._context().pv_forecast_kwh is None
    assert coordinator.price_planner.grid_serving_forecast_kwh() == 8

    hass.states.async_set("sensor.pv_heute", "unknown")
    assert coordinator.price_planner.grid_serving_forecast_kwh() is None


async def test_equal_forecast_keeps_grid_serving_pause_active(hass) -> None:
    """Gleichheit erfüllt die Mindestprognose und wird als aktiv veröffentlicht."""
    hass.states.async_set(
        "sensor.pv_prognose_heute", "8", {"unit_of_measurement": "kWh"}
    )
    coordinator = _make_coordinator(hass)
    coordinator.options = {
        CONF_GRID_SERVING_PV_FORECAST_SENSOR: "sensor.pv_prognose_heute"
    }
    coordinator.data = {"soc": 50, "smartmeter_power": 0}
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_grid_serving_start(dt_time(10))
    await coordinator.async_set_grid_serving_end(dt_time(14))
    await coordinator.async_set_grid_serving_forecast_threshold_kwh(8)

    with _patched_now(12):
        coordinator._high_sample_revision += 1
        await coordinator.async_set_grid_serving_enabled(True)

    assert coordinator.grid_serving_forecast_allowed is True
    assert coordinator.grid_serving_window_active is True
    assert coordinator.data["grid_serving_pause_status"] == (
        "Ladepause ist zwischen 10:00 Uhr und 14:00 Uhr im Januar aktiv. Die "
        "PV-Prognose von 8 kWh ist gleich dem Mindestwert von 8 kWh."
    )


async def test_low_forecast_stops_running_grid_serving_pause_immediately(hass) -> None:
    """Ein Sensorwechsel unter die Schwelle beendet einen aktiven 0-%-
    Sollwert über den sicheren Rückweg in die SmartMeter-Nullregelung."""
    hass.states.async_set(
        "sensor.pv_prognose_heute", "10", {"unit_of_measurement": "kWh"}
    )
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.options = {
        CONF_GRID_SERVING_PV_FORECAST_SENSOR: "sensor.pv_prognose_heute"
    }
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_grid_serving_start(dt_time(10))
    await coordinator.async_set_grid_serving_end(dt_time(14))
    await coordinator.async_set_grid_serving_forecast_threshold_kwh(8)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator.grid_serving_active is True
            assert coordinator.data["grid_serving_forecast_kwh"] == pytest.approx(10)
            assert coordinator.data["grid_serving_pause_status"] == (
                "Ladepause ist zwischen 10:00 Uhr und 14:00 Uhr im Januar aktiv. "
                "Die PV-Prognose von 10 kWh ist größer als der Mindestwert von "
                "8 kWh."
            )

            task = coordinator._sun_charge_task
            assert task is not None
            task.cancel()
            with pytest.raises(asyncio.CancelledError):
                await task
            assert coordinator.sun_charge_active is False
            client.write_register.reset_mock()

            coordinator.price_planner.async_setup()
            hass.states.async_set(
                "sensor.pv_prognose_heute",
                "4",
                {"unit_of_measurement": "kWh"},
            )
            await hass.async_block_till_done()
            await asyncio.sleep(0.1)

        assert coordinator.grid_serving_forecast_allowed is False
        assert coordinator.grid_serving_window_active is False
        assert coordinator.grid_serving_active is False
        assert coordinator.data["grid_serving_forecast_kwh"] == pytest.approx(4)
        assert coordinator.data["grid_serving_pause_status"] == (
            "Ladepause inaktiv, da die PV-Prognose von 4 kWh kleiner als der "
            "Mindestwert von 8 kWh ist."
        )
        assert coordinator.sun_charge_active is False
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_CONTROL_MODE,
            value=0,
            device_id=100,
        )
    finally:
        await coordinator.async_shutdown()


async def test_raised_forecast_threshold_stops_running_pause_immediately(hass) -> None:
    """Auch eine Änderung der Number-Entity wird ohne Poll-Verzögerung auf
    eine laufende Zustandsmaschine angewendet."""
    hass.states.async_set(
        "sensor.pv_prognose_heute", "10", {"unit_of_measurement": "kWh"}
    )
    coordinator = _make_coordinator(hass)
    coordinator.options = {
        CONF_GRID_SERVING_PV_FORECAST_SENSOR: "sensor.pv_prognose_heute"
    }
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_grid_serving_start(dt_time(10))
    await coordinator.async_set_grid_serving_end(dt_time(14))
    await coordinator.async_set_grid_serving_forecast_threshold_kwh(8)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator.grid_serving_active is True

            await coordinator.async_set_grid_serving_forecast_threshold_kwh(12)
            await asyncio.sleep(0.1)

        assert coordinator.grid_serving_forecast_allowed is False
        assert coordinator.grid_serving_active is False
        assert coordinator.sun_charge_active is False
    finally:
        await coordinator.async_stop_sun_charge()


async def test_low_forecast_does_not_block_active_price_charge(hass) -> None:
    """Die statische Ladepause reserviert bei zu wenig Prognose nicht den
    gemeinsamen Schreibpfad vor dem preisoptimierten Laden."""
    hass.states.async_set(
        "sensor.pv_prognose_heute", "4", {"unit_of_measurement": "kWh"}
    )
    coordinator = _make_coordinator(hass)
    coordinator.options = {
        CONF_GRID_SERVING_PV_FORECAST_SENSOR: "sensor.pv_prognose_heute"
    }
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": 0,
    }
    await _enable_price_charge(coordinator)
    await coordinator.async_set_grid_serving_start(dt_time(10))
    await coordinator.async_set_grid_serving_end(dt_time(14))
    await coordinator.async_set_grid_serving_forecast_threshold_kwh(8)
    coordinator.price_planner.plan = _charging_plan()

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator.price_planner.plan = _charging_plan()
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

        assert coordinator.grid_serving_window_active is False
        assert coordinator.grid_serving_active is False
        assert coordinator.price_charge_active is True
        assert coordinator.price_charge_status == PRICE_STATUS_CHARGING
    finally:
        await coordinator.async_stop_sun_charge()


async def test_timed_charge_takes_priority_over_price_charge(hass) -> None:
    """Beide zugleich (nur über force herstellbar): die Netzladung gewinnt,
    der Status des preisoptimierten Ladens benennt den Grund."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_price_charge_strategy(PRICE_STRATEGY_RELATIVE)
    coordinator._price_charge_enabled = True
    coordinator._timed_charge_enabled = True
    coordinator.price_planner.plan = _charging_plan()

    try:
        with patch(
            "custom_components.sax_power.coordinator.dt_util.now",
            return_value=_local(2),
        ):
            await coordinator._async_enforce_grid_charge(
                {"ic_max_power_reference": 4600, "soc": 50}
            )

        assert coordinator._timed_charge_active is True
        assert coordinator.price_charge_active is False
        assert coordinator.price_charge_status == PRICE_STATUS_PAUSED_TIMED_CHARGE
    finally:
        await coordinator.async_stop_sun_charge()


async def test_price_charge_publishes_state_into_coordinator_data(hass) -> None:
    """Die Sensoren lesen den Zustand wie jeden anderen Messwert aus
    coordinator.data."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}
    await _enable_price_charge(coordinator)
    coordinator.price_planner.plan = _waiting_plan()

    data = {"soc": 50}
    with patch.object(dt_util, "now", return_value=_local(12)):
        await coordinator._async_enforce_grid_charge(data)
        coordinator._publish_charge_state(data)

    assert data["price_charge_active"] is False
    assert data["price_charge_status"] == PRICE_STATUS_WAITING
    assert data["price_charge_next_start"] == _local(20)
    assert data["price_charge_current_price"] == pytest.approx(0.32)


# -- Konflikt Netzladung <-> preisoptimiertes Laden -------------------------
async def test_enabling_price_charge_while_timed_charge_active_asks_first(
    hass,
) -> None:
    """Statt eines der beiden Features stillschweigend zu übersteuern, legt
    der Coordinator einen Bestätigungsdialog an und lehnt die Änderung
    vorerst ab."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    await coordinator.async_set_timed_charge_enabled(True)

    applied = await coordinator.async_set_price_charge_enabled(True)

    assert applied is False
    assert coordinator.price_charge_enabled is False
    assert coordinator.timed_charge_enabled is True
    issue = ir.async_get(hass).async_get_issue(
        DOMAIN, f"{ISSUE_PRICE_CHARGE_CONFLICT}_test_entry_id"
    )
    assert issue is not None
    assert issue.is_fixable is True
    assert issue.data == {
        "entry_id": "test_entry_id",
        "issue_key": ISSUE_PRICE_CHARGE_CONFLICT,
    }
    notifications = hass.data.get(persistent_notification.DOMAIN, {})
    assert f"{DOMAIN}_test_entry_id_charge_conflict" in notifications


async def test_enabling_timed_charge_while_price_charge_active_asks_first(
    hass,
) -> None:
    """Gleiches Verhalten in der Gegenrichtung."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    await coordinator.async_set_price_charge_enabled(True)

    applied = await coordinator.async_set_timed_charge_enabled(True)

    assert applied is False
    assert coordinator.timed_charge_enabled is False
    assert coordinator.price_charge_enabled is True
    assert (
        ir.async_get(hass).async_get_issue(
            DOMAIN, f"{ISSUE_TIMED_CHARGE_CONFLICT}_test_entry_id"
        )
        is not None
    )


async def test_force_swaps_the_two_grid_charging_features(hass) -> None:
    """force=True (Bestätigungsdialog, Service, Restore) schaltet das jeweils
    andere Feature ab, statt erneut nachzufragen."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    await coordinator.async_set_timed_charge_enabled(True)

    applied = await coordinator.async_set_price_charge_enabled(True, force=True)

    assert applied is True
    assert coordinator.price_charge_enabled is True
    assert coordinator.timed_charge_enabled is False
    assert (
        ir.async_get(hass).async_get_issue(
            DOMAIN, f"{ISSUE_PRICE_CHARGE_CONFLICT}_test_entry_id"
        )
        is None
    )


async def test_turning_the_other_feature_off_clears_the_conflict_dialog(hass) -> None:
    """Löst der Anwender den Konflikt selbst auf, verschwindet die Rückfrage
    mitsamt Benachrichtigung."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    await coordinator.async_set_timed_charge_enabled(True)
    await coordinator.async_set_price_charge_enabled(True)

    await coordinator.async_set_timed_charge_enabled(False)

    assert (
        ir.async_get(hass).async_get_issue(
            DOMAIN, f"{ISSUE_PRICE_CHARGE_CONFLICT}_test_entry_id"
        )
        is None
    )
    notifications = hass.data.get(persistent_notification.DOMAIN, {})
    assert f"{DOMAIN}_test_entry_id_charge_conflict" not in notifications


async def test_invalid_strategy_is_rejected(hass) -> None:
    from homeassistant.exceptions import HomeAssistantError

    coordinator = _make_coordinator(hass)

    with pytest.raises(HomeAssistantError):
        await coordinator.async_set_price_charge_strategy("gibt_es_nicht")


# -- Bestätigungsdialog (repairs.py) ----------------------------------------
def _register_coordinator(hass, coordinator: SaxPowerCoordinator) -> None:
    """Macht den Coordinator für den Repairs-Flow auffindbar (im echten
    Betrieb erledigt das async_setup_entry)."""
    hass.data.setdefault(DOMAIN, {})[coordinator.entry_id] = {
        DATA_COORDINATOR: coordinator
    }


async def test_repair_flow_confirm_swaps_the_active_feature(hass) -> None:
    """Bestätigen im Dialog schaltet die Netzladung ab und aktiviert das
    preisoptimierte Laden."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    _register_coordinator(hass, coordinator)
    await coordinator.async_set_timed_charge_enabled(True)
    await coordinator.async_set_price_charge_enabled(True)

    flow = await async_create_fix_flow(
        hass,
        f"{ISSUE_PRICE_CHARGE_CONFLICT}_test_entry_id",
        {"entry_id": "test_entry_id", "issue_key": ISSUE_PRICE_CHARGE_CONFLICT},
    )
    flow.hass = hass
    menu = await flow.async_step_init()
    assert menu["type"] == FlowResultType.MENU
    assert menu["menu_options"] == ["confirm", "cancel"]

    result = await flow.async_step_confirm()

    assert result["type"] == FlowResultType.CREATE_ENTRY
    assert coordinator.price_charge_enabled is True
    assert coordinator.timed_charge_enabled is False


async def test_repair_flow_cancel_leaves_everything_unchanged(hass) -> None:
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    _register_coordinator(hass, coordinator)
    await coordinator.async_set_timed_charge_enabled(True)
    await coordinator.async_set_price_charge_enabled(True)

    flow = await async_create_fix_flow(
        hass,
        f"{ISSUE_PRICE_CHARGE_CONFLICT}_test_entry_id",
        {"entry_id": "test_entry_id", "issue_key": ISSUE_PRICE_CHARGE_CONFLICT},
    )
    flow.hass = hass
    result = await flow.async_step_cancel()

    assert result["type"] == FlowResultType.CREATE_ENTRY
    assert coordinator.price_charge_enabled is False
    assert coordinator.timed_charge_enabled is True
    notifications = hass.data.get(persistent_notification.DOMAIN, {})
    assert f"{DOMAIN}_test_entry_id_charge_conflict" not in notifications


# -- Strategie-Select --------------------------------------------------------
def _prepare_entity(entity, hass, entity_id: str, last_state: State | None) -> None:
    entity.hass = hass
    entity.entity_id = entity_id
    entity.async_write_ha_state = MagicMock()
    entity.async_get_last_state = AsyncMock(return_value=last_state)


async def test_strategy_select_uses_default_on_fresh_install(hass) -> None:
    """Ohne gespeicherten Zustand (allererster Start) gilt
    DEFAULT_PRICE_STRATEGY - bewusst kein Options-Flow-Feld dafür mehr (siehe
    config_flow.SaxPowerOptionsFlow): ein dort hinterlegter Wert hätte nur
    bis zum ersten gespeicherten Zustand gewirkt und dem Anwender fälschlich
    suggeriert, er ließe sich dort jederzeit ändern."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    entity = SaxPowerPriceStrategySelect(coordinator, "test_entry_id")
    _prepare_entity(entity, hass, "select.test_strategy", None)

    await entity.async_added_to_hass()
    # async_added_to_hass abonniert die Entity beim Coordinator und startet
    # damit dessen Poll-Timer - ohne Shutdown bliebe er nach dem Test hängen
    # (siehe die coordinator-Fixture in tests/test_number.py).
    await coordinator.async_shutdown()

    assert coordinator.price_charge_strategy == DEFAULT_PRICE_STRATEGY
    assert entity.current_option == DEFAULT_PRICE_STRATEGY


async def test_strategy_select_restores_previous_state(hass) -> None:
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    entity = SaxPowerPriceStrategySelect(coordinator, "test_entry_id")
    _prepare_entity(
        entity,
        hass,
        "select.test_strategy",
        State("select.test_strategy", PRICE_STRATEGY_ABSOLUTE),
    )

    await entity.async_added_to_hass()
    # async_added_to_hass abonniert die Entity beim Coordinator und startet
    # damit dessen Poll-Timer - ohne Shutdown bliebe er nach dem Test hängen
    # (siehe die coordinator-Fixture in tests/test_number.py).
    await coordinator.async_shutdown()

    assert coordinator.price_charge_strategy == PRICE_STRATEGY_ABSOLUTE


async def test_strategy_select_ignores_unknown_restored_state(hass) -> None:
    """Ein "unknown"/"unavailable"-Zustand (z. B. nach einem Absturz) darf
    nicht als Strategie durchgereicht werden."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    entity = SaxPowerPriceStrategySelect(coordinator, "test_entry_id")
    _prepare_entity(
        entity,
        hass,
        "select.test_strategy",
        State("select.test_strategy", "unknown"),
    )

    await entity.async_added_to_hass()
    # async_added_to_hass abonniert die Entity beim Coordinator und startet
    # damit dessen Poll-Timer - ohne Shutdown bliebe er nach dem Test hängen
    # (siehe die coordinator-Fixture in tests/test_number.py).
    await coordinator.async_shutdown()

    assert coordinator.price_charge_strategy == PRICE_STRATEGY_OFF


# -- Hauptschalter -----------------------------------------------------------
async def test_price_charge_switch_restore_does_not_ask_for_confirmation(
    hass,
) -> None:
    """Beim Wiederherstellen darf kein Bestätigungsdialog aufpoppen - der
    Anwender hat gerade nichts angeklickt."""
    coordinator = _make_coordinator(hass)
    coordinator.data = {"soc": 50}
    entity = SaxPowerPriceChargeSwitch(coordinator, "test_entry_id")
    _prepare_entity(
        entity,
        hass,
        "switch.test_price_charge",
        State("switch.test_price_charge", "on"),
    )

    await entity.async_added_to_hass()
    # async_added_to_hass abonniert die Entity beim Coordinator und startet
    # damit dessen Poll-Timer - ohne Shutdown bliebe er nach dem Test hängen
    # (siehe die coordinator-Fixture in tests/test_number.py).
    await coordinator.async_shutdown()

    assert coordinator.price_charge_enabled is True
    assert (
        ir.async_get(hass).async_get_issue(
            DOMAIN, f"{ISSUE_PRICE_CHARGE_CONFLICT}_test_entry_id"
        )
        is None
    )
