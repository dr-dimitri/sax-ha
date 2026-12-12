"""Tests for the SAX Power coordinator."""

from __future__ import annotations

import asyncio
import math
import random
from collections.abc import Iterator
from contextlib import contextmanager
from datetime import UTC, date, datetime, timedelta
from datetime import time as dt_time
from unittest.mock import AsyncMock, MagicMock, call, patch

import pytest
from homeassistant.components import persistent_notification
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers.update_coordinator import UpdateFailed
from homeassistant.util import dt as dt_util
from pymodbus.exceptions import ModbusException

from custom_components.sax_power.application.calibration import CalibrationState
from custom_components.sax_power.const import (
    ALL_MONTHS,
    BATTERY_CYCLES_POLL_INTERVAL,
    CELL_CALIBRATION_INTERVAL,
    CONF_ECONOMICS_FEED_IN_PRICE,
    CONF_ECONOMICS_FIXED_IMPORT_PRICE,
    CONF_ECONOMICS_INVESTMENT_COST,
    CONF_ECONOMICS_PRIOR_RESULT,
    CONF_ECONOMICS_TARIFF_TYPE,
    CONF_ECONOMICS_TOU_BASE_PRICE,
    CONF_ECONOMICS_WINDOW_END,
    CONF_ECONOMICS_WINDOW_PRICE,
    CONF_ECONOMICS_WINDOW_START,
    CONF_GRID_SERVING_PV_FORECAST_SENSOR,
    CONF_PRICE_SENSOR,
    CONF_PRICE_UNIT,
    ECONOMICS_PRICE_UNAVAILABLE_GRACE_PERIOD,
    GRID_CHARGE_WRITE_INTERVAL,
    MAX_MANUAL_CHARGE_POWER,
    MAX_SETPOINT_POWER,
    MAX_SOC,
    MIN_SETPOINT_POWER,
    PRICE_STRATEGY_ABSOLUTE,
    PRICE_UNIT_AUTO,
    PV_SURPLUS_HYSTERESIS_CYCLES,
    READ_BLOCK_COUNT,
    READ_BLOCK_EXT_COUNT,
    READ_BLOCK_EXT_HIGH_INTERVAL,
    READ_BLOCK_EXT_LOW1_START,
    READ_BLOCK_EXT_LOW2_COUNT,
    READ_BLOCK_EXT_LOW2_START,
    READ_BLOCK_EXT_LOW_INTERVAL,
    READ_BLOCK_EXT_START,
    READ_BLOCK_START,
    REG_SOC,
    REG_SUN_BATTERY_CAPACITY,
    REG_SUN_BATTERY_CAPACITY_SF,
    REG_SUN_BATTERY_CELL_VOLTAGE_AVG,
    REG_SUN_BATTERY_CELL_VOLTAGE_SF,
    REG_SUN_BATTERY_CHARGE_POWER_AVAILABLE,
    REG_SUN_BATTERY_POWER_SF,
    REG_SUN_BATTERY_SOC,
    REG_SUN_BATTERY_SOC_SF,
    REG_SUN_IC_CONTROL_MODE,
    REG_SUN_IC_POWER_SETPOINT_PCT,
    REG_SUN_IC_POWER_SETPOINT_SF,
    REG_SUN_STORAGE_POWER_ACTIVE,
    REG_SUN_STORAGE_POWER_ACTIVE_SF,
    REG_SUN_VERSION_MASTER,
    SMARTMETER_PV_SURPLUS_THRESHOLD_WATT,
    SUN_IC_CONTROL_MODE_SETPOINT,
    SUN_IC_CONTROL_MODE_SMARTMETER,
    SUN_IC_MIN_WRITE_INTERVAL,
    economics_tou_window_key,
)
from custom_components.sax_power.coordinator import (
    OBSERVED_TIME_SAVE_GRANULARITY_SECONDS,
    SaxPowerCoordinator,
    _clamp_int,
    _grid_serving_pause_status,
    to_signed16,
    to_unsigned16,
    windows_overlap,
)
from custom_components.sax_power.domain.economics_accounting import EconomicsDelta
from custom_components.sax_power.domain.economics_status import EconomicsStatus
from custom_components.sax_power.domain.registers import (
    apply_typed_sunssf,
    decode_bool16,
    decode_int16,
    decode_uint16,
)
from custom_components.sax_power.domain.sunspec import (
    HIGH_BLOCK_FIELDS,
    BatteryScaleFactors,
    ScaledField,
)
from custom_components.sax_power.domain.tariff import (
    QuoteResult,
    QuoteUnavailable,
    TariffType,
)
from custom_components.sax_power.price_optimizer import PricePlan, PriceSlot

from .energy_samples import accumulate_economics_interval, accumulate_energy_samples
from .sun_comm import expire_sun_comm_backoff


@pytest.mark.parametrize(
    (
        "enabled",
        "months",
        "hour",
        "sensor_configured",
        "forecast_kwh",
        "threshold_kwh",
        "expected",
    ),
    [
        (False, {7}, 10, False, None, 10, "Inaktiv"),
        (True, {7}, 10, False, None, 10, "Inaktiv im Monat August"),
        (True, {8}, 10, False, None, 10, "Außerhalb des Zeitfensters"),
        (
            True,
            {8},
            12,
            False,
            None,
            10,
            "PV-Prognose für heute auswählen",
        ),
        (True, {8}, 12, True, None, 10, "PV-Prognose nicht verfügbar"),
        (
            True,
            {8},
            12,
            True,
            8,
            10,
            "Ladepause inaktiv, da die PV-Prognose von 8 kWh kleiner als der "
            "Mindestwert von 10 kWh ist.",
        ),
        (
            True,
            {8},
            12,
            True,
            12,
            10,
            "Ladepause ist zwischen 11:00 Uhr und 14:00 Uhr im August aktiv. Die "
            "PV-Prognose von 12 kWh ist größer als der Mindestwert von 10 kWh.",
        ),
        (
            True,
            {8},
            12,
            True,
            10,
            10,
            "Ladepause ist zwischen 11:00 Uhr und 14:00 Uhr im August aktiv. Die "
            "PV-Prognose von 10 kWh ist gleich dem Mindestwert von 10 kWh.",
        ),
        (
            True,
            {8},
            12,
            False,
            None,
            0,
            "Ladepause ist zwischen 11:00 Uhr und 14:00 Uhr im August aktiv.",
        ),
    ],
)
def test_grid_serving_pause_status_priority(
    enabled: bool,
    months: set[int],
    hour: int,
    sensor_configured: bool,
    forecast_kwh: float | None,
    threshold_kwh: float,
    expected: str,
) -> None:
    """REQ-GRID-SERVING-CHARGE: Statusfälle und Vergleich gelten priorisiert."""
    assert (
        _grid_serving_pause_status(
            now=datetime(2024, 8, 1, hour),
            enabled=enabled,
            start=dt_time(11),
            end=dt_time(14),
            months=months,
            forecast_sensor_configured=sensor_configured,
            forecast_kwh=forecast_kwh,
            threshold_kwh=threshold_kwh,
        )
        == expected
    )


@pytest.mark.parametrize(
    ("raw", "expected"),
    [(0, 0), (100, 100), (32767, 32767), (32768, -32768), (65535, -1)],
)
def test_to_signed16(raw: int, expected: int) -> None:
    assert to_signed16(raw) == expected


@pytest.mark.parametrize(
    ("value", "expected"),
    [(0, 0), (100, 100), (-1, 65535), (-32768, 32768)],
)
def test_to_unsigned16(value: int, expected: int) -> None:
    assert to_unsigned16(value) == expected


@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        (0, 0),
        (100, 100),
        (32767, 32767),
        (0x7FFF, 32767),
        (0xFFFF, -1),  # REQ-SUNSPEC-DATATYPES: signiertes 0xFFFF -> -1
        (0x8001, -32767),
        (0x8000, None),  # int16-Sentinel "not implemented"
    ],
)
def test_decode_int16(raw: int, expected: int | None) -> None:
    assert decode_int16(raw) == expected


@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        (0, 0),
        (100, 100),
        (0x8001, 32769),  # REQ-SUNSPEC-DATATYPES: unsigniertes 0x8001 bleibt 32769
        (0xFFFE, 0xFFFE),
        (0xFFFF, None),  # uint16/enum16/bitfield16-Sentinel "not implemented"
    ],
)
def test_decode_uint16(raw: int, expected: int | None) -> None:
    assert decode_uint16(raw) == expected


@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        (0, False),
        (1, True),
        (2, None),  # unbekannter Enum-/Bool-Rohwert -> nicht fälschlich True
        (0xFFFF, None),  # Sentinel -> nicht fälschlich True
    ],
)
def test_decode_bool16(raw: int, expected: bool | None) -> None:
    assert decode_bool16(raw) is expected


@pytest.mark.parametrize(
    ("raw_value", "raw_sf", "signed", "expected"),
    [
        (1200, 0, True, 1200),  # sf=0 -> unverändert
        (551, to_unsigned16(-1), True, 55.1),  # sf=-1 -> Kommastelle
        (5, 2, True, 500),  # sf=2 -> Zehnerpotenz
        (to_unsigned16(-300), to_unsigned16(-2), True, -3.0),  # negativ + neg. sf
        (60000, 0, False, 60000),  # uint16-Wert oberhalb des int16-Bereichs
        (0x8000, 0, True, None),  # Wert selbst ist int16-Sentinel
        (0xFFFF, 0, False, None),  # Wert selbst ist uint16-Sentinel
        (1200, 0x8000, True, None),  # Sentinel-SF -> None statt 0/Exception
    ],
)
def test_apply_typed_sunssf(
    raw_value: int, raw_sf: int, signed: bool, expected: float | None
) -> None:
    assert apply_typed_sunssf(raw_value, raw_sf, signed=signed) == expected


@pytest.mark.parametrize(
    ("value", "min_value", "max_value", "expected"),
    [
        (50, 0, 100, 50),  # innerhalb des Bereichs -> unverändert
        (0, 0, 100, 0),  # genau auf der unteren Grenze -> unverändert
        (100, 0, 100, 100),  # genau auf der oberen Grenze -> unverändert
        (-20, 0, 100, 0),  # unterschreitet -> auf min_value geklemmt
        (500, 0, 100, 100),  # überschreitet -> auf max_value geklemmt
        (None, 0, 100, None),  # "keine Einstellung" bleibt unverändert
    ],
)
def test_clamp_int(
    value: int | None, min_value: int, max_value: int, expected: int | None
) -> None:
    assert _clamp_int(value, min_value, max_value) == expected


def _make_client() -> MagicMock:
    client = MagicMock()
    client.connected = True
    client.connect = AsyncMock(return_value=True)
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)
    return client


def _make_coordinator(hass, client: MagicMock) -> SaxPowerCoordinator:
    coordinator = SaxPowerCoordinator(
        hass,
        client,
        slave_id=64,
        slave_id_extended=100,
        scan_interval=10,
        entry_id="test_entry_id",
    )
    # Bewusst MAX_SOC statt des tatsächlichen Number-Entity-Vorgabewerts
    # (DEFAULT_TIMED_CHARGE_MIN_SOC, siehe number.py) - hält Netzladung in
    # den meisten Tests unabhängig vom jeweils verwendeten current_soc
    # "armed", ohne dass jeder Test, der zeitgesteuertes Laden auslösen
    # will, zusätzlich async_set_timed_charge_min_soc aufrufen muss. Tests,
    # die den echten Vorgabewert selbst prüfen wollen, setzen ihn explizit
    # (siehe tests/test_number.py).
    coordinator._timed_charge_min_soc = MAX_SOC
    return coordinator


async def test_async_write_register_raises_on_modbus_error(hass) -> None:
    from homeassistant.exceptions import HomeAssistantError

    client = _make_client()
    error_result = MagicMock()
    error_result.isError.return_value = True
    client.write_register = AsyncMock(return_value=error_result)

    coordinator = _make_coordinator(hass, client)

    with pytest.raises(HomeAssistantError):
        await coordinator.async_write_register(41, 1000)


def test_update_interval_matches_high_interval(hass) -> None:
    """Der Coordinator-Timer läuft mit dem kürzeren der beiden Intervalle
    (siehe __init__) - da das config_flow-Minimum für scan_interval (5s)
    immer über READ_BLOCK_EXT_HIGH_INTERVAL (2s) liegt, ist das faktisch
    immer Letzteres, siehe anforderung.yaml, REQ-HIGH-INTERVAL-REGISTERS."""
    coordinator = _make_coordinator(hass, _make_client())  # scan_interval=10
    assert coordinator.update_interval == timedelta(
        seconds=READ_BLOCK_EXT_HIGH_INTERVAL
    )


async def test_due_cell_calibration_lifts_max_soc_without_forcing_grid_charge(
    hass,
) -> None:
    """REQ-PERIODIC-FULL-CALIBRATION: Fälligkeit hebt nur die Software-
    Sperre auf; ohne konfigurierte Ladeautomatik startet kein Netzladen."""
    coordinator = _make_coordinator(hass, _make_client())
    now = datetime(2026, 8, 24, 8, 0, tzinfo=UTC)
    coordinator._max_soc = 80
    coordinator._cell_calibration_state = CalibrationState(
        now - CELL_CALIBRATION_INTERVAL,
        was_full=False,
    )
    coordinator._calibration_store.async_save = AsyncMock()
    coordinator.async_start_sun_charge = AsyncMock()
    coordinator.async_stop_sun_charge = AsyncMock()

    changed = await coordinator._async_update_cell_calibration(80, now=now)
    await coordinator._async_enforce_grid_charge({"soc": 80, "smartmeter_power": 0})

    assert changed is True
    assert coordinator.cell_calibration_active is True
    assert coordinator.max_soc == 80
    assert coordinator.effective_max_soc == 100
    assert coordinator.max_soc_clamped is False
    coordinator.async_start_sun_charge.assert_not_awaited()
    coordinator.async_stop_sun_charge.assert_awaited_once()
    coordinator._calibration_store.async_save.assert_not_awaited()


async def test_full_soc_completes_calibration_and_reapplies_user_target(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    now = datetime(2026, 8, 24, 8, 0, tzinfo=UTC)
    coordinator._max_soc = 80
    coordinator._cell_calibration_state = CalibrationState(
        now - timedelta(days=8),
        was_full=False,
    )
    coordinator._cell_calibration_active = True
    coordinator._max_soc_released_for_discharge = True
    coordinator._last_effective_max_soc = MAX_SOC
    coordinator._calibration_store.async_save = AsyncMock()
    coordinator.async_start_sun_charge = AsyncMock()

    changed = await coordinator._async_update_cell_calibration(100, now=now)
    await coordinator._async_enforce_grid_charge({"soc": 100, "smartmeter_power": 0})

    assert changed is True
    assert coordinator.cell_calibration_active is False
    assert coordinator.effective_max_soc == 80
    assert coordinator._max_soc_released_for_discharge is False
    assert coordinator.last_full_charge_at == now
    assert coordinator.next_cell_calibration_date == date(2026, 8, 27)
    assert coordinator.max_soc_clamped is True
    coordinator.async_start_sun_charge.assert_awaited_once_with(0)
    coordinator._calibration_store.async_save.assert_awaited_once_with(
        CalibrationState(now, was_full=True)
    )


async def test_max_soc_changes_keep_latest_user_value_during_calibration(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    now = datetime(2026, 8, 24, 8, 0, tzinfo=UTC)
    coordinator.data = {"soc": 50, "smartmeter_power": 0}
    coordinator._max_soc = 80
    coordinator._cell_calibration_state = CalibrationState(
        now - timedelta(days=8),
        was_full=False,
    )
    coordinator._calibration_store.async_save = AsyncMock()
    coordinator.async_start_sun_charge = AsyncMock()
    coordinator.async_stop_sun_charge = AsyncMock()
    coordinator.price_planner.evaluate = MagicMock()
    await coordinator._async_update_cell_calibration(50, now=now)

    with patch(
        "custom_components.sax_power.coordinator.dt_util.utcnow", return_value=now
    ):
        await coordinator.async_set_max_soc(90)
        assert coordinator.max_soc == 90
        assert coordinator.cell_calibration_active is True
        assert coordinator.effective_max_soc == 100

        await coordinator.async_set_max_soc(100)
        assert coordinator.cell_calibration_active is False
        assert coordinator.effective_max_soc == 100

        await coordinator.async_set_max_soc(70)
        assert coordinator.max_soc == 70
        assert coordinator.cell_calibration_active is True
        assert coordinator.effective_max_soc == 100


async def test_calibration_state_load_restores_overdue_schedule(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    now = datetime(2026, 8, 24, 8, 0, tzinfo=UTC)
    stored = CalibrationState(now - timedelta(days=8), was_full=False)
    coordinator._calibration_store.async_load = AsyncMock(return_value=stored)
    coordinator._calibration_store.async_save = AsyncMock()

    await coordinator.async_load_calibration_state()
    coordinator._max_soc = 80
    await coordinator._async_update_cell_calibration(50, now=now)

    assert coordinator.last_full_charge_at == stored.last_full_charge_at
    assert coordinator.cell_calibration_active is True
    assert coordinator.effective_max_soc == 100
    coordinator._calibration_store.async_save.assert_not_awaited()


async def test_calibration_storage_failure_does_not_abort_update(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator._max_soc = 80
    coordinator._calibration_store.async_save = AsyncMock(
        side_effect=OSError("Datenträger voll")
    )

    changed = await coordinator._async_update_cell_calibration(
        50,
        now=datetime(2026, 8, 24, 8, 0, tzinfo=UTC),
    )

    assert changed is False
    assert coordinator.last_full_charge_at is not None


async def test_write_register_forces_fresh_basic_read(hass) -> None:
    """Ein Schreibzugriff auf ein Basic-Mode-Register (z. B. über den
    Storage-On/Off-Schalter) muss beim direkt danach ausgelösten
    coordinator.async_refresh() einen echten Read liefern, nicht den vor dem
    Schreiben gecachten NORMAL-Wert - siehe DEVELOPMENT.md, Abschnitt
    "Refresh-Verhalten", sowie switch.SaxPowerStorageSwitch."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)
    client.read_holding_registers = AsyncMock(
        side_effect=_make_read_side_effect(basic_registers, extended_error=False)
    )
    coordinator = _make_coordinator(hass, client)

    def basic_read_count() -> int:
        return sum(
            1
            for call in client.read_holding_registers.call_args_list
            if call.kwargs["device_id"] == 64
        )

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        await coordinator._async_read_basic()  # initialer Read füllt den Cache
    assert basic_read_count() == 1

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.5
    ):
        # Ohne den Schreibzugriff wäre dies innerhalb des scan_interval
        # (10s) - der Cache würde greifen und den alten Wert liefern.
        await coordinator.async_write_register(45, 2)
        await coordinator._async_read_basic()
    assert basic_read_count() == 2


def _make_read_side_effect(basic_registers: list[int], *, extended_error: bool):
    """Simuliert unterschiedliche read_holding_registers-Antworten je nach
    device_id, wie sie der Coordinator für Basic-Mode- (Slave 64) bzw.
    SunSpec-Modus-Reads (Slave 100) verwendet."""

    def _side_effect(*, address: int, count: int, device_id: int):
        result = MagicMock()
        if device_id != 100:
            result.isError.return_value = False
            result.registers = basic_registers
        else:
            result.isError.return_value = extended_error
            result.registers = [] if extended_error else [0] * count
        return result

    return _side_effect


async def test_update_data_degrades_gracefully_when_extended_unavailable(hass) -> None:
    """Ein nicht erreichbarer SunSpec-Modus-Block darf nicht die Basic-Mode-
    Sensoren mit ausfallen lassen (siehe anforderung.yaml,
    REQ-EXTENDED-MODE-RESILIENCE) - vorher führte das zu ConfigEntryNotReady
    und damit zu gar keinen Entities in Home Assistant."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    basic_registers[REG_SOC - READ_BLOCK_START] = 55
    client.read_holding_registers = AsyncMock(
        side_effect=_make_read_side_effect(basic_registers, extended_error=True)
    )

    coordinator = _make_coordinator(hass, client)
    data = await coordinator._async_update_data()

    assert data["soc"] == 55
    assert "storage_power_active" not in data
    assert coordinator._extended_available is False


async def test_update_data_recovers_when_extended_becomes_available(hass) -> None:
    """Nach einem vorherigen SunSpec-Modus-Ausfall müssen die SunSpec-
    Sensoren wieder befüllt werden, sobald der Block wieder lesbar ist."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    basic_registers[REG_SOC - READ_BLOCK_START] = 55
    client.read_holding_registers = AsyncMock(
        side_effect=_make_read_side_effect(basic_registers, extended_error=False)
    )

    coordinator = _make_coordinator(hass, client)
    coordinator._extended_available = False
    data = await coordinator._async_update_data()

    assert data["storage_power_active"] == 0
    assert coordinator._extended_available is True


async def test_extended_unavailable_since_set_on_the_edge(hass) -> None:
    """_extended_unavailable_since (Grundlage für die Eskalation
    ISSUE_SUNSPEC_PERSISTENTLY_UNAVAILABLE, siehe anforderung.yaml,
    REQ-SELF-DIAGNOSIS-REPAIRS) wird nur beim ERSTEN Ausfall gesetzt, nicht
    bei jedem weiteren Poll-Zyklus, in dem der Block weiterhin nicht
    erreichbar ist."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    client.read_holding_registers = AsyncMock(
        side_effect=_make_read_side_effect(basic_registers, extended_error=True)
    )
    coordinator = _make_coordinator(hass, client)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        await coordinator._async_update_data()
    assert coordinator._extended_unavailable_since == 1000.0

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=2000.0
    ):
        await coordinator._async_update_data()
    assert coordinator._extended_unavailable_since == 1000.0


async def test_extended_unavailable_since_cleared_on_recovery(hass) -> None:
    """Wird der SunSpec-Modus-Block wieder erreichbar, muss der Zeitstempel
    zurückgesetzt werden - sonst würde ein späterer, neuer Ausfall
    fälschlich sofort als "schon lange andauernd" gewertet."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    client.read_holding_registers = AsyncMock(
        side_effect=_make_read_side_effect(basic_registers, extended_error=True)
    )
    coordinator = _make_coordinator(hass, client)
    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        await coordinator._async_update_data()
    assert coordinator._extended_unavailable_since == 1000.0

    client.read_holding_registers = AsyncMock(
        side_effect=_make_read_side_effect(basic_registers, extended_error=False)
    )
    await coordinator._async_update_data()

    assert coordinator._extended_unavailable_since is None


async def test_normal_block_throttled_high_block_follows_own_interval(hass) -> None:
    """Der NORMAL-Block (Basic Mode) wird trotz des jetzt kürzeren
    Coordinator-Timers (siehe READ_BLOCK_EXT_HIGH_INTERVAL) weiterhin nur
    alle self._scan_interval Sekunden tatsächlich neu gelesen; der
    HIGH-Block dagegen bei jedem Tick, sobald sein eigenes (kürzeres)
    Intervall abgelaufen ist - siehe anforderung.yaml,
    REQ-HIGH-INTERVAL-REGISTERS."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    basic_registers[REG_SOC - READ_BLOCK_START] = 55
    client.read_holding_registers = AsyncMock(
        side_effect=_make_read_side_effect(basic_registers, extended_error=False)
    )
    coordinator = _make_coordinator(hass, client)  # scan_interval=10

    def basic_read_count() -> int:
        return sum(
            1
            for call in client.read_holding_registers.call_args_list
            if call.kwargs["device_id"] == 64
        )

    def high_read_count() -> int:
        return sum(
            1
            for call in client.read_holding_registers.call_args_list
            if call.kwargs["address"] == READ_BLOCK_EXT_START
        )

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        await coordinator._async_update_data()
    assert basic_read_count() == 1  # erster Poll: beide Blöcke fällig
    assert high_read_count() == 1

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1001.0
    ):
        await coordinator._async_update_data()
    assert basic_read_count() == 1  # < scan_interval (10s): kein Reread
    # Der frische Modus-0-Readback benötigt keinen initialen Reset und
    # invalidiert daher den HIGH-Cache nicht (REQ-GRID-SERVING-CHARGE).
    assert high_read_count() == 1
    client.write_register.assert_not_awaited()

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1003.0
    ):
        await coordinator._async_update_data()
    assert basic_read_count() == 1  # weiterhin < scan_interval
    assert high_read_count() == 2  # >= HIGH-Intervall seit t=1000 -> Reread

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1011.0
    ):
        await coordinator._async_update_data()
    assert basic_read_count() == 2  # >= scan_interval seit t=1000 -> Reread
    assert high_read_count() == 3  # >= HIGH-Intervall seit t=1003 -> Reread


async def test_low_block_read_only_once_per_interval(hass) -> None:
    """Die LOW-Intervall-Register (Common Model + Battery-Skalierungsfaktoren,
    Register 40000-40016/40110-40114) werden nur beim ersten Poll sowie nach
    Ablauf von READ_BLOCK_EXT_LOW_INTERVAL Sekunden neu gelesen, nicht bei
    jedem regulären Poll - siehe anforderung.yaml,
    REQ-LOW-INTERVAL-REGISTERS."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    basic_registers[REG_SOC - READ_BLOCK_START] = 55
    client.read_holding_registers = AsyncMock(
        side_effect=_make_read_side_effect(basic_registers, extended_error=False)
    )
    coordinator = _make_coordinator(hass, client)

    low_block_addresses = (READ_BLOCK_EXT_LOW1_START, READ_BLOCK_EXT_LOW2_START)

    def low_block_read_count() -> int:
        return sum(
            1
            for call in client.read_holding_registers.call_args_list
            if call.kwargs["address"] in low_block_addresses
        )

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        await coordinator._async_update_data()
    assert low_block_read_count() == 2  # LOW1 + LOW2 beim allerersten Poll

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1001.0
    ):
        await coordinator._async_update_data()
    assert low_block_read_count() == 2  # innerhalb des Intervalls: kein Reread

    with patch(
        "custom_components.sax_power.coordinator.monotonic",
        return_value=1000.0 + READ_BLOCK_EXT_LOW_INTERVAL + 1,
    ):
        await coordinator._async_update_data()
    assert low_block_read_count() == 4  # Intervall abgelaufen -> erneuter Read


async def test_low_block_failure_does_not_fail_update(hass) -> None:
    """Scheitert ausschließlich der LOW-Intervall-Read (der HIGH-Block bleibt
    lesbar), darf das Update nicht fehlschlagen - nur die zugehörigen
    Diagnose-Sensoren bleiben bis zum nächsten erfolgreichen Refresh ohne
    Wert, analog zu REQ-EXTENDED-MODE-RESILIENCE für den gesamten
    SunSpec-Modus-Block."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    basic_registers[REG_SOC - READ_BLOCK_START] = 55

    def _side_effect(*, address: int, count: int, device_id: int):
        result = MagicMock()
        if device_id != 100:
            result.isError.return_value = False
            result.registers = basic_registers
        elif address == READ_BLOCK_EXT_START:
            result.isError.return_value = False
            result.registers = [0] * count
        else:
            result.isError.return_value = True
            result.registers = []
        return result

    client.read_holding_registers = AsyncMock(side_effect=_side_effect)
    coordinator = _make_coordinator(hass, client)

    data = await coordinator._async_update_data()

    assert data["soc"] == 55
    assert data["storage_power_active"] == 0
    assert "sun_manufacturer" not in data


@pytest.mark.parametrize(
    "failed_block", [READ_BLOCK_EXT_LOW1_START, READ_BLOCK_EXT_LOW2_START]
)
async def test_battery_values_require_confirmed_scaling_and_survive_later_low_failure(
    hass: HomeAssistant, failed_block: int
) -> None:
    """REQ-LOW-INTERVAL-REGISTERS: publish only confirmed physical units."""
    client = _make_client()
    low_readable = False

    def read(*, address: int, count: int, device_id: int) -> MagicMock:
        result = MagicMock()
        result.isError.return_value = (
            device_id == 100 and address == failed_block and not low_readable
        )
        result.registers = [0] * count
        if device_id == 64:
            result.registers[REG_SOC - READ_BLOCK_START] = 55
        elif address == READ_BLOCK_EXT_START:
            result.registers[REG_SUN_BATTERY_CAPACITY - address] = 768
            result.registers[REG_SUN_BATTERY_SOC - address] = 550
            result.registers[REG_SUN_BATTERY_CHARGE_POWER_AVAILABLE - address] = 460
            result.registers[REG_SUN_BATTERY_CELL_VOLTAGE_AVG - address] = 331
        elif address == READ_BLOCK_EXT_LOW2_START:
            result.registers[REG_SUN_BATTERY_CAPACITY_SF - address] = 1
            result.registers[REG_SUN_BATTERY_SOC_SF - address] = to_unsigned16(-1)
            result.registers[REG_SUN_BATTERY_POWER_SF - address] = 1
            result.registers[REG_SUN_BATTERY_CELL_VOLTAGE_SF - address] = 1
        return result

    client.read_holding_registers = AsyncMock(side_effect=read)
    coordinator = _make_coordinator(hass, client)
    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        first = await coordinator._async_update_data()
    assert first["soc"] == 55
    assert first["storage_power_active"] == 0
    assert first["battery_charging_active"] is False
    for field in HIGH_BLOCK_FIELDS:
        if isinstance(field, ScaledField) and field.battery_scale_factor is not None:
            assert first[field.key] is None, field.key
    coordinator.data = first
    assert coordinator.price_planner._context().capacity_kwh is None

    low_readable = True
    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1003.0
    ):
        recovered = await coordinator._async_update_data()
    expected = {
        "battery_capacity": 7680,
        "battery_soc": 55,
        "battery_charge_power_available": 4600,
        "battery_cell_voltage_avg": 3310,
    }
    for key, value in expected.items():
        assert recovered[key] == pytest.approx(value)
    coordinator.data = recovered
    assert coordinator.price_planner._context().capacity_kwh == pytest.approx(7.68)

    low_readable = False
    with patch(
        "custom_components.sax_power.coordinator.monotonic",
        return_value=1003.0 + READ_BLOCK_EXT_LOW_INTERVAL + 1,
    ):
        later = await coordinator._async_update_data()
    for key, value in expected.items():
        assert later[key] == pytest.approx(value)


async def test_persistent_low_outage_limits_reads_and_warnings_until_recovery(
    hass: HomeAssistant, caplog: pytest.LogCaptureFixture
) -> None:
    """REQ-LOW-INTERVAL-REGISTERS: optional static data cannot monopolize polling."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    attempts: list[float] = []
    high_reads: list[float] = []
    low_available = False

    def read(*, address: int, count: int, device_id: int) -> MagicMock:
        result = MagicMock()
        result.registers = [0] * count
        result.isError.return_value = False
        if device_id == 100 and address == READ_BLOCK_EXT_LOW1_START:
            attempts.append(clock)
            result.isError.return_value = not low_available
        elif device_id == 100 and address == READ_BLOCK_EXT_START:
            high_reads.append(clock)
        return result

    client.read_holding_registers = AsyncMock(side_effect=read)
    for clock in (1000, 1002, 1004, 1010, 1061, 1062):
        low_available = clock == 1062
        with patch(
            "custom_components.sax_power.coordinator.monotonic", return_value=clock
        ):
            data = await coordinator._async_update_data()
            telemetry = coordinator.charge_control_diagnostics["telemetry"]
            assert telemetry["low_refresh_due"] is (clock == 1000)
        assert data["storage_power_active"] == 0
        assert ("sun_version_master" in data) is low_available
        assert (data["battery_soc"] is not None) is low_available
    assert attempts == [1000, 1002, 1062]
    assert high_reads == [1000, 1002, 1004, 1010, 1061, 1062]
    assert sum("LOW-Intervall-Register" in message for message in caplog.messages) == 1


@pytest.mark.parametrize(
    "failure", ["exception", "timeout", "error", "empty", "sentinel"]
)
async def test_battery_cycles_reads_are_throttled_and_recover(
    hass: HomeAssistant, failure: str
) -> None:
    """REQ-BATTERY-CYCLES: the optional read cannot fail the main poll."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    attempts: list[float] = []
    now = 1000.0
    raw: int | None = None

    async def read(*, address: int, count: int, device_id: int) -> MagicMock:
        result = MagicMock()
        result.isError.return_value = False
        result.registers = [0] * count
        if device_id == 64:
            result.registers[REG_SOC - address] = 55
        elif device_id == 40:
            assert (address, count) == (40116, 1)
            attempts.append(now)
            if raw is not None:
                result.registers = [raw]
            elif failure == "timeout":
                await asyncio.Future()
            elif failure == "exception":
                raise ModbusException("read failed")
            elif failure == "error":
                result.isError.return_value = True
            else:
                result.registers = [] if failure == "empty" else [0xFFFF]
        return result

    client.read_holding_registers = AsyncMock(side_effect=read)
    interval = BATTERY_CYCLES_POLL_INTERVAL
    with (
        patch(
            "custom_components.sax_power.coordinator.monotonic",
            side_effect=lambda: now,
        ),
        patch(
            "custom_components.sax_power.coordinator.BATTERY_CYCLES_READ_TIMEOUT", 0.01
        ),
    ):
        first = await coordinator._async_update_data()
        assert first["battery_cycles"] is None
        assert first["soc"] == 55
        assert first["storage_power_active"] == 0

        raw = 0
        now = 1000 + interval - 1
        assert (await coordinator._async_update_data())["battery_cycles"] is None
        now += 1
        assert (await coordinator._async_update_data())["battery_cycles"] == 0

        raw = 40000
        now = 1000 + 2 * interval - 1
        assert (await coordinator._async_update_data())["battery_cycles"] == 0
        now += 1
        assert (await coordinator._async_update_data())["battery_cycles"] == 40000

    assert attempts == [1000, 1000 + interval, 1000 + 2 * interval]


@pytest.mark.parametrize(
    "short_block",
    [READ_BLOCK_EXT_START, READ_BLOCK_EXT_LOW1_START, READ_BLOCK_EXT_LOW2_START],
)
@pytest.mark.parametrize("has_cached_read", [False, True])
async def test_short_sunspec_response_keeps_basic_available_and_recovers(
    hass, short_block: int, has_cached_read: bool
) -> None:
    """REQ-EXTENDED-MODE-RESILIENCE: decoder failures follow block outage rules."""
    client = _make_client()
    short_response = False

    def read(*, address: int, count: int, device_id: int) -> MagicMock:
        result = MagicMock()
        result.isError.return_value = False
        result.registers = [0] * count
        if device_id == 64:
            result.registers[REG_SOC - READ_BLOCK_START] = 55
        elif address == READ_BLOCK_EXT_LOW1_START:
            result.registers[REG_SUN_VERSION_MASTER - READ_BLOCK_EXT_LOW1_START] = 61
        if short_response and device_id == 100 and address == short_block:
            result.registers = result.registers[:-1]
        return result

    client.read_holding_registers = AsyncMock(side_effect=read)
    coordinator = _make_coordinator(hass, client)
    if has_cached_read:
        await coordinator.async_refresh()
        assert coordinator.last_update_success
        coordinator._high_last_read = None
        coordinator._low_block_last_read = None
    short_response = True

    await coordinator.async_refresh()

    assert coordinator.last_update_success
    assert coordinator.data["soc"] == 55
    if short_block == READ_BLOCK_EXT_START:
        assert not coordinator.extended_available
        assert coordinator._high_sample_time is None
        assert "storage_power_active" not in coordinator.data
    else:
        assert coordinator.extended_available
        assert coordinator.data["storage_power_active"] == 0
        assert coordinator._low_block_last_read is None
        if has_cached_read:
            assert coordinator.data["sun_version_master"] == 61
        else:
            assert "sun_version_master" not in coordinator.data

    short_response = False
    await coordinator.async_refresh()

    assert coordinator.last_update_success
    assert coordinator.extended_available
    assert coordinator.data["storage_power_active"] == 0
    assert coordinator.data["sun_version_master"] == 61


async def test_extended_read_passes_block_slices_to_the_decoders(hass) -> None:
    """Wire-/Adapter-Nachweis: der Coordinator reicht genau die drei
    gelesenen Registerausschnitte an domain.sunspec weiter - LOW1 ab
    READ_BLOCK_EXT_LOW1_START, LOW2 ab READ_BLOCK_EXT_LOW2_START, HIGH ab
    READ_BLOCK_EXT_START. Die Feldzuordnung selbst prüft
    tests/test_sunspec_decoder.py."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    basic_registers[REG_SOC - READ_BLOCK_START] = 55

    def _side_effect(*, address: int, count: int, device_id: int):
        result = MagicMock()
        result.isError.return_value = False
        if device_id != 100:
            result.registers = basic_registers
        elif address == READ_BLOCK_EXT_LOW1_START:
            registers = [0] * count
            registers[REG_SUN_VERSION_MASTER - READ_BLOCK_EXT_LOW1_START] = 61
            result.registers = registers
        elif address == READ_BLOCK_EXT_LOW2_START:
            registers = [0] * count
            registers[REG_SUN_BATTERY_SOC_SF - READ_BLOCK_EXT_LOW2_START] = 1
            result.registers = registers
        else:
            registers = [0] * count
            registers[REG_SUN_BATTERY_SOC - READ_BLOCK_EXT_START] = 55
            registers[REG_SUN_IC_POWER_SETPOINT_SF - READ_BLOCK_EXT_START] = (
                to_unsigned16(-2)
            )
            result.registers = registers
        return result

    client.read_holding_registers = AsyncMock(side_effect=_side_effect)
    coordinator = _make_coordinator(hass, client)

    data = await coordinator._async_update_data()

    assert data["sun_version_master"] == 61
    # Battery-SF aus LOW2 (10^1) auf den HIGH-Rohwert angewandt.
    assert data["battery_soc"] == 550
    assert coordinator._ic_power_setpoint_sf_raw == to_unsigned16(-2)


async def test_low_block_failure_keeps_last_successful_scale_factors(hass) -> None:
    """Scheitert ein späterer LOW-Refresh, müssen die zuletzt erfolgreich
    gelesenen Battery-Skalierungsfaktoren weiterverwendet werden - sonst
    würde battery_soc & Co. beim nächsten HIGH-Read stillschweigend um eine
    Zehnerpotenz danebenliegen (REQ-LOW-INTERVAL-REGISTERS)."""
    client = _make_client()
    basic_registers = [0] * READ_BLOCK_COUNT
    low_readable = True

    def _side_effect(*, address: int, count: int, device_id: int):
        result = MagicMock()
        if device_id != 100:
            result.isError.return_value = False
            result.registers = basic_registers
        elif address == READ_BLOCK_EXT_START:
            result.isError.return_value = False
            registers = [0] * count
            registers[REG_SUN_BATTERY_SOC - READ_BLOCK_EXT_START] = 55
            result.registers = registers
        elif low_readable:
            result.isError.return_value = False
            registers = [0] * count
            if address == READ_BLOCK_EXT_LOW2_START:
                registers[REG_SUN_BATTERY_SOC_SF - READ_BLOCK_EXT_LOW2_START] = 1
            result.registers = registers
        else:
            result.isError.return_value = True
            result.registers = []
        return result

    client.read_holding_registers = AsyncMock(side_effect=_side_effect)
    coordinator = _make_coordinator(hass, client)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        first = await coordinator._async_update_data()
    assert first["battery_soc"] == 550

    low_readable = False
    with patch(
        "custom_components.sax_power.coordinator.monotonic",
        return_value=1000.0 + READ_BLOCK_EXT_LOW_INTERVAL + 1,
    ):
        second = await coordinator._async_update_data()

    assert second["battery_soc"] == 550
    assert coordinator._battery_scale_factors.soc == 1


# -- Zeitgesteuertes Laden ---------------------------------------------------


@pytest.mark.parametrize(
    ("start", "end", "now", "expected"),
    [
        (dt_time(1, 0), dt_time(5, 0), dt_time(3, 0), True),  # innerhalb
        (dt_time(1, 0), dt_time(5, 0), dt_time(0, 30), False),  # davor
        (dt_time(1, 0), dt_time(5, 0), dt_time(5, 0), False),  # Ende exklusiv
        (dt_time(1, 0), dt_time(5, 0), dt_time(1, 0), True),  # Start inklusiv
        (
            dt_time(23, 0),
            dt_time(5, 0),
            dt_time(23, 30),
            True,
        ),  # über Mitternacht, abends
        (
            dt_time(23, 0),
            dt_time(5, 0),
            dt_time(1, 0),
            True,
        ),  # über Mitternacht, morgens
        (
            dt_time(23, 0),
            dt_time(5, 0),
            dt_time(12, 0),
            False,
        ),  # über Mitternacht, tagsüber
    ],
)
def test_is_time_in_window(
    hass, start: dt_time, end: dt_time, now: dt_time, expected: bool
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    assert coordinator._is_time_in_window(now, start, end) is expected


def test_is_time_in_window_unset_is_never_active(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    assert coordinator._is_time_in_window(dt_time(3, 0), None, None) is False


def _patched_now(hour: int, minute: int = 0, *, month: int = 1):
    """Patcht dt_util.now() auf einen festen Zeitpunkt.

    Bewusst statt der `freezer`-Fixture (freezegun): freezegun friert auch
    die vom Event-Loop für `asyncio.sleep` genutzte Uhr ein, wodurch der
    gemeinsame SunSpec-Hintergrundtask nie mehr aufwacht und der Test hängt.
    Ein gezielter Patch nur von dt_util.now() betrifft
    ausschließlich unsere eigene Zeitfenster-Prüfung.
    """
    return patch(
        "custom_components.sax_power.coordinator.dt_util.now",
        return_value=datetime(
            2024, month, 1, hour, minute, tzinfo=dt_util.DEFAULT_TIME_ZONE
        ),
    )


async def test_enforce_grid_charge_starts_timed_charge_when_enabled_in_window(
    hass,
) -> None:
    """Zeitgesteuertes Laden schreibt über den SunSpec-Modus (Slave-ID 100):
    erst Register 40051 (Steuermodus) auf Sollwertvorgabe, dann Register
    40049 (Leistungsvorgabe %) - siehe anforderung.yaml,
    REQ-TIMED-SOC-CHARGE."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    # ic_max_power_reference/ic_timeout werden vom Hintergrund-Task
    # (_async_sun_charge_loop) aus coordinator.data gelesen, nicht aus dem
    # unten übergebenen data-Dict - siehe SaxPowerCoordinator._sun_ic_write_interval.
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)  # Ziel-SOC = "Max. SOC"

    try:
        with _patched_now(2):
            await coordinator.async_set_timed_charge_enabled(True)

        assert coordinator._timed_charge_active is True
        assert coordinator.sun_charge_active is True
        client.write_register.assert_any_await(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SETPOINT,
            device_id=100,
        )
        # Lädt immer mit maximal möglicher Leistung (MIN_SETPOINT_POWER
        # sättigt in _watts_to_ic_setpoint_raw auf -100 %), sunssf -2
        # (Default-Annahme) -> -10000.
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=to_unsigned16(-10000),
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()

    # Beim Stoppen wird der Steuermodus aktiv auf SmartMeter-Nullregelung
    # zurückgesetzt, statt nur passiv auf den Timeout zu warten.
    client.write_register.assert_awaited_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )


@pytest.mark.parametrize(
    "power",
    [
        True,
        1.5,
        MIN_SETPOINT_POWER - 1,
        0,
        1,
        MAX_SETPOINT_POWER + 1,
    ],
)
async def test_manual_grid_charge_rejects_unsafe_power_before_write(
    hass, power: object
) -> None:
    """REQ-MANUAL-GRID-CHARGE: Nur strikt negative int16-Wattwerte sind
    zulässig; jeder andere Wert scheitert übersetzbar ohne Modbus-Write."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600}

    with pytest.raises(ServiceValidationError) as raised:
        await coordinator.async_start_grid_charge(power)  # type: ignore[arg-type]

    assert raised.value.translation_domain == "sax_power"
    assert raised.value.translation_key == "invalid_grid_charge_power"
    assert raised.value.translation_placeholders == {
        "min_power": str(MIN_SETPOINT_POWER),
        "max_power": str(MAX_MANUAL_CHARGE_POWER),
        "power": repr(power),
    }
    client.write_register.assert_not_awaited()
    assert coordinator.grid_charge_active is False


async def test_manual_grid_charge_first_write_failure_is_visible(hass) -> None:
    """REQ-MANUAL-GRID-CHARGE: Der Service bestätigt keinen Start, bevor
    Register 40051 erfolgreich geschrieben wurde."""
    client = _make_client()
    failure = MagicMock()
    failure.isError.return_value = True
    failure.__str__.return_value = "Mode-Write abgelehnt"
    client.write_register = AsyncMock(return_value=failure)
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "smartmeter_power": 0,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_max_power_reference": 4600,
    }

    with pytest.raises(HomeAssistantError, match="Register 40051.*abgebrochen"):
        await coordinator.async_start_grid_charge(-1500)

    assert coordinator.grid_charge_active is False
    assert coordinator.sun_charge_active is False
    assert client.write_register.await_args_list == [
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SETPOINT,
            device_id=100,
        )
    ]


async def test_manual_grid_charge_stop_retries_orphaned_failed_rollback(hass) -> None:
    """REQ-MANUAL-GRID-CHARGE: Scheitern 40049 und sein Modus-0-Rollback,
    muss stop_grid_charge den offenen Reset trotz verworfenem Auftrag erneut
    versuchen und erst nach dessen Quittung als sicher beendet gelten."""
    client = _make_client()
    success = MagicMock()
    success.isError.return_value = False
    setpoint_failure = MagicMock()
    setpoint_failure.isError.return_value = True
    setpoint_failure.__str__.return_value = "Setpoint-Write abgelehnt"
    rollback_failure = MagicMock()
    rollback_failure.isError.return_value = True
    rollback_failure.__str__.return_value = "Rollback-Write abgelehnt"
    client.write_register = AsyncMock(
        side_effect=[success, setpoint_failure, rollback_failure, success]
    )
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "smartmeter_power": 0,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_max_power_reference": 4600,
    }

    with pytest.raises(HomeAssistantError, match="Rücksetzauftrag bleibt aktiv"):
        await coordinator.async_start_grid_charge(-1500)

    assert coordinator.grid_charge_active is False
    assert coordinator.sun_charge_active is False
    assert coordinator._sun_charge_reset_required is True

    await coordinator.async_stop_grid_charge()

    assert coordinator._sun_charge_reset_required is False
    assert coordinator._sun_charge_commanded_mode == SUN_IC_CONTROL_MODE_SMARTMETER
    assert client.write_register.await_args_list == [
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SETPOINT,
            device_id=100,
        ),
        call(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=to_unsigned16(-3261),
            device_id=100,
        ),
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        ),
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        ),
    ]


async def test_manual_grid_charge_stop_leaves_running_automation_untouched(
    hass,
) -> None:
    """Ohne manuellen Auftrag ist ein offener Reset der Besitznachweis des
    tatsächlich laufenden gemeinsamen Writers und darf ihn nicht stoppen."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "smartmeter_power": 0,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    coordinator._timed_charge_enabled = True
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(5)
    coordinator._timed_charge_armed = True

    try:
        with _patched_now(2):
            await coordinator._async_enforce_grid_charge(coordinator.data)
        task = coordinator._sun_charge_task
        assert task is not None
        assert coordinator.grid_charge_active is False
        assert coordinator._sun_charge_reset_required is True
        client.write_register.reset_mock()

        await coordinator.async_stop_grid_charge()

        assert coordinator._sun_charge_task is task
        assert task.done() is False
        assert coordinator._timed_charge_active is True
        client.write_register.assert_not_awaited()
    finally:
        coordinator._timed_charge_enabled = False
        await coordinator.async_shutdown()


async def test_manual_grid_charge_uses_sunspec_and_updates_immediately(hass) -> None:
    """REQ-MANUAL-GRID-CHARGE: Start und Änderung nutzen ausschließlich
    40051/40049; ein neuer Sollwert wartet nicht auf den periodischen Takt."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "smartmeter_power": 0,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }

    try:
        await coordinator.async_start_grid_charge(-1000)

        assert coordinator.grid_charge_active is True
        assert coordinator.sun_charge_active is True
        assert client.write_register.await_args_list == [
            call(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SETPOINT,
                device_id=100,
            ),
            call(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                value=to_unsigned16(-2174),
                device_id=100,
            ),
        ]

        client.write_register.reset_mock()
        await coordinator.async_start_grid_charge(-2000)

        assert coordinator._sun_charge_power == -2000
        assert client.write_register.await_args_list == [
            call(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SETPOINT,
                device_id=100,
            ),
            call(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                value=to_unsigned16(-4348),
                device_id=100,
            ),
        ]
    finally:
        await coordinator.async_stop_grid_charge()


async def test_manual_grid_charge_yields_to_max_soc(hass) -> None:
    """REQ-MANUAL-GRID-CHARGE: Max-SOC schreibt 0 %, obwohl ein negativer
    manueller Ladeauftrag gespeichert bleibt."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator._max_soc = 50
    coordinator.data = {
        "soc": 50,
        "smartmeter_power": 0,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }

    try:
        await coordinator.async_start_grid_charge(-1500)

        assert coordinator.grid_charge_active is True
        assert coordinator.max_soc_clamped is True
        assert coordinator._sun_charge_power == 0
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=0,
            device_id=100,
        )
    finally:
        await coordinator.async_shutdown()


async def test_manual_grid_charge_takes_priority_then_releases_automation(hass) -> None:
    """REQ-MANUAL-GRID-CHARGE: Manuell gewinnt vor zeitgesteuert; Stop setzt
    zuerst Modus 0 und gibt danach die zentrale Automatik wieder frei."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "smartmeter_power": 0,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    coordinator._timed_charge_enabled = True
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(5)
    coordinator._timed_charge_armed = True

    try:
        with _patched_now(2):
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._sun_charge_power == MIN_SETPOINT_POWER
            assert coordinator._timed_charge_active is True

            await coordinator.async_start_grid_charge(-1500)
            assert coordinator._sun_charge_power == -1500
            assert coordinator._timed_charge_active is False

            client.write_register.reset_mock()
            await coordinator.async_stop_grid_charge()

        assert coordinator.grid_charge_active is False
        assert coordinator._sun_charge_power == MIN_SETPOINT_POWER
        assert coordinator._timed_charge_active is True
        assert client.write_register.await_args_list == [
            call(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SMARTMETER,
                device_id=100,
            ),
            call(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SETPOINT,
                device_id=100,
            ),
            call(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                value=to_unsigned16(-10000),
                device_id=100,
            ),
        ]
    finally:
        coordinator._timed_charge_enabled = False
        await coordinator.async_shutdown()


async def test_manual_grid_charge_stop_awaits_cancellation_before_reset(hass) -> None:
    """REQ-MANUAL-GRID-CHARGE: Auch ein Task im Schreibabschnitt ist vor
    dem bestätigten Stop beendet; erst danach kann Register 40051 = 0 folgen."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "smartmeter_power": 0,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    await coordinator.async_start_grid_charge(-1500)
    await coordinator._async_cancel_sun_charge_task()
    writer_started = asyncio.Event()
    writer_finished = asyncio.Event()

    async def blocked_writer() -> None:
        try:
            async with coordinator._sun_charge_write_lock:
                writer_started.set()
                await asyncio.Future()
        finally:
            writer_finished.set()

    task = asyncio.create_task(blocked_writer())
    coordinator._sun_charge_task = task
    await writer_started.wait()
    client.write_register.reset_mock()

    await coordinator.async_stop_grid_charge()

    assert task.done()
    assert writer_finished.is_set()
    assert coordinator._sun_charge_task is None
    assert coordinator.grid_charge_active is False
    client.write_register.assert_awaited_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )


async def test_manual_grid_charge_shutdown_stops_shared_writer(hass) -> None:
    """REQ-MANUAL-GRID-CHARGE: Unload wartet den gemeinsamen Writer ab und
    hinterlässt weder manuellen Auftrag noch schreibenden Hintergrundtask."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "smartmeter_power": 0,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    await coordinator.async_start_grid_charge(-1500)
    task = coordinator._sun_charge_task
    assert task is not None
    client.write_register.reset_mock()

    await coordinator.async_shutdown()

    assert task.done()
    assert coordinator._sun_charge_task is None
    assert coordinator.grid_charge_active is False
    client.write_register.assert_awaited_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )


async def test_active_sun_charge_immediately_repairs_observed_mode_change(hass) -> None:
    """Liest der Coordinator trotz laufendem Schreib-Task wieder Modus 0,
    muss er 40051/40049 sofort erneut setzen statt bis zum periodischen
    Schreibintervall zu warten. Das deckt Geräte- und externe Schreibvorgänge
    auf denselben Registern ab."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }

    try:
        await coordinator.async_start_sun_charge(0)
        client.write_register.reset_mock()
        coordinator._last_observed_ic_control_mode = SUN_IC_CONTROL_MODE_SMARTMETER

        await coordinator.async_start_sun_charge(0)

        assert [call.kwargs for call in client.write_register.await_args_list] == [
            {
                "address": REG_SUN_IC_CONTROL_MODE,
                "value": SUN_IC_CONTROL_MODE_SETPOINT,
                "device_id": 100,
            },
            {
                "address": REG_SUN_IC_POWER_SETPOINT_PCT,
                "value": 0,
                "device_id": 100,
            },
        ]
    finally:
        await coordinator.async_stop_sun_charge()


@pytest.mark.parametrize("reference", [None, 0])
async def test_sun_charge_rejects_missing_or_zero_reference_before_write(
    hass, reference: int | None
) -> None:
    """REQ-TIMED-SOC-CHARGE: Register 40053 wird vor Modus 1 validiert."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"ic_max_power_reference": reference}

    with pytest.raises(HomeAssistantError, match="Referenzwert Maximalleistung"):
        await coordinator.async_start_sun_charge(-1000)

    client.write_register.assert_not_awaited()
    assert coordinator._sun_charge_task is None
    assert coordinator.sun_charge_active is False
    assert coordinator._sun_charge_reset_required is False


@pytest.mark.parametrize(
    "power", [True, 1.5, MIN_SETPOINT_POWER - 1, 1, MAX_SETPOINT_POWER + 1]
)
async def test_sun_charge_rejects_invalid_power_before_write(
    hass, power: object
) -> None:
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"ic_max_power_reference": 4600}

    with pytest.raises(HomeAssistantError, match="power muss zwischen"):
        await coordinator.async_start_sun_charge(power)  # type: ignore[arg-type]

    client.write_register.assert_not_awaited()


@pytest.mark.parametrize(
    "scale_factor_raw",
    [to_unsigned16(value) for value in (-32768, -32767, -11, -3, 11, 100, 32767)],
)
async def test_sun_charge_rejects_invalid_scale_or_encoded_raw_before_write(
    hass, scale_factor_raw: int
) -> None:
    """Ungültiges sunssf und ein nicht darstellbarer int16-Rohwert schreiben nie."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"ic_max_power_reference": 4600}
    coordinator._ic_power_setpoint_sf_raw = scale_factor_raw

    with pytest.raises(HomeAssistantError):
        await coordinator.async_start_sun_charge(-3000)

    client.write_register.assert_not_awaited()
    assert coordinator._sun_charge_task is None
    assert coordinator._sun_charge_reset_required is False


async def test_sun_charge_mode_write_failure_does_not_publish_task(hass) -> None:
    """Ohne quittierten Modus 1 folgen weder Sollwert noch Rollback."""
    client = _make_client()
    failure = MagicMock()
    failure.isError.return_value = True
    failure.__str__.return_value = "Mode-Write abgelehnt"
    client.write_register = AsyncMock(return_value=failure)
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"ic_max_power_reference": 4600}

    with pytest.raises(HomeAssistantError, match="Register 40051.*abgebrochen"):
        await coordinator.async_start_sun_charge(0)

    assert client.write_register.await_args_list == [
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SETPOINT,
            device_id=100,
        )
    ]
    assert coordinator._sun_charge_task is None
    assert coordinator.sun_charge_active is False
    assert coordinator._sun_charge_reset_required is False


async def test_sun_charge_setpoint_failure_rolls_mode_back_immediately(
    hass, caplog
) -> None:
    """Ein Fehler auf 40049 wird in derselben Sequenz mit 40051=0 gerollt."""
    client = _make_client()
    success = MagicMock()
    success.isError.return_value = False
    failure = MagicMock()
    failure.isError.return_value = True
    failure.__str__.return_value = "Setpoint-Write abgelehnt"
    client.write_register = AsyncMock(side_effect=[success, failure, success])
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"ic_max_power_reference": 4600}

    with pytest.raises(HomeAssistantError, match="Rollback.*erfolgreich"):
        await coordinator.async_start_sun_charge(0)

    assert client.write_register.await_args_list == [
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SETPOINT,
            device_id=100,
        ),
        call(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=0,
            device_id=100,
        ),
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        ),
    ]
    assert "Setpoint-Write abgelehnt" in caplog.text
    assert "Rollback über Register 40051" in caplog.text
    assert "SmartMeter-Nullregelung erfolgreich" in caplog.text
    assert coordinator._sun_charge_task is None
    assert coordinator.sun_charge_active is False
    assert coordinator._sun_charge_reset_required is False
    assert coordinator._sun_charge_commanded_mode == SUN_IC_CONTROL_MODE_SMARTMETER


async def test_failed_sun_charge_rollback_stays_pending_until_next_reset(
    hass, caplog
) -> None:
    """Ein gescheiterter 40051=0-Rollback wird beim nächsten Stop wiederholt."""
    client = _make_client()
    success = MagicMock()
    success.isError.return_value = False
    setpoint_failure = MagicMock()
    setpoint_failure.isError.return_value = True
    setpoint_failure.__str__.return_value = "Setpoint-Write abgelehnt"
    rollback_failure = MagicMock()
    rollback_failure.isError.return_value = True
    rollback_failure.__str__.return_value = "Rollback-Write abgelehnt"
    client.write_register = AsyncMock(
        side_effect=[success, setpoint_failure, rollback_failure, success]
    )
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"ic_max_power_reference": 4600}

    with pytest.raises(HomeAssistantError, match="Rücksetzauftrag bleibt aktiv"):
        await coordinator.async_start_sun_charge(0)

    assert coordinator._sun_charge_task is None
    assert coordinator._sun_charge_reset_required is True
    assert coordinator._sun_charge_commanded_mode == SUN_IC_CONTROL_MODE_SETPOINT
    assert "Rollback-Write abgelehnt" in caplog.text

    await coordinator.async_stop_sun_charge()

    assert coordinator._sun_charge_reset_required is False
    assert coordinator._sun_charge_commanded_mode == SUN_IC_CONTROL_MODE_SMARTMETER
    written_addresses = [
        write.kwargs["address"] for write in client.write_register.await_args_list
    ]
    assert written_addresses == [
        REG_SUN_IC_CONTROL_MODE,
        REG_SUN_IC_POWER_SETPOINT_PCT,
        REG_SUN_IC_CONTROL_MODE,
        REG_SUN_IC_CONTROL_MODE,
    ]


async def test_failed_immediate_setpoint_change_rolls_back_and_stops_task(hass) -> None:
    """Auch die Sofortänderung eines laufenden Tasks ist atomar abgesichert."""
    client = _make_client()
    success = MagicMock()
    success.isError.return_value = False
    failure = MagicMock()
    failure.isError.return_value = True
    failure.__str__.return_value = "Setpoint-Write abgelehnt"
    client.write_register = AsyncMock(return_value=success)
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_start_sun_charge(0)
    coordinator._timed_charge_active = True
    client.write_register.reset_mock()
    client.write_register.side_effect = [success, failure, success]

    with pytest.raises(HomeAssistantError, match="Rollback.*erfolgreich"):
        await coordinator.async_start_sun_charge(-1000)

    written_addresses = [
        write.kwargs["address"] for write in client.write_register.await_args_list
    ]
    assert written_addresses == [
        REG_SUN_IC_CONTROL_MODE,
        REG_SUN_IC_POWER_SETPOINT_PCT,
        REG_SUN_IC_CONTROL_MODE,
    ]
    assert coordinator._sun_charge_power == 0
    assert coordinator._sun_charge_task is None
    assert coordinator.sun_charge_active is False
    assert coordinator._sun_charge_reset_required is False
    assert coordinator._timed_charge_active is False


async def test_sun_charge_sequences_cannot_interleave(hass) -> None:
    """Periodischer und sofortiger Pfad serialisieren jeweils beide Register."""
    client = _make_client()
    success = MagicMock()
    success.isError.return_value = False
    first_write_started = asyncio.Event()
    release_first_write = asyncio.Event()

    async def delayed_first_write(**_kwargs):
        if not first_write_started.is_set():
            first_write_started.set()
            await release_first_write.wait()
        return success

    client.write_register = AsyncMock(side_effect=delayed_first_write)
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"ic_max_power_reference": 4600}

    first_sequence = asyncio.create_task(
        coordinator._async_write_sun_charge_setpoint(0)
    )
    await first_write_started.wait()
    second_sequence = asyncio.create_task(
        coordinator._async_write_sun_charge_setpoint(-1000)
    )
    await asyncio.sleep(0)

    assert client.write_register.await_count == 1
    release_first_write.set()
    await asyncio.gather(first_sequence, second_sequence)

    written_addresses = [
        write.kwargs["address"] for write in client.write_register.await_args_list
    ]
    assert written_addresses == [
        REG_SUN_IC_CONTROL_MODE,
        REG_SUN_IC_POWER_SETPOINT_PCT,
        REG_SUN_IC_CONTROL_MODE,
        REG_SUN_IC_POWER_SETPOINT_PCT,
    ]


async def test_stop_sun_charge_retries_failed_smartmeter_reset(hass) -> None:
    """REQ-GRID-SERVING-CHARGE: Ein transient fehlgeschlagenes Rücksetzen
    darf den Besitznachweis nicht löschen; der nächste Aufruf schreibt
    Register 40051 erneut auf SmartMeter-Nullregelung."""
    client = _make_client()
    success = MagicMock()
    success.isError.return_value = False
    failure = MagicMock()
    failure.isError.return_value = True
    client.write_register = AsyncMock(return_value=success)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    await coordinator.async_start_sun_charge(0)
    await asyncio.sleep(0.1)
    client.write_register.reset_mock()
    client.write_register.side_effect = [failure, success]

    await coordinator.async_stop_sun_charge()

    assert coordinator._sun_charge_task is None
    assert coordinator._sun_charge_reset_required is True
    client.write_register.assert_awaited_once_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )

    await coordinator.async_stop_sun_charge()

    assert coordinator._sun_charge_reset_required is False
    assert client.write_register.await_count == 2
    client.write_register.assert_awaited_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )


async def test_real_smartmeter_readback_wins_when_reset_acknowledgement_fails(
    hass,
) -> None:
    """REQ-GRID-SERVING-CHARGE: Wirkt Register 40051 = 0 bereits am Gerät,
    obwohl die Modbus-Schreibantwort als Fehler zurückkommt, muss der nächste
    echte Readback die HA-Anzeige auf Nullregelung setzen. Der alte zuletzt
    quittierte Befehl Modus 1 darf den gelesenen Wert nicht überschreiben."""
    client = _make_client()
    failure = MagicMock()
    failure.isError.return_value = True
    client.write_register = AsyncMock(return_value=failure)

    coordinator = _make_coordinator(hass, client)
    coordinator._sun_charge_commanded_mode = SUN_IC_CONTROL_MODE_SETPOINT
    coordinator._last_observed_ic_control_mode = SUN_IC_CONTROL_MODE_SETPOINT
    data = {
        "soc": 50,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_control_mode_text": "SmartMeter-Nullregelung",
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    coordinator.data = data

    await coordinator._async_enforce_grid_charge(data)

    assert data["ic_control_mode"] == SUN_IC_CONTROL_MODE_SMARTMETER
    assert data["ic_control_mode_text"] == "SmartMeter-Nullregelung"
    assert coordinator._sun_charge_commanded_mode == SUN_IC_CONTROL_MODE_SETPOINT
    client.write_register.assert_awaited_once_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )


async def test_inactive_grid_serving_retries_failed_smartmeter_reset(hass) -> None:
    """Ein inaktiver Folgetakt wiederholt das zuvor fehlgeschlagene
    Rücksetzen automatisch, obwohl der Schreib-Task bereits entfernt ist."""
    client = _make_client()
    success = MagicMock()
    success.isError.return_value = False
    failure = MagicMock()
    failure.isError.return_value = True
    client.write_register = AsyncMock(return_value=success)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10))
    await coordinator.async_set_grid_serving_end(dt_time(14))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator.grid_serving_active is True

            client.write_register.reset_mock()
            client.write_register.side_effect = [failure, success]
            await coordinator.async_set_grid_serving_enabled(False)

            assert coordinator.grid_serving_active is False
            assert coordinator._sun_charge_task is None
            assert coordinator._sun_charge_reset_required is True

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)

        assert coordinator._sun_charge_reset_required is False
        assert client.write_register.await_count == 2
        for write in client.write_register.await_args_list:
            assert write.kwargs == {
                "address": REG_SUN_IC_CONTROL_MODE,
                "value": SUN_IC_CONTROL_MODE_SMARTMETER,
                "device_id": 100,
            }
    finally:
        await coordinator.async_stop_sun_charge()


async def test_inactive_fresh_coordinator_resets_observed_orphaned_setpoint_mode(
    hass,
) -> None:
    """REQ-GRID-SERVING-CHARGE: Nach Reload oder Neuinstallation existiert
    kein Python-Task mehr, Register 40051 kann aber bis zum 300-s-Timeout der
    vorherigen Instanz auf Sollwertvorgabe stehen. Der gelesene Gerätemodus
    muss den Rücksprung in die SmartMeter-Nullregelung auslösen."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SETPOINT,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }

    await coordinator._async_enforce_grid_charge(coordinator.data)

    assert coordinator.sun_charge_active is False
    assert coordinator._sun_charge_reset_required is False
    client.write_register.assert_awaited_once_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )


async def test_inactive_fresh_coordinator_explicitly_confirms_smartmeter_mode(
    hass,
) -> None:
    """REQ-GRID-SERVING-CHARGE: Auch wenn der erste Read bereits Modus 0
    meldet, wird der inaktive Sollzustand beim Start einmal ausdrücklich
    geschrieben. Folgetakte dürfen denselben Wert nicht fortlaufend senden."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_control_mode_text": "SmartMeter-Nullregelung",
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }

    await coordinator._async_enforce_grid_charge(coordinator.data)

    client.write_register.assert_awaited_once_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )

    client.write_register.reset_mock()
    await coordinator._async_enforce_grid_charge(coordinator.data)
    client.write_register.assert_not_awaited()


async def test_enforce_grid_charge_inactive_outside_window(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)  # Ziel-SOC = "Max. SOC"
    await coordinator.async_set_timed_charge_enabled(True)

    with _patched_now(12):
        await coordinator._async_enforce_grid_charge({"soc": 10})

    assert coordinator._timed_charge_active is False
    assert coordinator.sun_charge_active is False


async def test_enforce_grid_charge_inactive_when_disabled(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)  # Ziel-SOC = "Max. SOC"
    # timed_charge_enabled bleibt False (Default)

    with _patched_now(2):
        await coordinator._async_enforce_grid_charge({"soc": 10})

    assert coordinator._timed_charge_active is False
    assert coordinator.sun_charge_active is False


async def test_enforce_grid_charge_inactive_without_min_soc(hass) -> None:
    """Ohne gesetztes "Netzladung Min. SOC" darf zeitgesteuertes Laden nicht
    starten - siehe anforderung.yaml, REQ-TIMED-SOC-CHARGE."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator._timed_charge_min_soc = None  # explizit ungesetzt
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_timed_charge_enabled(True)

    with _patched_now(2):
        await coordinator._async_enforce_grid_charge({"soc": 10})

    assert coordinator._timed_charge_active is False


async def test_enforce_grid_charge_inactive_when_soc_at_or_above_min_soc(hass) -> None:
    """Solange der SOC "Netzladung Min. SOC" nicht unterschritten hat, darf
    zeitgesteuertes Laden nicht starten, auch wenn alle anderen Bedingungen
    erfüllt sind."""
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_timed_charge_min_soc(40)
    await coordinator.async_set_timed_charge_enabled(True)

    with _patched_now(2):
        await coordinator._async_enforce_grid_charge({"soc": 40})  # == min_soc

    assert coordinator._timed_charge_active is False


@pytest.mark.parametrize("minimum", [0, 40])
async def test_enforce_grid_charge_starts_when_soc_below_min_soc(hass, minimum) -> None:
    """REQ-TIMED-SOC-CHARGE: Start unter der Schwelle bzw. bei genau 0 %."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": max(0, minimum - 1),
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_timed_charge_min_soc(minimum)

    try:
        with _patched_now(2):
            await coordinator.async_set_timed_charge_enabled(True)
        await asyncio.sleep(0.1)

        assert coordinator._timed_charge_active is True
        client.write_register.assert_any_await(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=to_unsigned16(-10000),
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_timed_charge_min_soc_hysteresis_continues_until_max_soc(hass) -> None:
    """Regressionstest für die geforderte Hysterese: Einmal unterhalb
    "Netzladung Min. SOC" gestartet, lädt die Netzladung bis "Max. SOC"
    durch - auch wenn der SOC dabei zwischenzeitlich wieder über "Netzladung
    Min. SOC" (aber unterhalb "Max. SOC") steigt -, statt bei jedem erneuten
    Überschreiten von "Netzladung Min. SOC" sofort abzubrechen."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 39,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_timed_charge_min_soc(40)

    try:
        with _patched_now(2):
            # SOC unterschreitet 40 % -> startet und armt die Hysterese.
            await coordinator.async_set_timed_charge_enabled(True)
            await asyncio.sleep(0.1)
            assert coordinator._timed_charge_active is True

            # SOC steigt wieder über 40 %, ist aber noch unter "Max. SOC"
            # (90 %) -> lädt dank Hysterese unverändert weiter.
            coordinator.data["soc"] = 60
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._timed_charge_active is True

            # SOC erreicht "Max. SOC" -> Ladung endet, Hysterese wird
            # zurückgesetzt.
            coordinator.data["soc"] = 90
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._timed_charge_active is False

            # SOC fällt wieder unter "Max. SOC", bleibt aber über
            # "Netzladung Min. SOC" -> kein Neustart, bis der SOC erneut
            # unter 40 % fällt.
            coordinator.data["soc"] = 60
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._timed_charge_active is False
    finally:
        await coordinator.async_stop_sun_charge()
    assert coordinator.sun_charge_active is False


# -- Max-SOC-Sperre (unabhängig vom zeitgesteuerten Laden) -------------------


async def test_timed_charge_own_target_stops_and_rearms_only_below_min(hass) -> None:
    """REQ-TIMED-SOC-CHARGE: Teilziel gibt PV frei und erhält die Hysterese."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator._max_soc = 90
    coordinator._timed_charge_max_soc = 60
    coordinator._timed_charge_min_soc = 40
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(5)
    coordinator.data = {"soc": 39, "ic_max_power_reference": 4600, "ic_timeout": 300}

    try:
        with _patched_now(2):
            await coordinator.async_set_timed_charge_enabled(True)
            assert coordinator._timed_charge_active is True

            coordinator.data["soc"] = 59
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._timed_charge_active is True

            client.write_register.reset_mock()
            coordinator.data["soc"] = 60
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._timed_charge_active is False
            assert coordinator._timed_charge_armed is False
            assert coordinator.sun_charge_active is False
            assert coordinator.max_soc_clamped is False
            client.write_register.assert_awaited_once_with(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SMARTMETER,
                device_id=100,
            )

            for soc in (59, 40):
                coordinator.data["soc"] = soc
                await coordinator._async_enforce_grid_charge(coordinator.data)
                assert coordinator._timed_charge_active is False

            await coordinator.async_set_timed_charge_max_soc(70)
            assert coordinator._timed_charge_active is False

            coordinator.data["soc"] = 39
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._timed_charge_active is True
    finally:
        await coordinator.async_shutdown()


@pytest.mark.parametrize(("value", "expected"), [(-10, 0), (50, 50), (100, 80)])
async def test_timed_charge_own_target_setter_clamps_to_global_limit(
    hass, value: int, expected: int
) -> None:
    """REQ-TIMED-SOC-CHARGE: Auch direkte Aufrufe beachten das globale Limit."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator._max_soc = 80
    coordinator._timed_charge_min_soc = 0
    try:
        await coordinator.async_set_timed_charge_max_soc(value)
        assert coordinator.timed_charge_max_soc == expected
        assert coordinator.control_config().timed_charge_max_soc == expected
    finally:
        await coordinator.async_shutdown()


@pytest.mark.parametrize("lower_global_limit", [False, True])
async def test_timed_charge_target_reduction_stops_immediately(
    hass, lower_global_limit: bool
) -> None:
    """REQ-TIMED-SOC-CHARGE: Senkungen beenden aktive Sollwerte vor dem Poll."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator._max_soc = 90
    coordinator._timed_charge_max_soc = 80
    coordinator._timed_charge_min_soc = 40
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(5)
    coordinator.data = {"soc": 39, "ic_max_power_reference": 4600, "ic_timeout": 300}

    try:
        with _patched_now(2):
            await coordinator.async_set_timed_charge_enabled(True)
            coordinator.data["soc"] = 60
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._timed_charge_active is True

            client.write_register.reset_mock()
            if lower_global_limit:
                await coordinator.async_set_max_soc(50)
            else:
                await coordinator.async_set_timed_charge_max_soc(50)

            assert coordinator.timed_charge_max_soc == 50
            assert coordinator._timed_charge_active is False
            assert coordinator._timed_charge_armed is False
            assert coordinator.max_soc_clamped is lower_global_limit
            assert coordinator.sun_charge_active is lower_global_limit
            if lower_global_limit:
                assert coordinator._sun_charge_power == 0
            if not lower_global_limit:
                client.write_register.assert_awaited_once_with(
                    address=REG_SUN_IC_CONTROL_MODE,
                    value=SUN_IC_CONTROL_MODE_SMARTMETER,
                    device_id=100,
                )
    finally:
        await coordinator.async_shutdown()


async def test_timed_charge_own_target_retries_failed_stop(hass) -> None:
    """REQ-TIMED-SOC-CHARGE: Ein Resetfehler lässt keinen Ladetask weiterlaufen."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator._max_soc = 90
    coordinator._timed_charge_max_soc = 60
    coordinator._timed_charge_min_soc = 40
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(5)
    coordinator.data = {"soc": 39, "ic_max_power_reference": 4600, "ic_timeout": 300}

    try:
        with _patched_now(2):
            await coordinator.async_set_timed_charge_enabled(True)
            coordinator.data["soc"] = 60
            client.write_register.side_effect = TimeoutError
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.sun_charge_active is False
            assert coordinator._sun_charge_reset_required is True

            client.write_register.side_effect = None
            client.write_register.reset_mock()
            await coordinator._async_enforce_grid_charge(coordinator.data)
            client.write_register.assert_awaited_once_with(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SMARTMETER,
                device_id=100,
            )
            assert coordinator._sun_charge_reset_required is False
            assert coordinator._timed_charge_active is False
    finally:
        client.write_register.side_effect = None
        await coordinator.async_shutdown()


async def test_timed_charge_calibration_keeps_configured_own_target(hass) -> None:
    """REQ-PERIODIC-FULL-CALIBRATION: Ausnahme verändert keine SOC-Einstellungen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator._max_soc = 90
    coordinator._timed_charge_max_soc = 60
    coordinator._timed_charge_min_soc = 40
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(5)
    coordinator.data = {"soc": 39, "ic_max_power_reference": 4600, "ic_timeout": 300}
    now = dt_util.utcnow()
    coordinator._cell_calibration_state = CalibrationState(
        last_full_charge_at=now - CELL_CALIBRATION_INTERVAL - timedelta(days=1)
    )

    try:
        with _patched_now(2):
            await coordinator._async_update_cell_calibration(39, now=now)
            await coordinator.async_set_timed_charge_enabled(True)
            coordinator.data["soc"] = 95
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._timed_charge_active is True
            assert coordinator.effective_timed_charge_max_soc == 100
            assert coordinator.timed_charge_max_soc == 60
            assert coordinator.max_soc == 90

            coordinator.data["soc"] = 100
            await coordinator._async_update_cell_calibration(100, now=now)
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._timed_charge_active is False
            assert coordinator.effective_timed_charge_max_soc == 60
            assert coordinator.control_config().timed_charge_max_soc == 60
    finally:
        await coordinator.async_shutdown()


@pytest.mark.parametrize("mode", ["pv", "grid_serving", "price", "manual"])
async def test_timed_charge_own_target_does_not_limit_other_modes(
    hass, mode: str
) -> None:
    """REQ-TIMED-SOC-CHARGE: Alle übrigen Ladearten behalten das globale Ziel."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator._max_soc = 90
    coordinator._timed_charge_max_soc = 60
    coordinator.data = {
        "soc": 75,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": 0,
        "storage_power_active": 0,
    }
    if mode == "grid_serving":
        coordinator._grid_serving_enabled = True
        coordinator._grid_serving_start = dt_time(1)
        coordinator._grid_serving_end = dt_time(5)
        coordinator.data["smartmeter_power"] = -300
        coordinator.data["storage_power_active"] = -200
    elif mode == "price":
        coordinator._price_charge_enabled = True
        coordinator._price_charge_strategy = PRICE_STRATEGY_ABSOLUTE
    elif mode == "manual":
        coordinator._grid_charge_power = -1000
    else:
        coordinator.data["smartmeter_power"] = -300
        coordinator.data["storage_power_active"] = -200

    try:
        with (
            _patched_now(2),
            patch.object(
                dt_util, "utcnow", side_effect=lambda: dt_util.now().astimezone(UTC)
            ),
        ):
            now = dt_util.now()
            if mode == "price":
                coordinator.price_planner.plan = PricePlan(
                    charge_now=True,
                    slots=(PriceSlot(now, now + timedelta(hours=1), 0.1),),
                )
            for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES):
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)

            assert coordinator._timed_charge_active is False
            assert coordinator.max_soc_clamped is False
            if mode == "pv":
                assert coordinator.sun_charge_active is False
                assert coordinator.data["ic_control_mode"] == (
                    SUN_IC_CONTROL_MODE_SMARTMETER
                )
            elif mode == "grid_serving":
                assert coordinator._grid_serving_active is True
                assert coordinator._sun_charge_power == 0
            else:
                assert coordinator.sun_charge_active is True
                assert coordinator._sun_charge_power < 0
                assert coordinator._price_charge_active is (mode == "price")

            coordinator.data["soc"] = 90
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.max_soc_clamped is True
            assert coordinator._sun_charge_power == 0
    finally:
        await coordinator.async_shutdown()


async def test_enforce_grid_charge_clamps_at_max_soc_even_without_timed_charge(
    hass,
) -> None:
    """Die Max-SOC-Sperre greift auch ohne aktiviertes zeitgesteuertes Laden
    (z. B. bei einem durch PV-Überschuss vollen Speicher): Register 40051
    wird auf Sollwertvorgabe gesetzt, Register 40049 auf 0 % gehalten -
    siehe anforderung.yaml, REQ-TIMED-SOC-CHARGE."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(80)
    # timed_charge_enabled bleibt False (Default)

    try:
        await coordinator._async_enforce_grid_charge({"soc": 85})
        await asyncio.sleep(0.1)

        assert coordinator.max_soc_clamped is True
        assert coordinator.sun_charge_active is True
        assert coordinator._timed_charge_active is False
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


async def test_enforce_grid_charge_releases_max_soc_clamp_below_target(hass) -> None:
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(80)
    coordinator._max_soc_clamped = True
    # Echter (cancelbarer) Task statt MagicMock, da async_stop_sun_charge die
    # Cancellation awaitet, bevor es den Steuermodus zurücksetzt.
    coordinator._sun_charge_task = asyncio.create_task(asyncio.sleep(3600))

    await coordinator._async_enforce_grid_charge({"soc": 70})

    assert coordinator.max_soc_clamped is False
    assert coordinator.sun_charge_active is False
    client.write_register.assert_awaited_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )


async def test_enforce_grid_charge_max_soc_clamp_holds_on_single_grid_import_cycle(
    hass,
) -> None:
    """Netzbezug über der Schwelle in nur einem Zyklus reicht nicht - die
    Hysterese (2 Zyklen) hält die geräteunabhängige Max-SOC-Sperre weiter
    aktiv, siehe anforderung.yaml, REQ-TIMED-SOC-CHARGE."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 85, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(80)

    try:
        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge(
            {
                "soc": 85,
                # Vorzeichenkonvention: positiv = Netzbezug (siehe const.py).
                "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50,
            }
        )
        await asyncio.sleep(0.1)

        assert coordinator.max_soc_clamped is True
        assert coordinator.sun_charge_active is True
        assert coordinator._max_soc_grid_import_wait_cycles == 1
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_max_soc_clamp_releases_after_two_grid_import_cycles(
    hass,
) -> None:
    """Netzbezug über SMARTMETER_PV_SURPLUS_THRESHOLD_WATT über zwei
    aufeinanderfolgende Zyklen hebt die geräteunabhängige Max-SOC-Sperre
    aktiv auf (Register 40051 zurück auf SmartMeter-Nullregelung). Fünf
    weitere Polls bei unverändertem SOC dürfen die Sperre nicht erneut
    aktivieren - siehe anforderung.yaml, REQ-TIMED-SOC-CHARGE."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(80)

    grid_import_data = {
        "soc": 85,
        # Vorzeichenkonvention: positiv = Netzbezug (siehe const.py).
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50,
    }
    try:
        clamped_states = []
        for _ in range(7):
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(grid_import_data)
            clamped_states.append(coordinator.max_soc_clamped)

        assert clamped_states == [True, False, False, False, False, False, False]
        assert coordinator.max_soc_clamped is False
        assert coordinator.sun_charge_active is False
        assert coordinator._max_soc_grid_import_wait_cycles == 0
        assert coordinator._max_soc_released_for_discharge is True
        assert client.write_register.await_args_list == [
            call(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SETPOINT,
                device_id=100,
            ),
            call(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                value=0,
                device_id=100,
            ),
            call(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SMARTMETER,
                device_id=100,
            ),
        ]
    finally:
        await coordinator.async_stop_sun_charge()


async def _make_max_soc_discharge_release(
    hass, trigger: str = "grid_serving_window", *, release_soc: int = 80
) -> tuple[SaxPowerCoordinator, MagicMock]:
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator._max_soc = 80
    coordinator.data = {
        "soc": release_soc,
        "smartmeter_power": 0,
        "storage_power_active": 0,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
    }
    if trigger == "timed_window":
        coordinator._timed_charge_enabled = True
        coordinator._timed_charge_start = dt_time(10)
        coordinator._timed_charge_end = dt_time(14)
    else:
        coordinator._grid_serving_enabled = True
        coordinator._grid_serving_start = dt_time(10)
        coordinator._grid_serving_end = dt_time(
            18 if trigger == "forecast_missing" else 14
        )
    with _patched_now(15 if trigger == "grid_import" else 12):
        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge(coordinator.data)
    assert coordinator.max_soc_clamped is True

    if trigger == "forecast_missing":
        coordinator.options = {
            CONF_GRID_SERVING_PV_FORECAST_SENSOR: "sensor.missing_pv"
        }
        coordinator._grid_serving_forecast_threshold_kwh = 8
    elif trigger == "grid_import":
        coordinator.data["smartmeter_power"] = 100
    with _patched_now(15):
        for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES):
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
    assert coordinator.max_soc_clamped is False
    assert coordinator._max_soc_released_for_discharge is True
    client.write_register.reset_mock()
    return coordinator, client


@pytest.mark.parametrize(
    "trigger",
    ["grid_serving_window", "timed_window", "forecast_missing", "grid_import"],
)
@pytest.mark.parametrize(
    ("soc", "storage_power", "meter_power", "confirm_cycles"),
    [
        (80, -500, 0, PV_SURPLUS_HYSTERESIS_CYCLES),
        (80, None, -500, PV_SURPLUS_HYSTERESIS_CYCLES),
        (81, -10, 0, 1),
        (81, None, None, 1),
    ],
)
async def test_max_soc_discharge_release_reclamps_when_charging_resumes(
    hass,
    trigger: str,
    soc: int,
    storage_power: int | None,
    meter_power: int | None,
    confirm_cycles: int,
) -> None:
    """REQ-TIMED-SOC-CHARGE: Entladefreigabe darf kein Volladen ermöglichen."""
    coordinator, client = await _make_max_soc_discharge_release(hass, trigger)
    coordinator.data.update(
        soc=soc,
        storage_power_active=storage_power,
        smartmeter_power=meter_power,
    )
    try:
        with _patched_now(15):
            for _ in range(confirm_cycles - 1):
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
                assert coordinator.max_soc_clamped is False
                client.write_register.assert_not_awaited()
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.max_soc_clamped is True
            assert coordinator.sun_charge_active is True
            assert coordinator._max_soc_released_for_discharge is False
            client.write_register.assert_has_awaits(
                [
                    call(
                        address=REG_SUN_IC_CONTROL_MODE,
                        value=SUN_IC_CONTROL_MODE_SETPOINT,
                        device_id=100,
                    ),
                    call(address=REG_SUN_IC_POWER_SETPOINT_PCT, value=0, device_id=100),
                ]
            )
            # Der SOC muss vor dem erneuten Schutz nie unter 80 % fallen.
            coordinator.data.update(storage_power_active=0, smartmeter_power=-500)
            for _ in range(5):
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
                assert coordinator.max_soc_clamped is True

            # Nach erneutem Sperren muss Eigenverbrauch weiterhin möglich sein.
            coordinator.data["smartmeter_power"] = 100
            for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES):
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.max_soc_clamped is False
            client.write_register.reset_mock()
            coordinator.data.update(storage_power_active=500, smartmeter_power=0)
            for _ in range(5):
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
                assert coordinator.max_soc_clamped is False
            client.write_register.assert_not_awaited()
    finally:
        await coordinator.async_stop_sun_charge()


@pytest.mark.parametrize("interruption", [None, 0, 500, -49])
async def test_max_soc_recharge_confirmation_requires_consecutive_measurements(
    hass, interruption: int | None
) -> None:
    """REQ-TIMED-SOC-CHARGE: Messlücken/Entladen unterbrechen die Bestätigung."""
    coordinator, client = await _make_max_soc_discharge_release(hass)
    try:
        with _patched_now(15):
            for power in (-500, interruption, -500):
                coordinator.data["storage_power_active"] = power
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
                assert coordinator.max_soc_clamped is False
                client.write_register.assert_not_awaited()
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.max_soc_clamped is True
    finally:
        await coordinator.async_stop_sun_charge()


async def test_max_soc_recharge_clamp_retries_failed_write(hass) -> None:
    """REQ-TIMED-SOC-CHARGE: Ein Schreibfehler darf keine Freigabe erhalten."""
    coordinator, client = await _make_max_soc_discharge_release(hass)
    coordinator.data["soc"] = 81
    try:
        with _patched_now(15):
            with patch.object(
                coordinator,
                "async_write_extended_register",
                side_effect=HomeAssistantError("Modbus vorübergehend nicht erreichbar"),
            ):
                with pytest.raises(HomeAssistantError):
                    coordinator._high_sample_revision += 1
                    await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.sun_charge_active is False
            assert coordinator._max_soc_released_for_discharge is False
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.max_soc_clamped is True
            client.write_register.assert_awaited_with(
                address=REG_SUN_IC_POWER_SETPOINT_PCT, value=0, device_id=100
            )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_max_soc_discharge_can_fall_above_target_then_reclamp_on_rise(
    hass,
) -> None:
    """REQ-TIMED-SOC-CHARGE: Auch nach Teilentladung gilt die SOC-Absicherung."""
    coordinator, client = await _make_max_soc_discharge_release(hass, release_soc=85)
    try:
        with _patched_now(15):
            for soc in (85, 84, 83):
                coordinator.data["soc"] = soc
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
                assert coordinator.max_soc_clamped is False
                client.write_register.assert_not_awaited()
            coordinator.data["soc"] = 84
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.max_soc_clamped is True
            client.write_register.assert_awaited_with(
                address=REG_SUN_IC_POWER_SETPOINT_PCT, value=0, device_id=100
            )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_max_soc_release_latch_resets_below_target_and_clamps_again(hass) -> None:
    """Nach echter SOC-Unterschreitung ist eine spätere Überschreitung neu."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(80)
    grid_import_data = {
        "soc": 85,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50,
    }

    try:
        for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES):
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(grid_import_data)
        assert coordinator._max_soc_released_for_discharge is True

        client.write_register.reset_mock()
        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge({"soc": 79, "smartmeter_power": 0})
        assert coordinator._max_soc_released_for_discharge is False
        assert coordinator.max_soc_clamped is False

        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge({"soc": 81, "smartmeter_power": 0})
        assert coordinator.max_soc_clamped is True
        assert coordinator.sun_charge_active is True
        assert client.write_register.await_args_list == [
            call(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SETPOINT,
                device_id=100,
            ),
            call(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                value=0,
                device_id=100,
            ),
        ]
    finally:
        await coordinator.async_stop_sun_charge()


async def test_max_soc_release_latch_handles_target_raise_and_lower(hass) -> None:
    """Eine Zielerhöhung behält die Freigabe, eine Absenkung widerruft sie."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(80)
    coordinator.data = {
        "soc": 95,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50,
    }

    try:
        for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES):
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
        assert coordinator._max_soc_released_for_discharge is True

        client.write_register.reset_mock()
        await coordinator.async_set_max_soc(90)
        assert coordinator._max_soc_released_for_discharge is True
        assert coordinator.max_soc_clamped is False
        client.write_register.assert_not_awaited()

        await coordinator.async_set_max_soc(85)
        assert coordinator._max_soc_released_for_discharge is False
        assert coordinator.max_soc_clamped is True
        assert client.write_register.await_args_list == [
            call(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SETPOINT,
                device_id=100,
            ),
            call(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                value=0,
                device_id=100,
            ),
        ]
    finally:
        await coordinator.async_stop_sun_charge()


async def test_max_soc_release_latch_waits_for_successful_mode_reset(hass) -> None:
    """Ein fehlgeschlagener Modus-0-Write darf keine Freigabe vortäuschen."""
    client = _make_client()
    success = MagicMock()
    success.isError.return_value = False
    failure = MagicMock()
    failure.isError.return_value = True
    client.write_register = AsyncMock(side_effect=[success, success, failure, success])
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(80)
    grid_import_data = {
        "soc": 85,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50,
    }

    coordinator._high_sample_revision += 1
    await coordinator._async_enforce_grid_charge(grid_import_data)
    coordinator._high_sample_revision += 1
    await coordinator._async_enforce_grid_charge(grid_import_data)

    assert coordinator._max_soc_released_for_discharge is False
    assert coordinator.max_soc_clamped is True
    assert coordinator._sun_charge_reset_required is True

    # Die bestätigte Freigabe bleibt für den Write-Retry ohne neue Messung nutzbar.
    await coordinator._async_enforce_grid_charge(grid_import_data)

    assert coordinator._max_soc_released_for_discharge is True
    assert coordinator.max_soc_clamped is False
    assert coordinator._sun_charge_reset_required is False
    assert client.write_register.await_args_list == [
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SETPOINT,
            device_id=100,
        ),
        call(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=0,
            device_id=100,
        ),
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        ),
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        ),
    ]


async def test_enforce_grid_charge_max_soc_clamp_resets_grid_import_counter(
    hass,
) -> None:
    """Fällt der gemessene Netzbezug zwischen zwei Zyklen wieder unter die
    Schwelle, wird der Hysterese-Zähler zurückgesetzt statt weiterzuzählen -
    die Sperre bleibt bestehen, bis erneut zwei aufeinanderfolgende Zyklen
    mit ausreichend Netzbezug gemessen werden."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 85, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(80)

    grid_import_data = {
        "soc": 85,
        # Vorzeichenkonvention: positiv = Netzbezug (siehe const.py).
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50,
    }
    no_import_data = {"soc": 85, "smartmeter_power": 0}

    try:
        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge(grid_import_data)
        await asyncio.sleep(0.1)
        assert coordinator._max_soc_grid_import_wait_cycles == 1

        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge(no_import_data)
        await asyncio.sleep(0.1)
        assert coordinator._max_soc_grid_import_wait_cycles == 0
        assert coordinator.max_soc_clamped is True

        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge(grid_import_data)
        await asyncio.sleep(0.1)
        assert coordinator._max_soc_grid_import_wait_cycles == 1
        assert coordinator.max_soc_clamped is True
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_max_soc_clamp_ignores_missing_smartmeter_power(
    hass,
) -> None:
    """Fehlt data["smartmeter_power"] (z. B. SunSpec-Modus nicht erreichbar),
    bleibt die geräteunabhängige Max-SOC-Sperre unverändert unbegrenzt
    bestehen - kein Freigabe-Trigger ohne Messwert."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 85, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_max_soc(80)

    try:
        for _ in range(3):
            await coordinator._async_enforce_grid_charge({"soc": 85})
            await asyncio.sleep(0.1)

        assert coordinator.max_soc_clamped is True
        assert coordinator.sun_charge_active is True
        assert coordinator._max_soc_grid_import_wait_cycles == 0
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_max_soc_clamp_stays_within_charge_window(
    hass,
) -> None:
    """Wird der Ziel-SOC INNERHALB des Netzladung-Zeitfensters erreicht,
    bleibt Register 40051 (Steuermodus) auf Sollwertvorgabe und Register
    40049 auf 0 % gehalten - die Sperre ist an dieses Zeitfenster gebunden
    (_max_soc_hold_is_window_bound), siehe
    test_enforce_grid_charge_max_soc_clamp_releases_after_charge_window_ends
    für die Freigabe am Fensterende."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 90, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)
    await coordinator.async_set_timed_charge_enabled(True)

    try:
        with _patched_now(2):
            await coordinator._async_enforce_grid_charge({"soc": 90})
        await asyncio.sleep(0.1)

        assert coordinator.max_soc_clamped is True
        assert coordinator.sun_charge_active is True
        assert coordinator._max_soc_hold_is_window_bound is True
        assert coordinator._max_soc_released_for_discharge is False
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=0,
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


@pytest.mark.parametrize("window_kind", ["timed", "grid_serving"])
async def test_enforce_grid_charge_max_soc_clamp_releases_after_charge_window_ends(
    hass, window_kind: str
) -> None:
    """Wurde die Max-SOC-Sperre WÄHREND eines Ladezeitfensters
    ausgelöst, muss sie spätestens am Fensterende aktiv aufgehoben werden
    und ohne erneutes Laden in den Folgepolls aufgehoben bleiben. Nach einer
    Zielunterschreitung darf eine neue Überschreitung wieder klemmen."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 90, "ic_max_power_reference": 4600, "ic_timeout": 300}
    if window_kind == "timed":
        await coordinator.async_set_timed_charge_start(dt_time(1, 0))
        await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    else:
        await coordinator.async_set_grid_serving_start(dt_time(1, 0))
        await coordinator.async_set_grid_serving_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)
    if window_kind == "timed":
        await coordinator.async_set_timed_charge_enabled(True)
    else:
        await coordinator.async_set_grid_serving_enabled(True)

    try:
        with _patched_now(2):
            await coordinator._async_enforce_grid_charge({"soc": 90})
        await asyncio.sleep(0.1)
        assert coordinator._max_soc_hold_is_window_bound is True

        client.write_register.reset_mock()
        with _patched_now(6):  # nach Fensterende (Netzladung Ende = 5:00)
            for _ in range(5):
                await coordinator._async_enforce_grid_charge({"soc": 90})
        await asyncio.sleep(0.1)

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
        with _patched_now(6):
            await coordinator._async_enforce_grid_charge({"soc": 89})
            await coordinator._async_enforce_grid_charge({"soc": 91})

        assert coordinator._max_soc_released_for_discharge is False
        assert coordinator.max_soc_clamped is True
        assert client.write_register.await_args_list == [
            call(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SETPOINT,
                device_id=100,
            ),
            call(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                value=0,
                device_id=100,
            ),
        ]
    finally:
        await coordinator.async_stop_sun_charge()


# -- PV-Überschuss-Prüfung (zusätzlich zum Zeitfenster) ----------------------


async def test_enforce_grid_charge_does_not_start_with_pv_surplus_above_threshold(
    hass,
) -> None:
    """Auch innerhalb des Zeitfensters darf zeitgesteuertes Laden nicht
    starten, sobald am Smart Meter mehr PV-Überschuss als
    SMARTMETER_PV_SURPLUS_THRESHOLD_WATT über zwei HIGH-Messwerte bestätigt ist
    (negativer
    Anzeigewert = Überschuss aus der Dachphotovoltaik) - siehe
    anforderung.yaml, REQ-TIMED-SOC-CHARGE."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.data = {
        "soc": 10,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)

    with _patched_now(2):
        for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES):
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
        await coordinator.async_set_timed_charge_enabled(True)
        await asyncio.sleep(0.1)

    assert coordinator._timed_charge_active is False
    assert coordinator.sun_charge_active is False


async def test_enforce_grid_charge_stops_when_pv_surplus_exceeds_threshold_mid_window(
    hass,
) -> None:
    """Eine bereits laufende Netzladung wird beendet, sobald der PV-
    Überschuss während des Zeitfensters über den Schwellwert steigt - beim
    übernächsten Poll-Zyklus (Zyklen-Hysterese, PV_SURPLUS_HYSTERESIS_CYCLES),
    nicht erst am konfigurierten Fensterende."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": 0,
    }
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(2):
            await coordinator.async_set_timed_charge_enabled(True)
            await asyncio.sleep(0.1)
            assert coordinator.sun_charge_active is True

            # Simuliert den nächsten Poll-Zyklus (_async_update_data), bei
            # dem der Smart Meter nun PV-Überschuss über dem Schwellwert
            # meldet. Ein einzelner Zyklus reicht wegen der Hysterese noch
            # nicht, um die Netzladung zu beenden.
            coordinator.data["smartmeter_power"] = -(
                SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50
            )
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

            assert coordinator._timed_charge_active is True
            assert coordinator.sun_charge_active is True

            # Erst der zweite aufeinanderfolgende Zyklus mit PV-Überschuss
            # über dem Schwellwert bestätigt die Hysterese und beendet die
            # Netzladung.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

            assert coordinator._timed_charge_active is False
            assert coordinator.sun_charge_active is False
            client.write_register.assert_awaited_with(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SMARTMETER,
                device_id=100,
            )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_pv_surplus_hysteresis_resets_on_drop(
    hass,
) -> None:
    """Fällt der PV-Überschuss zwischen zwei Zyklen wieder auf/unter den
    Schwellwert, wird der Hysterese-Zähler zurückgesetzt statt weiterzuzählen
    - die Netzladung läuft weiter, bis erneut zwei aufeinanderfolgende Zyklen
    mit Überschuss über dem Schwellwert gemessen werden."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": 0,
    }
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(2):
            await coordinator.async_set_timed_charge_enabled(True)
            await asyncio.sleep(0.1)

            coordinator.data["smartmeter_power"] = -(
                SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50
            )
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator._timed_charge_pv_surplus_cycles == 1

            coordinator.data["smartmeter_power"] = 0
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator._timed_charge_pv_surplus_cycles == 0
            assert coordinator._timed_charge_active is True
            assert coordinator.sun_charge_active is True
    finally:
        await coordinator.async_stop_sun_charge()


@pytest.mark.parametrize(
    "smartmeter_power",
    [
        -SMARTMETER_PV_SURPLUS_THRESHOLD_WATT,  # genau auf dem Schwellwert (nicht <)
        0,
        500,  # Netzbezug statt PV-Überschuss
    ],
)
async def test_enforce_grid_charge_starts_at_or_below_pv_surplus_threshold(
    hass, smartmeter_power: float
) -> None:
    """Der Schwellwert greift erst bei Unterschreitung (<) - ein Wert genau
    auf dem Schwellwert sowie Netzbezug (positiver Anzeigewert) blockieren
    das zeitgesteuerte Laden nicht."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": smartmeter_power,
    }
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(2):
            await coordinator.async_set_timed_charge_enabled(True)
            await asyncio.sleep(0.1)

            assert coordinator._timed_charge_active is True
            assert coordinator.sun_charge_active is True
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_starts_when_smartmeter_power_missing(hass) -> None:
    """Fehlt der Smart-Meter-Wert (z. B. weil der SunSpec-Modus gerade nicht
    erreichbar ist), darf das zeitgesteuerte Laden dadurch nicht blockiert
    werden."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(2):
            await coordinator.async_set_timed_charge_enabled(True)
            await asyncio.sleep(0.1)

            assert coordinator._timed_charge_active is True
            assert coordinator.sun_charge_active is True
    finally:
        await coordinator.async_stop_sun_charge()


async def test_stop_sun_charge_initially_reconciles_then_is_noop(hass) -> None:
    """REQ-GRID-SERVING-CHARGE: Eine neue Coordinator-Instanz darf aus dem
    fehlenden Python-Task nicht auf den Gerätezustand schließen. Die erste
    inaktive Entscheidung bei beobachtetem Modus 1 schreibt Modus 0 genau
    einmal; danach ist derselbe Sollzustand ein No-Op und der HA-Cache zeigt
    die Quittung sofort."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "ic_control_mode": SUN_IC_CONTROL_MODE_SETPOINT,
        "ic_control_mode_text": "Sollwertvorgabe",
    }
    coordinator._high_data = dict(coordinator.data)
    coordinator._high_last_read = 123.0
    coordinator._last_observed_ic_control_mode = SUN_IC_CONTROL_MODE_SETPOINT

    await coordinator.async_stop_sun_charge()

    client.write_register.assert_awaited_once_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )
    assert coordinator._sun_charge_commanded_mode == SUN_IC_CONTROL_MODE_SMARTMETER
    assert coordinator.data["ic_control_mode"] == SUN_IC_CONTROL_MODE_SMARTMETER
    assert coordinator.data["ic_control_mode_text"] == "SmartMeter-Nullregelung"
    assert coordinator._high_data["ic_control_mode"] == SUN_IC_CONTROL_MODE_SMARTMETER
    assert coordinator._high_last_read is None

    client.write_register.reset_mock()
    await coordinator.async_stop_sun_charge()
    client.write_register.assert_not_awaited()


# -- SunSpec-Modus-Netzladung: Watt/Prozent-Konvertierung & Schreibintervall -


@pytest.mark.parametrize(
    ("power_watts", "max_power_reference", "expected_raw"),
    [
        (-3000, 4600, to_unsigned16(-6522)),  # Laden, ~-65.22%
        (4600, 4600, 10000),  # Entladen mit voller Referenzleistung -> +100%
        (
            -9200,
            4600,
            to_unsigned16(-10000),
        ),  # jenseits Referenzleistung -> -100% geklemmt
    ],
)
def test_watts_to_ic_setpoint_raw(
    hass, power_watts: int, max_power_reference: int, expected_raw: int
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator._ic_power_setpoint_sf_raw = to_unsigned16(-2)  # wellknown
    data = {"ic_max_power_reference": max_power_reference}
    assert coordinator._watts_to_ic_setpoint_raw(power_watts, data) == expected_raw


def test_watts_to_ic_setpoint_raw_raises_without_max_power_reference(hass) -> None:
    from homeassistant.exceptions import HomeAssistantError

    coordinator = _make_coordinator(hass, _make_client())

    with pytest.raises(HomeAssistantError):
        coordinator._watts_to_ic_setpoint_raw(-3000, {})


@pytest.mark.parametrize(
    ("ic_timeout", "expected_interval"),
    [
        (None, GRID_CHARGE_WRITE_INTERVAL),  # noch kein Timeout bekannt -> Fallback
        (300, GRID_CHARGE_WRITE_INTERVAL),  # Geräte-Default (modbus.pdf) -> gedeckelt
        (20, 10),  # Hälfte des gemeldeten Timeouts
        (4, SUN_IC_MIN_WRITE_INTERVAL),  # sehr kurzer Timeout -> Untergrenze
    ],
)
def test_sun_ic_write_interval(
    hass, ic_timeout: int | None, expected_interval: int
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    if ic_timeout is not None:
        coordinator.data = {"ic_timeout": ic_timeout}
    assert coordinator._sun_ic_write_interval() == expected_interval


# -- Netzdienliches Laden: Zeitfenster-Überlappung ---------------------------


@pytest.mark.parametrize(
    ("start_a", "end_a", "start_b", "end_b", "expected"),
    [
        (dt_time(1, 0), dt_time(5, 0), dt_time(6, 0), dt_time(7, 0), False),  # getrennt
        (
            dt_time(1, 0),
            dt_time(5, 0),
            dt_time(4, 0),
            dt_time(8, 0),
            True,
        ),  # überlappend
        (
            dt_time(1, 0),
            dt_time(5, 0),
            dt_time(5, 0),
            dt_time(6, 0),
            False,
        ),  # berühren sich (Ende exklusiv)
        (
            dt_time(1, 0),
            dt_time(5, 0),
            dt_time(2, 0),
            dt_time(3, 0),
            True,
        ),  # b liegt vollständig in a
        # Fenster a läuft über Mitternacht (23:00-05:00), b liegt im Nacht-Teil
        (dt_time(23, 0), dt_time(5, 0), dt_time(1, 0), dt_time(2, 0), True),
        # Fenster a läuft über Mitternacht, b liegt tagsüber -> keine Überlappung
        (dt_time(23, 0), dt_time(5, 0), dt_time(12, 0), dt_time(13, 0), False),
        # beide Fenster laufen über Mitternacht und überlappen sich im Abend-Teil
        (dt_time(22, 0), dt_time(2, 0), dt_time(23, 0), dt_time(3, 0), True),
        (
            dt_time(1, 0),
            dt_time(1, 0),
            dt_time(0, 0),
            dt_time(23, 59),
            False,
        ),  # a leer (Start==Ende)
    ],
)
def test_windows_overlap(
    start_a: dt_time,
    end_a: dt_time,
    start_b: dt_time,
    end_b: dt_time,
    expected: bool,
) -> None:
    assert windows_overlap(start_a, end_a, start_b, end_b) is expected
    # Symmetrisch: Reihenfolge der beiden Fenster darf keine Rolle spielen.
    assert windows_overlap(start_b, end_b, start_a, end_a) is expected


@pytest.mark.parametrize(
    ("start_a", "end_a", "start_b", "end_b"),
    [
        (None, dt_time(5, 0), dt_time(1, 0), dt_time(2, 0)),
        (dt_time(1, 0), None, dt_time(1, 0), dt_time(2, 0)),
        (dt_time(1, 0), dt_time(5, 0), None, dt_time(2, 0)),
        (dt_time(1, 0), dt_time(5, 0), dt_time(1, 0), None),
    ],
)
def test_windows_overlap_incomplete_window_never_overlaps(
    start_a, end_a, start_b, end_b
) -> None:
    assert windows_overlap(start_a, end_a, start_b, end_b) is False


def _overlap_notifications(hass) -> list[dict]:
    """Persistent Notifications mit "window_overlap" in der ID - siehe
    SaxPowerCoordinator._notify_time_window_overlap. persistent_notification
    legt dafür keine hass.states-Entity mehr an, sondern verwaltet die
    Notifications intern in hass.data[persistent_notification.DOMAIN]
    (siehe homeassistant.components.persistent_notification.async_create)."""
    notifications = hass.data.get(persistent_notification.DOMAIN, {})
    return [
        notification
        for notification_id, notification in notifications.items()
        if "window_overlap" in notification_id
    ]


async def test_set_timed_charge_start_clears_on_overlap_with_grid_serving_window(
    hass,
) -> None:
    """Der Anwender muss informiert werden, wenn er die Netzladezeiten so
    ändert, dass sie in den netzdienlichen Zeitraum fallen würden - siehe
    anforderung.yaml, REQ-GRID-SERVING-CHARGE. Statt die Änderung mit
    HomeAssistantError abzulehnen (altes Verhalten), zeigt der Coordinator
    eine Persistent Notification mit beiden Zeitfenstern/Monaten und leert
    die soeben geänderte Startzeit."""
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))

    # Verschiebt die Netzladung so, dass sie in den netzdienlichen Zeitraum
    # hineinreicht (neues Fenster 12:00-05:00, über Mitternacht laufend,
    # überschneidet sich mit 10:00-14:00 im Abschnitt 12:00-14:00).
    await coordinator.async_set_timed_charge_start(dt_time(12, 0))
    await hass.async_block_till_done()

    assert coordinator.timed_charge_start is None
    assert coordinator.timed_charge_end == dt_time(5, 0)
    notifications = _overlap_notifications(hass)
    assert len(notifications) == 1
    assert "10:00" in notifications[0]["message"]
    assert "12:00" in notifications[0]["message"]


async def test_set_grid_serving_start_clears_on_overlap_with_timed_charge_window(
    hass,
) -> None:
    """Umgekehrter Fall: Der Anwender wird auch beim Einrichten des
    netzdienlichen Ladens selbst informiert, wenn dessen Zeitfenster in den
    Netzladung-Zeitraum fallen würde."""
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))

    # Verschiebt das netzdienliche Fenster so, dass es in die Netzladung
    # hineinreicht (neues Fenster 3:00-14:00 überschneidet sich mit 1:00-5:00
    # im Abschnitt 3:00-5:00).
    await coordinator.async_set_grid_serving_start(dt_time(3, 0))
    await hass.async_block_till_done()

    assert coordinator.grid_serving_start is None
    assert coordinator.grid_serving_end == dt_time(14, 0)
    assert len(_overlap_notifications(hass)) == 1


async def test_set_timed_charge_end_clears_on_overlap(hass) -> None:
    """Die Überlappungsprüfung greift auch für die Endzeit, nicht nur für die
    Startzeit."""
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_grid_serving_start(dt_time(3, 0))
    await coordinator.async_set_grid_serving_end(dt_time(8, 0))
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(2, 0))

    # Neues Fenster 1:00-4:00 überschneidet sich mit 3:00-8:00.
    await coordinator.async_set_timed_charge_end(dt_time(4, 0))
    await hass.async_block_till_done()

    assert coordinator.timed_charge_start == dt_time(1, 0)
    assert coordinator.timed_charge_end is None
    assert len(_overlap_notifications(hass)) == 1


async def test_set_grid_serving_end_clears_on_overlap(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(8, 0))
    await coordinator.async_set_timed_charge_end(dt_time(10, 0))
    await coordinator.async_set_grid_serving_start(dt_time(6, 0))
    await coordinator.async_set_grid_serving_end(dt_time(6, 30))

    # Neues Fenster 6:00-9:00 überschneidet sich mit 8:00-10:00.
    await coordinator.async_set_grid_serving_end(dt_time(9, 0))
    await hass.async_block_till_done()

    assert coordinator.grid_serving_start == dt_time(6, 0)
    assert coordinator.grid_serving_end is None
    assert len(_overlap_notifications(hass)) == 1


async def test_empty_start_or_end_never_activates_feature(hass) -> None:
    """Eine leere (None) Start- oder Endzeit - egal ob durch das Löschen der
    Überlappungs-Benachrichtigung oder anderweitig entstanden - bewirkt
    immer, dass das jeweilige Feature nicht ausgeführt wird (siehe
    SaxPowerCoordinator._is_time_in_window)."""
    coordinator = _make_coordinator(hass, _make_client())
    assert coordinator._is_time_in_window(dt_time(12, 0), None, dt_time(14, 0)) is False
    assert coordinator._is_time_in_window(dt_time(12, 0), dt_time(10, 0), None) is False
    assert coordinator._is_time_in_window(dt_time(12, 0), None, None) is False


async def test_set_windows_with_non_overlapping_times_succeeds(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))

    assert coordinator.timed_charge_start == dt_time(1, 0)
    assert coordinator.timed_charge_end == dt_time(5, 0)
    assert coordinator.grid_serving_start == dt_time(10, 0)
    assert coordinator.grid_serving_end == dt_time(14, 0)


async def test_set_grid_serving_window_clears_on_genuine_overlap(hass) -> None:
    """async_set_grid_serving_window prüft wie die Einzel-Setter das
    tatsächliche Ziel-Fenster - eine echte Überschneidung wird weiterhin
    erkannt, führt aber (wie bei den Einzel-Settern) zu einer
    Benachrichtigung statt zu HomeAssistantError, und beide soeben
    übergebenen Werte werden geleert."""
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(12, 0))
    await coordinator.async_set_timed_charge_end(dt_time(14, 0))
    await coordinator.async_set_grid_serving_start(dt_time(15, 0))
    await coordinator.async_set_grid_serving_end(dt_time(20, 0))

    await coordinator.async_set_grid_serving_window(dt_time(13, 0), dt_time(16, 0))
    await hass.async_block_till_done()

    assert coordinator.grid_serving_start is None
    assert coordinator.grid_serving_end is None
    assert len(_overlap_notifications(hass)) == 1


async def test_set_grid_serving_window_succeeds_for_non_overlapping_target(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(12, 0))
    await coordinator.async_set_timed_charge_end(dt_time(14, 0))
    await coordinator.async_set_grid_serving_start(dt_time(15, 0))
    await coordinator.async_set_grid_serving_end(dt_time(20, 0))

    await coordinator.async_set_grid_serving_window(dt_time(8, 0), dt_time(11, 0))

    assert coordinator.grid_serving_start == dt_time(8, 0)
    assert coordinator.grid_serving_end == dt_time(11, 0)


async def test_set_grid_serving_window_avoids_stale_intermediate_false_positive(
    hass,
) -> None:
    """Regressionstest für den gemeldeten Bug: Verschiebt man das
    Zeitfenster des netzdienlichen Ladens über die einzelnen Start-/
    Ende-Entities (async_set_grid_serving_start gefolgt von
    async_set_grid_serving_end), kann ein rein durch die getrennte
    Bearbeitung entstehender Zwischenzustand (neuer Start + noch alter
    Ende-Wert) fälschlich als Überschneidung mit der Netzladung erkannt
    werden, obwohl weder das alte noch das neue Ziel-Fenster tatsächlich
    überlappen. async_set_grid_serving_window setzt beide Werte atomar und
    validiert nur das echte Ziel-Fenster, wodurch dieser Zwischenzustand gar
    nicht erst entsteht."""
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(12, 0))
    await coordinator.async_set_timed_charge_end(dt_time(14, 0))
    await coordinator.async_set_grid_serving_start(dt_time(15, 0))
    await coordinator.async_set_grid_serving_end(dt_time(20, 0))

    # Der Zwischenzustand (neuer Start 08:00 + noch nicht aktualisiertes
    # altes Ende 20:00) würde die Netzladung (12:00-14:00) überlappen und
    # von async_set_grid_serving_start allein als Überschneidung erkannt -
    # der Start wird dadurch geleert statt auf 08:00 übernommen.
    await coordinator.async_set_grid_serving_start(dt_time(8, 0))
    await hass.async_block_till_done()
    assert coordinator.grid_serving_start is None

    # Das tatsächliche Ziel-Fenster (08:00-11:00) überlappt die Netzladung
    # nicht und wird über den atomaren Setter akzeptiert.
    await coordinator.async_set_grid_serving_window(dt_time(8, 0), dt_time(11, 0))
    assert coordinator.grid_serving_start == dt_time(8, 0)
    assert coordinator.grid_serving_end == dt_time(11, 0)


async def test_set_timed_charge_window_clears_on_genuine_overlap(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))

    await coordinator.async_set_timed_charge_window(dt_time(2, 0), dt_time(11, 0))
    await hass.async_block_till_done()

    assert coordinator.timed_charge_start is None
    assert coordinator.timed_charge_end is None
    assert len(_overlap_notifications(hass)) == 1


async def test_set_timed_charge_window_succeeds_for_non_overlapping_target(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))

    await coordinator.async_set_timed_charge_window(dt_time(20, 0), dt_time(23, 0))

    assert coordinator.timed_charge_start == dt_time(20, 0)
    assert coordinator.timed_charge_end == dt_time(23, 0)


# -- Netzdienliches Laden: Ladeverhalten -------------------------------------


async def test_enforce_grid_charge_grid_serving_switches_to_setpoint_and_stops_charge(
    hass,
) -> None:
    """Schritt a: Erst wenn der Speicher selbst (über die geräteeigene
    SmartMeter-Nullregelung) so viele Zyklen in Folge wie
    PV_SURPLUS_HYSTERESIS_CYCLES bereits mit mindestens
    SMARTMETER_PV_SURPLUS_THRESHOLD_WATT lädt (negativer Anteil von
    data["storage_power_active"]), übernimmt netzdienliches Laden aktiv die
    Kontrolle: Wechsel in den Sollwertvorgabemodus UND Ladung sofort auf
    0 % gestoppt, in einem Aufruf (async_start_sun_charge(0)), danach
    zusätzlich zweimal warten (_grid_serving_wait_cycles). Ein einzelner
    Zyklus reicht wegen der Hysterese noch nicht aus."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            await asyncio.sleep(0.1)

            assert coordinator.grid_serving_active is False
            assert coordinator.sun_charge_active is False
            assert coordinator._grid_serving_charge_confirm_cycles == 1

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
        await asyncio.sleep(0.1)

        assert coordinator.grid_serving_active is True
        assert coordinator._timed_charge_active is False
        assert coordinator.sun_charge_active is True
        assert coordinator._grid_serving_wait_cycles == PV_SURPLUS_HYSTERESIS_CYCLES
        assert coordinator._grid_serving_charge_confirm_cycles == 0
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


@pytest.mark.parametrize("deactivation", ["switch", "month", "window", "forecast"])
async def test_grid_serving_deactivation_restores_smartmeter_after_task_stopped(
    hass, deactivation: str
) -> None:
    """REQ-GRID-SERVING-CHARGE: Verliert eine laufende Ladepause durch
    Schalter, Monat oder Zeitfenster ihre Berechtigung, muss Register 40051
    auch dann aktiv auf Nullregelung wechseln, wenn der periodische
    Schreib-Task bereits beendet ist."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10))
    await coordinator.async_set_grid_serving_end(dt_time(14))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(12, month=1):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator.grid_serving_active is True

            task = coordinator._sun_charge_task
            assert coordinator._grid_serving_wait_cycles == PV_SURPLUS_HYSTERESIS_CYCLES
            assert task is not None
            task.cancel()
            with pytest.raises(asyncio.CancelledError):
                await task
            assert coordinator.sun_charge_active is False
            client.write_register.reset_mock()

            if deactivation == "switch":
                await coordinator.async_set_grid_serving_enabled(False)
            elif deactivation == "month":
                await coordinator.async_set_grid_serving_month(1, False)
                await coordinator._month_control_task
            elif deactivation == "window":
                await coordinator.async_set_grid_serving_window(
                    dt_time(14), dt_time(16)
                )
            else:
                hass.states.async_set(
                    "sensor.pv_prognose_heute",
                    "4",
                    {"unit_of_measurement": "kWh"},
                )
                coordinator.options = {
                    CONF_GRID_SERVING_PV_FORECAST_SENSOR: "sensor.pv_prognose_heute"
                }
                await coordinator.async_set_grid_serving_forecast_threshold_kwh(8)

        assert coordinator.grid_serving_active is False
        assert coordinator._grid_serving_setpoint_active is False
        assert coordinator._grid_serving_wait_cycles == 0
        assert coordinator.sun_charge_active is False
        client.write_register.assert_awaited_once_with(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_grid_serving_deactivation_wins_over_concurrent_activation(hass) -> None:
    """REQ-GRID-SERVING-CHARGE: Eine bereits laufende Poll-Auswertung darf
    die SunSpec-Sollwertvorgabe nicht nach einer neueren Deaktivierung wieder
    einschalten. Status und Register 40051 müssen dieselbe Entscheidung
    abbilden."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    coordinator._grid_serving_enabled = True
    coordinator._grid_serving_start = dt_time(10)
    coordinator._grid_serving_end = dt_time(14)
    coordinator._max_soc = 90

    start_entered = asyncio.Event()
    allow_start = asyncio.Event()
    original_start = coordinator.async_start_sun_charge

    async def delayed_start(power: int) -> None:
        start_entered.set()
        await allow_start.wait()
        await original_start(power)

    try:
        with (
            _patched_now(12),
            patch.object(coordinator, "async_start_sun_charge", delayed_start),
        ):
            # Erster Zyklus füllt nur die Hysterese; der zweite will die
            # Ladepause einschalten und wird direkt vor dem Registerpfad
            # kontrolliert angehalten.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            coordinator._high_sample_revision += 1
            activation = asyncio.create_task(
                coordinator._async_enforce_grid_charge(coordinator.data)
            )
            await start_entered.wait()

            deactivation = asyncio.create_task(
                coordinator.async_set_grid_serving_enabled(False)
            )
            await asyncio.sleep(0)
            allow_start.set()
            await asyncio.gather(activation, deactivation)
            await asyncio.sleep(0.1)

        assert coordinator.grid_serving_enabled is False
        assert coordinator.grid_serving_active is False
        assert coordinator.data["grid_serving_pause_status"] == "Inaktiv"
        assert coordinator.sun_charge_active is False
        assert client.write_register.await_args_list[-1].kwargs == {
            "address": REG_SUN_IC_CONTROL_MODE,
            "value": SUN_IC_CONTROL_MODE_SMARTMETER,
            "device_id": 100,
        }
    finally:
        allow_start.set()
        await coordinator.async_stop_sun_charge()


@pytest.mark.parametrize("event", ["price_plan", "setting"])
async def test_enforce_grid_charge_grid_serving_holds_during_wait_cycles(
    hass, event: str
) -> None:
    """REQ-GRID-SERVING-CHARGE: Wartezeit und Schritt b brauchen neue Messungen.

    Die Aktivierung und beide Warte-Messwerte dürfen auch bei erneuten
    Preisplan-/Einstellungsereignissen keine Freigabebestätigung liefern.
    """
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    async def apply_events(expected_wait_cycles: int) -> None:
        for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES):
            if event == "price_plan":
                await coordinator.async_apply_price_plan()
            else:
                await coordinator.async_set_grid_serving_end(dt_time(14))
            assert coordinator._grid_serving_wait_cycles == expected_wait_cycles
            assert coordinator._grid_serving_release_confirm_cycles == 0
            assert coordinator.grid_serving_active is True

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            # Schritt a braucht selbst PV_SURPLUS_HYSTERESIS_CYCLES
            # aufeinanderfolgende Zyklen mit ausreichender SAX-Ladeleistung,
            # bevor der Sollwertvorgabemodus überhaupt aktiv wird.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator._grid_serving_setpoint_active is True
            assert coordinator._grid_serving_wait_cycles == PV_SURPLUS_HYSTERESIS_CYCLES

            # Netzeinspeisung fällt bereits während der Wartezeit unter den
            # Schwellwert - darf noch nicht zur Rückkehr in die
            # Nullregelung führen.
            coordinator.data["smartmeter_power"] = 0
            await apply_events(PV_SURPLUS_HYSTERESIS_CYCLES)

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._grid_serving_wait_cycles == 1
            assert coordinator.grid_serving_active is True
            assert coordinator.sun_charge_active is True
            await apply_events(1)

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._grid_serving_wait_cycles == 0
            assert coordinator.grid_serving_active is True
            assert coordinator.sun_charge_active is True
            await apply_events(0)

            # Erst jetzt wertet Schritt b die Netzeinspeisung wieder aus -
            # auch dort greift dieselbe Zyklen-Hysterese, ein einzelner
            # Aufruf unter dem Schwellwert reicht noch nicht.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator.grid_serving_active is True
            assert coordinator.sun_charge_active is True
            assert coordinator._grid_serving_release_confirm_cycles == 1

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator.grid_serving_active is False
            assert coordinator.sun_charge_active is False
    finally:
        await coordinator.async_stop_sun_charge()


@pytest.mark.parametrize("retry_same_sample", [False, True])
async def test_enforce_grid_charge_grid_serving_import_protection_overrides_wait_cycles(
    hass, retry_same_sample: bool
) -> None:
    """Schritt a.1 (Netzbezugs-Schutz): Tritt während der Wartezyklen nach
    Schritt a tatsächlicher Netzbezug (positiver smartmeter_power) über
    SMARTMETER_PV_SURPLUS_THRESHOLD_WATT für PV_SURPLUS_HYSTERESIS_CYCLES
    aufeinanderfolgende Zyklen auf, bricht das die Wartezyklen-
    Unterdrückung und schaltet sofort zurück in die SmartMeter-
    Nullregelung, damit der Speicher smartmeter-gesteuert entladen kann
    statt Netzbezug entstehen zu lassen. Ein einzelner Zyklus reicht wegen
    der Hysterese noch nicht aus. Sobald der Netzbezug wieder abklingt,
    wertet die Zustandsmaschine ab dem nächsten Zyklus wieder regulär ab
    Schritt a - bei weiterhin hoher SAX-Ladeleistung greift Schritt a nach
    erneuten PV_SURPLUS_HYSTERESIS_CYCLES Zyklen wieder ein ("ursprüngliche
    Regelung greift wieder")."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator._grid_serving_setpoint_active is True
            assert coordinator._grid_serving_wait_cycles == PV_SURPLUS_HYSTERESIS_CYCLES

            # Während der Wartezyklen entsteht tatsächlicher Netzbezug.
            coordinator.data["smartmeter_power"] = (
                SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 1
            )

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._grid_serving_wait_cycles == 1
            assert coordinator.grid_serving_active is True
            assert coordinator.sun_charge_active is True

            coordinator._high_sample_revision += 1
            if retry_same_sample:
                # Ein fehlgeschlagener Gerätezugriff lässt den Netzbezug
                # bestätigt; sein Schutz muss ohne neue Messung erneut greifen.
                with (
                    patch.object(
                        coordinator,
                        "async_stop_sun_charge",
                        side_effect=HomeAssistantError("Gerät vorübergehend offline"),
                    ),
                    pytest.raises(HomeAssistantError),
                ):
                    await coordinator._async_enforce_grid_charge(coordinator.data)
                assert coordinator._grid_serving_wait_cycles == 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator.grid_serving_active is False
            assert coordinator.sun_charge_active is False
            assert coordinator._grid_serving_setpoint_active is False
            assert coordinator._grid_serving_wait_cycles == 0
            client.write_register.assert_awaited_with(
                address=REG_SUN_IC_CONTROL_MODE,
                value=SUN_IC_CONTROL_MODE_SMARTMETER,
                device_id=100,
            )

            # Netzbezug klingt ab - die ursprüngliche Regelung (Schritt a)
            # greift wieder, sobald der Speicher erneut über den
            # Schwellwert lädt.
            coordinator.data["smartmeter_power"] = -(
                SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300
            )
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator._grid_serving_setpoint_active is False

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator._grid_serving_setpoint_active is True
            assert coordinator.sun_charge_active is True
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_grid_serving_stays_stopped_while_feed_in_high(
    hass,
) -> None:
    """Solange die Netzeinspeisung nach Ablauf der Wartezyklen weiterhin
    mindestens beim Schwellwert liegt, bleibt die Ladung bewusst bei 0 %
    gehalten - der Speicher lädt erst wieder, sobald ein Zeitpunkt mit
    gefallener Einspeisung erreicht ist, statt (wie vor dieser Änderung)
    fortlaufend mit dem gemessenen Überschuss weiterzuladen."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        # Vorzeichenkonvention: negativ = Einspeisung - bleibt über den
        # gesamten Test hinweg hoch, damit Schritt b nie freigibt.
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            # Zweiter Zyklus bestätigt Schritt a (Zyklen-Hysterese) und
            # löst den Sollwertvorgabemodus tatsächlich aus.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            write_count_after_trigger = client.write_register.await_count

            for _ in range(3):
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

            assert coordinator.grid_serving_active is True
            assert coordinator.sun_charge_active is True
            # Solange sich am Zustand nichts ändert, schreibt Schritt b
            # selbst nichts erneut - nur der ohnehin laufende periodische
            # Refresh (weit außerhalb der 0.1s Sleep-Zeit hier) würde den
            # gehaltenen 0-%-Sollwert erneut schreiben.
            assert client.write_register.await_count == write_count_after_trigger
            client.write_register.assert_any_await(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                value=0,
                device_id=100,
            )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_grid_serving_restarts_dead_write_task_while_holding(
    hass,
) -> None:
    """Regressionstest: Stirbt der periodische Schreib-Task
    (_sun_charge_task) unerwartet, während netzdienliches Laden aktiv den
    0-%-Sollwert hält (self._grid_serving_setpoint_active True) - z. B. weil
    ein einzelner transienter Modbus-Fehler in _async_sun_charge_loop den
    Task beendet, statt ihn zu retryen -, muss der nächste Aufruf von
    _async_enforce_grid_charge den Task neu starten, solange weder Schritt
    a.1 (Netzbezug) noch Schritt b (gefallene Einspeisung) zurückschalten.

    Ursprünglich gemeldeter Bug: Ohne den erneuten async_start_sun_charge(0)
    -Aufruf in _async_step_grid_serving (Wartezyklen- UND Halte-Zweig) blieb
    self._grid_serving_setpoint_active dauerhaft True (Sensor "Netzdienliches
    Laden aktiv" zeigte weiterhin "aktiv"), während Register 40049/40051
    nach dem toten Task nie wieder neu geschrieben wurden - das Gerät fiel
    nach seinem eigenen Timeout (Register 40050, max. 300 s) unbeaufsichtigt
    in die SmartMeter-Nullregelung zurück und begann unbemerkt wieder mit
    PV-Überschuss zu laden, obwohl netzdienliches Laden laut Software noch
    aktiv eingriff."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        # Vorzeichenkonvention: negativ = Einspeisung - bleibt hoch (kein
        # Netzbezug -> a.1 löst nicht aus, keine gefallene Einspeisung ->
        # Schritt b gibt nicht frei), der Speicher soll durchgehend
        # gehalten werden.
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

            assert coordinator._grid_serving_setpoint_active is True
            assert coordinator.sun_charge_active is True

            # Simuliert den unkontrollierten Absturz des Schreib-Tasks
            # (dasselbe Endergebnis wie ein re-raise nach einem transienten
            # Modbus-Fehler in _async_sun_charge_loop) - OHNE über
            # async_stop_sun_charge() zu laufen, damit
            # _grid_serving_setpoint_active unverändert True bleibt.
            coordinator._sun_charge_task.cancel()
            try:
                await coordinator._sun_charge_task
            except asyncio.CancelledError:
                pass
            assert coordinator.sun_charge_active is False

            # Wartezyklen aus Schritt a sind noch nicht abgelaufen - auch
            # dieser Zweig muss selbstheilend neu starten.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator._grid_serving_setpoint_active is True
            assert coordinator.sun_charge_active is True

            # Wartezyklen ablaufen lassen, Task erneut sterben lassen, damit
            # auch der Halte-Zweig (nach Ablauf der Wartezyklen) geprüft ist.
            for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES):
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator._grid_serving_wait_cycles == 0

            coordinator._sun_charge_task.cancel()
            try:
                await coordinator._sun_charge_task
            except asyncio.CancelledError:
                pass
            assert coordinator.sun_charge_active is False

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

        assert coordinator.grid_serving_active is True
        assert coordinator._grid_serving_setpoint_active is True
        assert coordinator.sun_charge_active is True
    finally:
        await coordinator.async_stop_sun_charge()


@pytest.mark.parametrize("failure_step", ["mode", "setpoint"])
async def test_grid_serving_recovers_held_pause_after_actual_writer_failure(
    hass, failure_step: str
) -> None:
    """REQ-GRID-SERVING-CHARGE: a write failure cannot authorize fresh PV charging."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator._max_soc = 90
    coordinator._grid_serving_enabled = True
    coordinator._grid_serving_start = dt_time(10)
    coordinator._grid_serving_end = dt_time(14)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": -500,
        "storage_power_active": -100,
    }

    try:
        with _patched_now(12):
            for _ in range(PV_SURPLUS_HYSTERESIS_CYCLES):
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.grid_serving_active
            coordinator.data["storage_power_active"] = 0
            await coordinator._async_cancel_sun_charge_task()
            error = ModbusException("Temporärer Schreibfehler")
            success = client.write_register.return_value
            client.write_register.side_effect = (
                [error] if failure_step == "mode" else [success, error, success]
            )
            with patch.object(coordinator, "_sun_ic_write_interval", return_value=0):
                coordinator._sun_charge_task = asyncio.create_task(
                    coordinator._async_sun_charge_loop()
                )
                with pytest.raises(HomeAssistantError):
                    await coordinator._sun_charge_task

            assert not coordinator.grid_serving_active
            assert not coordinator.sun_charge_active
            client.write_register.side_effect = ModbusException(
                "Erneuter Schreibfehler"
            )
            expire_sun_comm_backoff(coordinator)
            with pytest.raises(HomeAssistantError):
                await coordinator._async_enforce_grid_charge(coordinator.data)
            assert not coordinator.grid_serving_active
            assert not coordinator.sun_charge_active
            client.write_register.side_effect = None
            client.write_register.reset_mock()
            coordinator._high_sample_revision += 1
            expire_sun_comm_backoff(coordinator)

            await coordinator._async_enforce_grid_charge(coordinator.data)

            assert coordinator.grid_serving_active
            assert coordinator.sun_charge_active
            assert coordinator._sun_charge_power == 0
            assert client.write_register.await_args_list == [
                call(
                    address=REG_SUN_IC_CONTROL_MODE,
                    value=SUN_IC_CONTROL_MODE_SETPOINT,
                    device_id=100,
                ),
                call(address=REG_SUN_IC_POWER_SETPOINT_PCT, value=0, device_id=100),
            ]

            await coordinator.async_set_grid_serving_enabled(False)
            assert not coordinator._grid_serving_setpoint_active
            assert not coordinator.sun_charge_active
    finally:
        await coordinator.async_shutdown()


async def test_enforce_grid_charge_grid_serving_reverts_to_nullregelung_below_threshold(
    hass,
) -> None:
    """Schritt b: Ist der Sollwertvorgabemodus aktiv (Wartezyklen bereits
    abgelaufen) und fällt die Netzeinspeisung so viele Zyklen in Folge wie
    PV_SURPLUS_HYSTERESIS_CYCLES vorgibt unter den Schwellwert, wird der
    Speicher aktiv zurück in die SmartMeter-Nullregelung gesetzt."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        # Vorzeichenkonvention: negativ = Einspeisung. Knapp unter dem
        # Schwellwert exportiert (-49 statt -50), also gerade noch im
        # Freigabebereich (> -Schwellwert).
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT - 1),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator._grid_serving_setpoint_active = True
            coordinator._grid_serving_wait_cycles = 0
            await coordinator.async_start_sun_charge(0)
            await asyncio.sleep(0.1)

            # Ein einzelner Zyklus unter dem Schwellwert reicht wegen der
            # Hysterese noch nicht aus.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)
            assert coordinator.grid_serving_active is True
            assert coordinator.sun_charge_active is True

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

        assert coordinator.grid_serving_active is False
        assert coordinator.sun_charge_active is False
        assert coordinator._grid_serving_setpoint_active is False
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_grid_serving_inactive_without_sax_charge_power(
    hass,
) -> None:
    """Netzdienliches Laden darf innerhalb seines Zeitfensters nicht in den
    Sollwertvorgabemodus wechseln, solange der Speicher selbst (SmartMeter-
    Nullregelung) noch nicht mit mindestens dem Schwellwert lädt."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT - 1),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    with _patched_now(12):
        coordinator._high_sample_revision += 1
        await coordinator.async_set_grid_serving_enabled(True)
        await asyncio.sleep(0.1)

    assert coordinator.grid_serving_active is False
    assert coordinator.sun_charge_active is False


async def test_enforce_grid_charge_grid_serving_inactive_when_storage_power_missing(
    hass,
) -> None:
    """Ohne bekannte tatsächliche Ladeleistung des SAX (z. B. weil der
    SunSpec-Modus gerade nicht erreichbar ist) kann Schritt a nicht
    auslösen - der Speicher bleibt in der SmartMeter-Nullregelung."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300,
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    with _patched_now(12):
        coordinator._high_sample_revision += 1
        await coordinator.async_set_grid_serving_enabled(True)
        await asyncio.sleep(0.1)

    assert coordinator.grid_serving_active is False
    assert coordinator.sun_charge_active is False


async def test_enforce_grid_charge_grid_serving_holds_when_feed_in_unknown(
    hass,
) -> None:
    """Ist der Sollwertvorgabemodus bereits aktiv und fehlt anschließend der
    Smart-Meter-Messwert (z. B. SunSpec-Modus vorübergehend nicht
    erreichbar), darf Schritt b nicht ungeprüft in die Nullregelung
    zurückschalten - ohne bekannten Wert bleibt die Ladung gehalten."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
            coordinator._grid_serving_setpoint_active = True
            coordinator._grid_serving_wait_cycles = 0
            await coordinator.async_start_sun_charge(0)
            await asyncio.sleep(0.1)

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            await asyncio.sleep(0.1)

        assert coordinator.grid_serving_active is True
        assert coordinator.sun_charge_active is True
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_grid_serving_inactive_outside_window(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    with _patched_now(20):
        coordinator._high_sample_revision += 1
        await coordinator.async_set_grid_serving_enabled(True)
        await asyncio.sleep(0.1)

    assert coordinator.grid_serving_active is False
    assert coordinator.sun_charge_active is False


async def test_enforce_grid_charge_grid_serving_inactive_when_disabled(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)
    # grid_serving_enabled bleibt False (Default)

    with _patched_now(12):
        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge(coordinator.data)

    assert coordinator.grid_serving_active is False
    assert coordinator.sun_charge_active is False


async def test_enforce_grid_charge_max_soc_lock_takes_priority_over_grid_serving(
    hass,
) -> None:
    """Die Max-SOC-Sperre hat auch gegenüber netzdienlichem Laden Vorrang -
    "Auch der angegebene SOC muss berücksichtigt werden"."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 95,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(10, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator.async_set_grid_serving_enabled(True)
        await asyncio.sleep(0.1)

        assert coordinator.max_soc_clamped is True
        assert coordinator.grid_serving_active is False
        client.write_register.assert_awaited_with(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            value=0,
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_grid_serving_releases_max_soc_task_when_target_is_raised(hass) -> None:
    """REQ-GRID-SERVING-CHARGE: Wird das Max-SOC im Ladepausenfenster
    angehoben, darf dessen alter 0-%-Task nicht ohne aktiven Eigentümer
    weiterlaufen. Schritt a muss aus echter SmartMeter-Nullregelung starten."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 90,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": 0,
        "storage_power_active": 0,
    }
    coordinator._grid_serving_enabled = True
    coordinator._grid_serving_start = dt_time(10)
    coordinator._grid_serving_end = dt_time(14)
    coordinator._max_soc = 90

    try:
        with _patched_now(12):
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.max_soc_clamped is True
            assert coordinator.sun_charge_active is True

            client.write_register.reset_mock()
            await coordinator.async_set_max_soc(95)

        assert coordinator.max_soc_clamped is False
        assert coordinator.grid_serving_active is False
        assert coordinator._grid_serving_setpoint_active is False
        assert coordinator.sun_charge_active is False
        client.write_register.assert_awaited_once_with(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_grid_serving_releases_max_soc_task_when_calibration_starts(
    hass,
) -> None:
    """REQ-PERIODIC-FULL-CALIBRATION/REQ-GRID-SERVING-CHARGE: Auch das
    automatische Anheben des effektiven Max-SOC auf 100 % muss den alten
    0-%-Task freigeben, bevor die Ladepause neue SAX-Ladung erkennen kann."""
    client = _make_client()
    coordinator = _make_coordinator(hass, client)
    now = datetime(2026, 8, 24, 12, 0, tzinfo=UTC)
    coordinator.data = {
        "soc": 80,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": 0,
        "storage_power_active": 0,
    }
    coordinator._grid_serving_enabled = True
    coordinator._grid_serving_start = dt_time(10)
    coordinator._grid_serving_end = dt_time(14)
    coordinator._max_soc = 80
    coordinator._cell_calibration_state = CalibrationState(
        now - CELL_CALIBRATION_INTERVAL,
        was_full=False,
    )

    try:
        with (
            _patched_now(12, month=8),
            patch(
                "custom_components.sax_power.coordinator.dt_util.utcnow",
                return_value=now - timedelta(days=1),
            ) as utcnow,
        ):
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert coordinator.max_soc_clamped is True
            assert coordinator.sun_charge_active is True

            client.write_register.reset_mock()
            utcnow.return_value = now
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)

        assert coordinator.cell_calibration_active is True
        assert coordinator.effective_max_soc == MAX_SOC
        assert coordinator.max_soc_clamped is False
        assert coordinator.grid_serving_active is False
        assert coordinator._grid_serving_setpoint_active is False
        assert coordinator.sun_charge_active is False
        client.write_register.assert_awaited_once_with(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SMARTMETER,
            device_id=100,
        )
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_timed_charge_and_grid_serving_are_mutually_exclusive(
    hass,
) -> None:
    """Selbst wenn beide Zeitfenster (z. B. durch einen über ein Update
    restaurierten Altzustand, unter Umgehung der Setter-Validierung)
    überlappend gespeichert sind, können zeitgesteuertes und netzdienliches
    Laden nie gleichzeitig aktiv werden: grid_serving_eligible verlangt
    explizit "not timed_should_charge" (siehe _async_enforce_grid_charge) -
    solange zeitgesteuertes Laden mit den gegebenen Bedingungen (kein
    bestätigter PV-Überschuss) aktiv ist, kann netzdienliches Laden für
    denselben Zyklus nicht greifen; erst wenn PV-Überschuss über
    PV_SURPLUS_HYSTERESIS_CYCLES aufeinanderfolgende Zyklen bestätigt ist,
    wird zeitgesteuertes Laden selbst inaktiv, und erst danach kann
    netzdienliches Laden - nach seiner eigenen, ebenso vielzyklischen
    Bestätigung ausreichender tatsächlicher SAX-Ladeleistung - übernehmen."""
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 50, "ic_max_power_reference": 4600, "ic_timeout": 300}
    # Überlappende Fenster direkt gesetzt (umgeht die Setter-Validierung).
    coordinator._timed_charge_start = dt_time(10, 0)
    coordinator._timed_charge_end = dt_time(14, 0)
    coordinator._timed_charge_enabled = True
    coordinator._grid_serving_start = dt_time(10, 0)
    coordinator._grid_serving_end = dt_time(14, 0)
    coordinator._grid_serving_enabled = True
    await coordinator.async_set_max_soc(90)

    grid_serving_data = {
        **coordinator.data,
        # Vorzeichenkonvention: negativ = Einspeisung/PV-Überschuss - löst
        # den PV-Überschuss-Abbruch des zeitgesteuerten Ladens unten aus.
        "smartmeter_power": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300),
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }

    try:
        with _patched_now(12):
            # Kein PV-Überschuss -> nur zeitgesteuertes Laden kann greifen.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(
                {**coordinator.data, "smartmeter_power": 0}
            )
            await asyncio.sleep(0.1)
            assert coordinator._timed_charge_active is True
            assert coordinator.grid_serving_active is False

            # Erster Zyklus mit PV-Überschuss reicht wegen der
            # Zyklen-Hysterese noch nicht, um zeitgesteuertes Laden zu
            # beenden.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(grid_serving_data)
            await asyncio.sleep(0.1)
            assert coordinator._timed_charge_active is True
            assert coordinator.grid_serving_active is False

            # Zweiter aufeinanderfolgender Zyklus bestätigt den
            # PV-Überschuss: zeitgesteuertes Laden wird inaktiv, und
            # netzdienliches Laden beginnt selbst mit Schritt a seine
            # eigene Hysterese (noch nicht bestätigt).
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(grid_serving_data)
            await asyncio.sleep(0.1)
            assert coordinator._timed_charge_active is False
            assert coordinator.grid_serving_active is False

            # Zweiter aufeinanderfolgender Zyklus mit ausreichender
            # SAX-Ladeleistung bestätigt Schritt a - netzdienliches Laden
            # übernimmt aktiv.
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(grid_serving_data)
            await asyncio.sleep(0.1)
            assert coordinator._timed_charge_active is False
            assert coordinator.grid_serving_active is True
    finally:
        await coordinator.async_stop_sun_charge()


# -- Aktive Monate: Zustand und Enforcement ----------------------------------


def test_months_default_to_all_months(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    assert coordinator.timed_charge_months == frozenset(ALL_MONTHS)
    assert coordinator.grid_serving_months == frozenset(ALL_MONTHS)


async def test_set_timed_charge_month_toggles_membership(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_month(5, False)
    assert 5 not in coordinator.timed_charge_months
    assert coordinator.timed_charge_months == frozenset(ALL_MONTHS - {5})

    await coordinator.async_set_timed_charge_month(5, True)
    assert coordinator.timed_charge_months == frozenset(ALL_MONTHS)


async def test_set_grid_serving_month_toggles_membership(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_grid_serving_month(11, False)
    assert coordinator.grid_serving_months == frozenset(ALL_MONTHS - {11})


async def test_enforce_grid_charge_timed_charge_inactive_outside_active_month(
    hass,
) -> None:
    """ "Netzladung im November, Dezember und Januar zwischen 1 und 5 Uhr" -
    außerhalb der ausgewählten Monate darf trotz passendem Zeitfenster nicht
    geladen werden."""
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)
    for month in (11, 12, 1):
        await coordinator.async_set_timed_charge_month(month, True)
    for month in set(ALL_MONTHS) - {11, 12, 1}:
        await coordinator.async_set_timed_charge_month(month, False)
    await coordinator.async_set_timed_charge_enabled(True)

    # Im Zeitfenster (2 Uhr), aber im Juli - nicht in den aktiven Monaten.
    with _patched_now(2, month=7):
        await coordinator._async_enforce_grid_charge(
            {"soc": 10, "ic_max_power_reference": 4600, "ic_timeout": 300}
        )
    assert coordinator._timed_charge_active is False
    assert coordinator.sun_charge_active is False


async def test_enforce_grid_charge_timed_charge_active_in_active_month(hass) -> None:
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {"soc": 10, "ic_max_power_reference": 4600, "ic_timeout": 300}
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)
    for month in set(ALL_MONTHS) - {11, 12, 1}:
        await coordinator.async_set_timed_charge_month(month, False)
    await coordinator._month_control_task
    await coordinator.async_set_timed_charge_enabled(True)

    try:
        # Im Zeitfenster (2 Uhr) UND im Dezember - einer der aktiven Monate.
        with _patched_now(2, month=12):
            await coordinator._async_enforce_grid_charge(coordinator.data)
        await asyncio.sleep(0.1)

        assert coordinator._timed_charge_active is True
        assert coordinator.sun_charge_active is True
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_grid_serving_respects_active_months(hass) -> None:
    """ "Netzdienliches Laden in Mai, Juni, Juli und August zwischen 11 und 14
    Uhr" - außerhalb dieser Monate darf trotz PV-Überschuss und passendem
    Zeitfenster nicht geladen werden."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(11, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)
    for month in set(ALL_MONTHS) - {5, 6, 7, 8}:
        await coordinator.async_set_grid_serving_month(month, False)
    coordinator._high_sample_revision += 1
    await coordinator.async_set_grid_serving_enabled(True)

    # Im Zeitfenster (12 Uhr), aber im Oktober - nicht in den aktiven Monaten.
    with _patched_now(12, month=10):
        coordinator._high_sample_revision += 1
        await coordinator._async_enforce_grid_charge(coordinator.data)
    assert coordinator.grid_serving_active is False
    assert coordinator.sun_charge_active is False


async def test_enforce_grid_charge_grid_serving_active_in_selected_month(hass) -> None:
    client = _make_client()
    write_result = MagicMock()
    write_result.isError.return_value = False
    client.write_register = AsyncMock(return_value=write_result)

    coordinator = _make_coordinator(hass, client)
    coordinator.data = {
        "soc": 50,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "smartmeter_power": SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 300,
        "storage_power_active": -(SMARTMETER_PV_SURPLUS_THRESHOLD_WATT + 50),
    }
    await coordinator.async_set_grid_serving_start(dt_time(11, 0))
    await coordinator.async_set_grid_serving_end(dt_time(14, 0))
    await coordinator.async_set_max_soc(90)
    for month in set(ALL_MONTHS) - {5, 6, 7, 8}:
        await coordinator.async_set_grid_serving_month(month, False)
    await coordinator._month_control_task
    coordinator._high_sample_revision += 1
    await coordinator.async_set_grid_serving_enabled(True)

    try:
        with _patched_now(12, month=7):
            # Zwei aufeinanderfolgende Zyklen wegen der Zyklen-Hysterese
            # von Schritt a (PV_SURPLUS_HYSTERESIS_CYCLES).
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
        await asyncio.sleep(0.1)

        assert coordinator.grid_serving_active is True
        assert coordinator.sun_charge_active is True
    finally:
        await coordinator.async_stop_sun_charge()


async def test_enforce_grid_charge_inactive_when_all_months_deselected(hass) -> None:
    """Sind für ein Feature gar keine Monate ausgewählt, ist es ganzjährig
    inaktiv - analog zu einem leeren Zeitfenster."""
    coordinator = _make_coordinator(hass, _make_client())
    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    await coordinator.async_set_max_soc(90)
    for month in ALL_MONTHS:
        await coordinator.async_set_timed_charge_month(month, False)
    await coordinator.async_set_timed_charge_enabled(True)

    assert coordinator.timed_charge_months == frozenset()
    with _patched_now(2, month=1):
        await coordinator._async_enforce_grid_charge(
            {"soc": 10, "ic_max_power_reference": 4600, "ic_timeout": 300}
        )
    assert coordinator._timed_charge_active is False


# -- Aktive Monate: Überlappungsprüfung berücksichtigt Monate ---------------


async def test_overlapping_times_with_disjoint_months_are_allowed(hass) -> None:
    """ "Netzdienliches Laden in Mai-August, Netzladung in November-Januar" -
    die Tageszeiten dürfen sich beliebig überlappen, weil die Fenster nie im
    selben Monat aktiv sind.

    Monate zunächst direkt gesetzt (umgeht Setter-Validierung) - das
    entspricht dem realistischen Bedienpfad, bei dem der Anwender zuerst
    beide Monatsauswahlen auf disjunkte Werte einstellt (unproblematisch,
    solange noch keines der beiden Zeitfenster das andere überlappt - siehe
    Kommentar in der Netzdienlich-Sektion zu den leeren Default-Zeiten) und
    danach beide Zeitfenster ändert."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator._timed_charge_months = {11, 12, 1}
    coordinator._grid_serving_months = {5, 6, 7, 8}

    await coordinator.async_set_timed_charge_start(dt_time(1, 0))
    await coordinator.async_set_timed_charge_end(dt_time(5, 0))
    # Gleiches Zeitfenster wie die Netzladung, aber disjunkte Monate - darf
    # nicht abgelehnt werden.
    await coordinator.async_set_grid_serving_start(dt_time(1, 0))
    await coordinator.async_set_grid_serving_end(dt_time(5, 0))

    assert coordinator.timed_charge_start == dt_time(1, 0)
    assert coordinator.grid_serving_start == dt_time(1, 0)


async def test_set_timed_charge_month_rejects_overlap_with_grid_serving(hass) -> None:
    """Fügt man einen Monat hinzu, der die Netzladung wieder in dieselben
    Monate wie das netzdienliche Laden bringt (bei gleichzeitig
    überlappenden Zeitfenstern), muss das abgelehnt werden."""
    from homeassistant.exceptions import HomeAssistantError

    coordinator = _make_coordinator(hass, _make_client())
    coordinator._timed_charge_start = dt_time(1, 0)
    coordinator._timed_charge_end = dt_time(5, 0)
    coordinator._timed_charge_months = {11, 12, 1}
    coordinator._grid_serving_start = dt_time(3, 0)
    coordinator._grid_serving_end = dt_time(6, 0)
    coordinator._grid_serving_months = {6, 7}

    # Zeitfenster überschneiden sich bereits (3-5 Uhr), Monate sind aktuell
    # disjunkt (Netzladung Nov/Dez/Jan vs. netzdienlich Jun/Jul) - erlaubt.
    # Erweitert man die Netzladung nun auf Juni, überschneiden sich auch die
    # Monate -> muss abgelehnt werden.
    with pytest.raises(HomeAssistantError):
        await coordinator.async_set_timed_charge_month(6, True)

    assert 6 not in coordinator.timed_charge_months


async def test_set_grid_serving_month_rejects_overlap_with_timed_charge(hass) -> None:
    from homeassistant.exceptions import HomeAssistantError

    coordinator = _make_coordinator(hass, _make_client())
    coordinator._timed_charge_start = dt_time(1, 0)
    coordinator._timed_charge_end = dt_time(5, 0)
    coordinator._timed_charge_months = {6, 7}
    coordinator._grid_serving_start = dt_time(3, 0)
    coordinator._grid_serving_end = dt_time(6, 0)
    coordinator._grid_serving_months = {11, 12, 1}

    # Zeitfenster überschneiden sich bereits (3-5 Uhr), Monate sind aktuell
    # disjunkt - erweitert man netzdienliches Laden nun auf Juni,
    # überschneiden sich auch die Monate -> muss abgelehnt werden.
    with pytest.raises(HomeAssistantError):
        await coordinator.async_set_grid_serving_month(6, True)

    assert 6 not in coordinator.grid_serving_months


async def test_month_restore_does_not_validate_overlap(hass) -> None:
    """validate=False (Restaurieren beim Start, siehe SaxPowerMonthSwitch)
    muss auch überlappende Zwischenzustände klaglos übernehmen - die
    Validierung ist ausschließlich für explizite Nutzeränderungen gedacht."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator._timed_charge_start = dt_time(1, 0)
    coordinator._timed_charge_end = dt_time(5, 0)
    coordinator._grid_serving_start = dt_time(3, 0)
    coordinator._grid_serving_end = dt_time(6, 0)

    # Beide Fenster überschneiden sich (3-5 Uhr) und starten mit "alle
    # Monate" (Default) - ohne validate=False würde das hier ablehnen.
    await coordinator.async_set_timed_charge_month(6, True, validate=False)
    await coordinator.async_set_grid_serving_month(6, True, validate=False)

    assert 6 in coordinator.timed_charge_months
    assert 6 in coordinator.grid_serving_months


# -- Energy-Dashboard-Kompatibilität (REQ-ENERGY-DASHBOARD) ------------------


@pytest.mark.parametrize("exponent", [-32767, -11, 11, 100, 32767])
@pytest.mark.parametrize("power", [-1000, 1000])
async def test_invalid_sunssf_preserves_counters_across_refreshes(
    hass, caplog: pytest.LogCaptureFixture, exponent: int, power: int
) -> None:
    """REQ-SUNSPEC-DATATYPES/REQ-ENERGY-DASHBOARD/REQ-ECONOMICS-ACCOUNTING:
    Ungültige Leistung bleibt unbekannt, ohne Bilanzschaden oder Updatefehler.
    """
    client = _make_client()
    basic = [0] * READ_BLOCK_COUNT
    basic[REG_SOC - READ_BLOCK_START] = 55
    read = _make_read_side_effect(basic, extended_error=False)
    scale_factor_raw = to_unsigned16(exponent)

    def read_registers(*, address: int, count: int, device_id: int) -> MagicMock:
        result = read(address=address, count=count, device_id=device_id)
        if device_id == 100 and address == READ_BLOCK_EXT_START:
            result.registers[REG_SUN_STORAGE_POWER_ACTIVE - address] = to_unsigned16(
                power
            )
            result.registers[REG_SUN_STORAGE_POWER_ACTIVE_SF - address] = (
                scale_factor_raw
            )
        return result

    client.read_holding_registers = AsyncMock(side_effect=read_registers)
    coordinator = _make_coordinator(hass, client)
    coordinator._max_soc = 100
    coordinator.options = _FIXED_TARIFF_OPTIONS
    await coordinator.async_load_energy_state()
    await coordinator.async_load_economics_state()
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)
    initial_energy = coordinator._energy_state()
    initial_economics = None

    try:
        for tick in range(4):
            with (
                _patched_now(12, month=5),
                patch(
                    "custom_components.sax_power.coordinator.monotonic",
                    return_value=1000.0 + tick * READ_BLOCK_EXT_HIGH_INTERVAL,
                ),
            ):
                await coordinator.async_refresh()

            assert coordinator.last_update_success is True
            assert coordinator.extended_available is True
            assert coordinator.data["soc"] == 55
            assert coordinator.data["storage_power_active"] is None
            for key in (
                "energy_charged",
                "energy_discharged",
                "energy_charged_from_grid",
                "energy_charged_from_pv",
                "economics_grid_charge_cost",
                "economics_pv_opportunity_cost",
                "economics_avoided_grid_cost",
            ):
                assert coordinator.data[key] == 0.0, key
            assert coordinator._energy_state() == initial_energy
            if initial_economics is None:
                initial_economics = coordinator._economics_state()
            assert coordinator._economics_state() == initial_economics

        warnings = [
            record
            for record in caplog.records
            if "Ungültiger SunSpec-Skalierungsfaktor" in record.message
        ]
        assert len(warnings) == 1
        assert "40030" in warnings[0].message
        assert str(exponent) in warnings[0].message
        await coordinator._async_flush_energy_state()
        await coordinator._async_flush_economics_state()
        assert await coordinator._energy_store.async_load() == initial_energy
        assert await coordinator._economics_store.async_load() == initial_economics

        scale_factor_raw = 0
        with (
            _patched_now(12, month=5),
            patch(
                "custom_components.sax_power.coordinator.monotonic",
                return_value=1000.0 + 4 * READ_BLOCK_EXT_HIGH_INTERVAL,
            ),
        ):
            await coordinator.async_refresh()
        assert coordinator.last_update_success is True
        assert coordinator.data["storage_power_active"] == power
        assert coordinator._energy_state() == initial_energy
        with (
            _patched_now(12, month=5),
            patch(
                "custom_components.sax_power.coordinator.monotonic",
                return_value=1000.0 + 5 * READ_BLOCK_EXT_HIGH_INTERVAL,
            ),
        ):
            await coordinator.async_refresh()
        energy = coordinator._energy_state()
        expected_delta = abs(power) * READ_BLOCK_EXT_HIGH_INTERVAL / 3600 / 1000
        assert energy.charged_kwh == pytest.approx(expected_delta if power < 0 else 0)
        assert energy.discharged_kwh == pytest.approx(
            expected_delta if power > 0 else 0
        )
    finally:
        await coordinator.async_shutdown(reset_device=False)


async def test_sunssf_fuzz_refreshes_remain_successful_and_finite(
    hass, caplog: pytest.LogCaptureFixture
) -> None:
    """REQ-SUNSPEC-DATATYPES: Registerrauschen bleibt auch nach vollständigen
    Refreshs isoliert; jedes fehlerhafte SF-Register warnt genau einmal.
    """
    rng = random.Random(194)
    blocks = [
        ([raw] * READ_BLOCK_EXT_COUNT, [raw] * READ_BLOCK_EXT_LOW2_COUNT)
        for raw in (0x0000, 0x7FFF, 0x8000, 0xFFFF)
    ]
    blocks.extend(
        (
            [rng.randrange(0x10000) for _ in range(READ_BLOCK_EXT_COUNT)],
            [rng.randrange(0x10000) for _ in range(READ_BLOCK_EXT_LOW2_COUNT)],
        )
        for _ in range(32)
    )
    low2_addresses = {"capacity": 110, "power": 111, "soc": 112, "cell_voltage": 114}
    client = _make_client()
    basic = [0] * READ_BLOCK_COUNT
    basic[REG_SOC - READ_BLOCK_START] = 55
    read = _make_read_side_effect(basic, extended_error=False)

    def read_registers(*, address: int, count: int, device_id: int) -> MagicMock:
        result = read(address=address, count=count, device_id=device_id)
        if device_id == 100:
            if address == READ_BLOCK_EXT_START:
                result.registers = high
            elif address == READ_BLOCK_EXT_LOW2_START:
                result.registers = low2
        return result

    client.read_holding_registers = AsyncMock(side_effect=read_registers)
    coordinator = _make_coordinator(hass, client)
    coordinator._max_soc = 100
    coordinator.options = _FIXED_TARIFF_OPTIONS
    await coordinator.async_load_energy_state()
    await coordinator.async_load_economics_state()
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)

    try:
        for tick, (high, low2) in enumerate(blocks):
            with (
                _patched_now(12, month=5),
                patch(
                    "custom_components.sax_power.coordinator.monotonic",
                    return_value=1000.0 + tick * (READ_BLOCK_EXT_LOW_INTERVAL + 1),
                ),
            ):
                await coordinator.async_refresh()

            assert coordinator.last_update_success is True
            assert coordinator.extended_available is True
            assert coordinator.data["soc"] == 55
            for key, value in coordinator.data.items():
                if isinstance(value, (int, float)):
                    assert math.isfinite(value), (tick, key)
            for field in HIGH_BLOCK_FIELDS:
                if not isinstance(field, ScaledField):
                    continue
                value = coordinator.data[field.key]
                assert value is None or abs(value) <= 65534 * 10**10, (tick, field.key)
                raw_sf = (
                    high[field.scale_factor_address - READ_BLOCK_EXT_START]
                    if field.scale_factor_address is not None
                    else low2[
                        low2_addresses[field.battery_scale_factor]
                        - READ_BLOCK_EXT_LOW2_START
                    ]
                )
                if not -10 <= to_signed16(raw_sf) <= 10:
                    assert value is None, (tick, field.key)

        assert sum(
            read.kwargs["address"] == READ_BLOCK_EXT_LOW2_START
            for read in client.read_holding_registers.call_args_list
        ) == len(blocks)
        warnings = [
            record
            for record in caplog.records
            if "Ungültiger SunSpec-Skalierungsfaktor" in record.message
        ]
        expected_addresses = {
            field.scale_factor_address + 40000
            for field in HIGH_BLOCK_FIELDS
            if isinstance(field, ScaledField) and field.scale_factor_address is not None
        } | {address + 40000 for address in low2_addresses.values()}
        assert len(warnings) == len(expected_addresses)
        assert {record.args[0] for record in warnings} == expected_addresses
    finally:
        await coordinator.async_shutdown(reset_device=False)


def test_accumulate_energy_stays_none_before_restore(hass) -> None:
    """Ohne vorherigen restore_energy_charged/-discharged-Aufruf (d. h. vor
    Abschluss des RestoreEntity-Restores, siehe sensor.SaxPowerEnergySensor)
    bleibt der Zählerstand None, selbst über mehrere Ticks mit bekannter
    Leistung hinweg - siehe SaxPowerCoordinator._accumulate_energy."""
    coordinator = _make_coordinator(hass, _make_client())

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        data = {"storage_power_active": -1000}
        accumulate_energy_samples(coordinator, data)
    assert data["energy_charged"] is None
    assert data["energy_discharged"] is None

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=4600.0
    ):
        data = {"storage_power_active": -1000}
        accumulate_energy_samples(coordinator, data)
    assert data["energy_charged"] is None
    assert data["energy_discharged"] is None


def test_accumulate_energy_first_tick_establishes_baseline_only(hass) -> None:
    """Der erste Tick nach dem Restore darf noch keine (unbekannte)
    Vor-Leistung verbuchen, sondern nur die Zeitbasis für den nächsten Tick
    setzen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        data = {"storage_power_active": -1000}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] == 0.0
    assert data["energy_discharged"] == 0.0


def test_accumulate_energy_charging_splits_into_charged_kwh(hass) -> None:
    """1000 W Ladeleistung (storage_power_active negativ) über 3600s ergibt
    1 kWh im Lade-Zähler, der Entlade-Zähler bleibt bei 0."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        accumulate_energy_samples(coordinator, {"storage_power_active": -1000})

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=4600.0
    ):
        data = {"storage_power_active": -1000}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] == 1.0
    assert data["energy_discharged"] == 0.0


def test_accumulate_energy_discharging_splits_into_discharged_kwh(hass) -> None:
    """Analog zu test_accumulate_energy_charging_splits_into_charged_kwh für
    positive Leistung (Entladung)."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        accumulate_energy_samples(coordinator, {"storage_power_active": 2000})

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=2800.0
    ):
        data = {"storage_power_active": 2000}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] == 0.0
    assert data["energy_discharged"] == 1.0


def test_accumulate_energy_skips_interval_when_power_unknown(hass) -> None:
    """Wird der SunSpec-Modus-Block zwischenzeitlich nicht erreichbar
    (storage_power_active None, siehe REQ-EXTENDED-MODE-RESILIENCE), darf
    weder die Lücke selbst noch die Zeit davor nach Wiederkehr fälschlich
    als Energie verbucht werden - erst zwei neue gültige Messungen
    bilden wieder ein beobachtetes Intervall."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        accumulate_energy_samples(coordinator, {"storage_power_active": -1000})

    # SunSpec-Modus fällt für eine lange Zeitspanne aus.
    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=100000.0
    ):
        accumulate_energy_samples(coordinator, {"storage_power_active": None})

    # Wieder erreichbar, kurz danach.
    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=100010.0
    ):
        data = {"storage_power_active": -1000}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] == 0.0
    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=100012.0
    ):
        accumulate_energy_samples(coordinator, data)
    assert data["energy_charged"] == round(1000 * (2 / 3600) / 1000, 3)


def test_restore_energy_charged_and_discharged_continue_from_saved_value(
    hass,
) -> None:
    """restore_energy_charged/-discharged setzen einen zuvor gespeicherten
    Zählerstand (siehe sensor.SaxPowerEnergySensor.async_added_to_hass) -
    nachfolgende Akkumulation baut darauf auf, statt bei 0 neu zu starten."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(12.5)
    coordinator.restore_energy_discharged(7.0)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        accumulate_energy_samples(coordinator, {"storage_power_active": -1000})

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=4600.0
    ):
        data = {"storage_power_active": -1000}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] == 13.5
    assert data["energy_discharged"] == 7.0


def test_restore_energy_rejects_negative_values(hass, caplog) -> None:
    """Ein negativer Altzustand bleibt uninitialisiert und wird geloggt.

    Insbesondere darf daraus kein künstlicher Reset auf 0 entstehen
    (REQ-ENERGY-DASHBOARD, Regression zu Issue #101).
    """
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(-5.0)
    coordinator.restore_energy_discharged(-3.0)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        data = {"storage_power_active": 0}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] is None
    assert data["energy_discharged"] is None
    assert "Ungültigen RestoreEntity-Altzustand" in caplog.text


# -- Herkunft der Ladeenergie (REQ-ENERGY-ORIGIN) ----------------------------
# Die physikalischen Bilanzregel-Fälle (reine PV-/Netzladung, gemischt,
# Einspeisung während Ladung, Netzbezug größer/kleiner Ladeleistung,
# unbekannter Smartmeter-Wert, Delta-Invariante) sind reine Funktionstests
# von domain.energy_accounting.compute_charge_delta, siehe
# tests/test_energy_accounting.py. Hier nur die Verdrahtung in
# coordinator.data: Rundung sowie dass Entladung und ein SunSpec-Ausfall
# die Herkunftszähler unverändert lassen.


def _seed_origin_accounting(coordinator: SaxPowerCoordinator) -> None:
    """Startet die Herkunftszählung wie ein frisch geladener Store.

    Reine In-Memory-Vorbereitung für Coordinator-Tests, die keinen echten
    Store-Ladevorgang durchlaufen (siehe _make_coordinator) - identisch zu
    dem, was SaxPowerCoordinator._bootstrap_energy_origin bei einer frischen
    Installation setzt.
    """
    coordinator._bootstrap_energy_origin(None)


def test_accumulate_energy_origin_rounds_to_three_decimals(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)
    _seed_origin_accounting(coordinator)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        accumulate_energy_samples(coordinator, {"storage_power_active": -1000})

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1003.0
    ):
        data = {"storage_power_active": -1000, "smartmeter_power": 400}
        accumulate_energy_samples(coordinator, data)

    # 1000 W Ladeleistung über 3s, davon 400 W Netzbezug, Rest PV.
    assert data["energy_charged"] == round(1000 * (3 / 3600) / 1000, 3)
    assert data["energy_charged_from_grid"] == round(400 * (3 / 3600) / 1000, 3)
    assert data["energy_charged_from_pv"] == round(600 * (3 / 3600) / 1000, 3)


def test_accumulate_energy_discharge_leaves_origin_counters_untouched(hass) -> None:
    """Entladung darf keinen Herkunftszähler verändern."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)
    _seed_origin_accounting(coordinator)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        accumulate_energy_samples(coordinator, {"storage_power_active": 1500})

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=4600.0
    ):
        data = {"storage_power_active": 1500, "smartmeter_power": -500}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_discharged"] == 1.5
    assert data["energy_charged_from_grid"] == 0.0
    assert data["energy_charged_from_pv"] == 0.0


def test_accumulate_energy_skips_origin_when_storage_power_unknown(hass) -> None:
    """Ein SunSpec-Ausfall (storage_power_active None) darf keinen Reset,
    Rücksprung oder Nachholsprung der Herkunftszähler auslösen - exakt wie
    für energy_charged/energy_discharged."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)
    _seed_origin_accounting(coordinator)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        accumulate_energy_samples(
            coordinator, {"storage_power_active": -1000, "smartmeter_power": 1000}
        )

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=100000.0
    ):
        accumulate_energy_samples(
            coordinator, {"storage_power_active": None, "smartmeter_power": None}
        )

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=100010.0
    ):
        data = {"storage_power_active": -1000, "smartmeter_power": 1000}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged_from_grid"] == 0.0
    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=100012.0
    ):
        accumulate_energy_samples(coordinator, data)
    assert data["energy_charged_from_grid"] == round(1000 * (2 / 3600) / 1000, 3)
    assert data["energy_charged_from_pv"] == 0.0


def test_accumulate_energy_origin_stays_none_before_bootstrap(hass) -> None:
    """Ohne initialisierte Herkunftszählung (kein Store geladen) bleiben die
    drei neuen Zähler und die Abdeckung None, exakt wie energy_charged vor
    dem Restore."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        accumulate_energy_samples(coordinator, {"storage_power_active": -1000})

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=4600.0
    ):
        data = {"storage_power_active": -1000, "smartmeter_power": 500}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] == 1.0
    assert data["energy_charged_from_grid"] is None
    assert data["energy_charged_from_pv"] is None


def test_missing_smartmeter_value_counts_as_grid_charge(hass) -> None:
    """Fehlt der Smartmeter-Wert, landet die Ladeenergie vollständig auf dem
    Netzzähler statt in einer eigenen Kategorie - PV + Netz ergibt damit
    immer die Gesamtladung (REQ-ENERGY-ORIGIN)."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)
    _seed_origin_accounting(coordinator)

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=1000.0
    ):
        accumulate_energy_samples(coordinator, {"storage_power_active": -1000})

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=4600.0
    ):
        data = {"storage_power_active": -1000, "smartmeter_power": None}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] == 1.0
    assert data["energy_charged_from_grid"] == 1.0
    assert data["energy_charged_from_pv"] == 0.0

    with patch(
        "custom_components.sax_power.coordinator.monotonic", return_value=8200.0
    ):
        # Weitere 1 kWh, diesmal mit Messwert und komplett als PV.
        data = {"storage_power_active": -1000, "smartmeter_power": -2000}
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] == 2.0
    assert data["energy_charged_from_grid"] == 1.0
    assert data["energy_charged_from_pv"] == 1.0
    assert (
        data["energy_charged_from_grid"] + data["energy_charged_from_pv"]
        == data["energy_charged"]
    )


# -- Wirtschaftlichkeitsbilanz (REQ-ECONOMICS-ACCOUNTING) --------------------
# Die reine Geldbilanz (compute_economics_delta) ist erschöpfend in
# tests/test_economics_accounting.py getestet, Store/Bootstrap/Shutdown in
# tests/test_economics_persistence.py. Hier beobachtete Intervalle an
# _accumulate_economics: Rundung, Ableitung von operating_result,
# SOC-Minimum-Korrektur, prospektiver Tarifwechsel und deaktivierter Tarif.

_FIXED_TARIFF_OPTIONS = {
    CONF_ECONOMICS_TARIFF_TYPE: TariffType.FIXED.value,
    CONF_ECONOMICS_FEED_IN_PRICE: 0.08,
    CONF_ECONOMICS_FIXED_IMPORT_PRICE: 0.30,
}


@contextmanager
def _economics_clock(coordinator, at: float) -> Iterator[None]:
    """Advance wall and monotonic clocks together; apply options between ticks."""
    epoch = datetime(2026, 9, 13, tzinfo=UTC)
    if (previous := coordinator._energy_last_ts) is not None:
        with patch(
            "custom_components.sax_power.coordinator.dt_util.now",
            return_value=epoch + timedelta(seconds=previous),
        ):
            # These tests assign options immediately after the previous poll.
            # The real options listener captures that change at the same point.
            coordinator.tariff_provider.async_setup()
            coordinator.tariff_provider.async_shutdown()
    moment = epoch + timedelta(seconds=at)
    with (
        patch("custom_components.sax_power.coordinator.monotonic", return_value=at),
        patch(
            "custom_components.sax_power.coordinator.dt_util.now", return_value=moment
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=moment,
        ),
    ):
        yield


def _bootstrap_economics(coordinator, *, soc: int, capacity_wh: int = 10000) -> None:
    """Erster Tick: setzt nur die Zeitbasis und bootstrapped die Bilanz -
    noch kein Delta, exakt wie beim echten ersten Refresh nach Aktivierung."""
    with _economics_clock(coordinator, 1000.0):
        accumulate_economics_interval(
            coordinator,
            {
                "storage_power_active": 0,
                "smartmeter_power": 0,
                "battery_soc": soc,
                "battery_capacity": capacity_wh,
                "battery_soc_min": 5,
            },
        )


def test_economics_grid_charge_cost_matches_the_grid_share(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=50)

    with _economics_clock(coordinator, 4600.0):
        data = {
            "storage_power_active": -1000,
            "smartmeter_power": 1000,
            "battery_soc": 50,
            "battery_capacity": 10000,
            "battery_soc_min": 5,
        }
        accumulate_economics_interval(coordinator, data)

    assert data["economics_grid_charge_cost"] == pytest.approx(0.30)
    assert data["economics_pv_opportunity_cost"] == 0.0
    assert coordinator._economics_unvalued_inventory_kwh == 0.0


def test_economics_grid_charge_normalizes_eur_per_mwh(hass) -> None:
    """Issue #148: 80 EUR/MWh sind 0,08 EUR/kWh, nicht 80 EUR/kWh."""
    hass.states.async_set("sensor.strompreis", "80", {"unit_of_measurement": "Eur/MWh"})
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {
        CONF_ECONOMICS_TARIFF_TYPE: TariffType.DYNAMIC.value,
        CONF_ECONOMICS_FEED_IN_PRICE: 0.08,
        CONF_PRICE_SENSOR: "sensor.strompreis",
        CONF_PRICE_UNIT: PRICE_UNIT_AUTO,
    }
    _bootstrap_economics(coordinator, soc=50)

    with _economics_clock(coordinator, 4600.0):
        data = {
            "storage_power_active": -1000,
            "smartmeter_power": 1000,
            "battery_soc": 50,
            "battery_capacity": 10000,
            "battery_soc_min": 5,
        }
        accumulate_economics_interval(coordinator, data)

    assert data["economics_grid_charge_cost"] == pytest.approx(0.08)
    assert coordinator.economics_diagnostics["unpriced_charge_kwh"] == 0.0


def test_economics_pv_opportunity_cost_matches_the_pv_share(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=50)

    with _economics_clock(coordinator, 4600.0):
        data = {
            "storage_power_active": -1000,
            "smartmeter_power": -500,  # Einspeisung während des Ladens
            "battery_soc": 50,
            "battery_capacity": 10000,
            "battery_soc_min": 5,
        }
        accumulate_economics_interval(coordinator, data)

    assert data["economics_pv_opportunity_cost"] == pytest.approx(0.08)
    assert data["economics_grid_charge_cost"] == 0.0


def test_missing_smartmeter_keeps_origin_counter_but_not_money_value(hass) -> None:
    """Issue #146: Der kompatible physische Netz-Fallback darf nicht als
    gemessene Herkunft in die Geldbilanz gelangen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    coordinator.restore_energy_charged(0.0)
    coordinator.restore_energy_discharged(0.0)
    _seed_origin_accounting(coordinator)
    _bootstrap_economics(coordinator, soc=50)

    with _economics_clock(coordinator, 4600.0):
        data = {
            "storage_power_active": -1000,
            "smartmeter_power": None,
            "battery_soc": 50,
            "battery_capacity": 10000,
            "battery_soc_min": 5,
        }
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged_from_grid"] == pytest.approx(1.0)
    assert data["energy_charged_from_pv"] == 0.0
    assert data["economics_grid_charge_cost"] == 0.0
    assert data["economics_pv_opportunity_cost"] == 0.0
    assert data["economics_status"] == EconomicsStatus.PARTIAL_PRICE_COVERAGE.value
    assert coordinator.economics_diagnostics["priced_charge_kwh"] == 0.0
    assert coordinator.economics_diagnostics["unpriced_charge_kwh"] == pytest.approx(
        1.0
    )
    assert coordinator.economics_diagnostics["unvalued_inventory_kwh"] == pytest.approx(
        1.0
    )


def test_economics_net_savings_tracks_the_current_signed_result(hass) -> None:
    """Spätere Kosten reduzieren Ergebnis, Tageswert und ROI (Issue #144)."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0), soc=0)
    balance_started_at = coordinator._economics_started_at

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=100.0),
    )
    assert data["economics_operating_result"] == pytest.approx(100.0)
    assert data["economics_net_savings"] == pytest.approx(100.0)
    assert data["economics_net_savings_today"] == pytest.approx(100.0)
    assert data["economics_roi"] == pytest.approx(10.0)

    data = _tick_with_delta(
        coordinator,
        monotonic_value=3000.0,
        now=datetime(2026, 3, 10, 11, 0),
        delta=EconomicsDelta(grid_charge_cost_delta=20.0),
    )
    assert data["economics_operating_result"] == pytest.approx(80.0)
    assert data["economics_net_savings"] == pytest.approx(80.0)
    assert data["economics_net_savings_today"] == pytest.approx(80.0)
    assert data["economics_balance_last_reset"] == balance_started_at
    assert data["economics_roi"] == pytest.approx(8.0)
    assert data["economics_remaining_to_payback"] == pytest.approx(920.0)
    assert coordinator.economics_diagnostics["operating_result_raw_eur"] == (
        pytest.approx(80.0)
    )

    data = _tick_with_delta(
        coordinator,
        monotonic_value=4000.0,
        now=datetime(2026, 3, 10, 12, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=15.0),
    )
    assert data["economics_operating_result"] == pytest.approx(95.0)
    assert data["economics_net_savings"] == pytest.approx(95.0)
    assert data["economics_net_savings_today"] == pytest.approx(95.0)

    data = _tick_with_delta(
        coordinator,
        monotonic_value=5000.0,
        now=datetime(2026, 3, 10, 13, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=10.0),
    )
    assert data["economics_operating_result"] == pytest.approx(105.0)
    assert data["economics_net_savings"] == pytest.approx(105.0)
    assert data["economics_net_savings_today"] == pytest.approx(105.0)
    assert data["economics_balance_last_reset"] == balance_started_at
    assert data["economics_roi"] == pytest.approx(10.5)
    assert coordinator.economics_diagnostics[
        "operating_result_high_water_eur"
    ] == pytest.approx(105.0)


def test_negative_price_movement_keeps_balance_last_reset(hass) -> None:
    """Fallende Rohsummen sind kein Bilanzneustart (Issue #151)."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0), soc=0)
    balance_started_at = coordinator._economics_started_at

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(grid_charge_cost_delta=-20.0),
    )

    assert data["economics_grid_charge_cost"] == pytest.approx(-20.0)
    assert data["economics_balance_last_reset"] == balance_started_at


def test_economics_amounts_round_to_four_decimals(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {
        CONF_ECONOMICS_TARIFF_TYPE: TariffType.FIXED.value,
        CONF_ECONOMICS_FEED_IN_PRICE: 0.08,
        CONF_ECONOMICS_FIXED_IMPORT_PRICE: 1 / 3,
    }
    _bootstrap_economics(coordinator, soc=50)

    with _economics_clock(coordinator, 4600.0):
        data = {
            "storage_power_active": -1000,
            "smartmeter_power": 1000,
            "battery_soc": 50,
            "battery_capacity": 10000,
            "battery_soc_min": 5,
        }
        accumulate_economics_interval(coordinator, data)

    assert data["economics_grid_charge_cost"] == round(1 / 3, 4)


def test_tariff_switch_is_prospective_not_retroactive(hass) -> None:
    """Eine Tarifänderung wirkt nur auf künftige Deltas - der bereits
    verbuchte Betrag zum alten Preis bleibt unverändert."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS  # 0.30 EUR/kWh
    _bootstrap_economics(coordinator, soc=50)

    with _economics_clock(coordinator, 4600.0):
        accumulate_economics_interval(
            coordinator,
            {
                "storage_power_active": -1000,
                "smartmeter_power": 1000,
                "battery_soc": 50,
                "battery_capacity": 10000,
                "battery_soc_min": 5,
            },
        )
    cost_after_first_hour = coordinator._economics_grid_charge_cost_eur
    assert cost_after_first_hour == pytest.approx(0.30)

    coordinator.options = {
        CONF_ECONOMICS_TARIFF_TYPE: TariffType.FIXED.value,
        CONF_ECONOMICS_FEED_IN_PRICE: 0.08,
        CONF_ECONOMICS_FIXED_IMPORT_PRICE: 0.50,
    }
    coordinator.notify_tariff_revision()

    with _economics_clock(coordinator, 8200.0):
        data = {
            "storage_power_active": -1000,
            "smartmeter_power": 1000,
            "battery_soc": 50,
            "battery_capacity": 10000,
            "battery_soc_min": 5,
        }
        accumulate_economics_interval(coordinator, data)

    # 0.30 (alter Tarif, erste Stunde) + 0.50 (neuer Tarif, zweite Stunde).
    assert data["economics_grid_charge_cost"] == pytest.approx(0.80)
    assert coordinator._last_tariff_revision_at is not None


def test_disabled_tariff_keeps_economics_unavailable_but_energy_still_works(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.restore_energy_charged(0.0)
    coordinator.options = {}  # kein Tarif konfiguriert

    with _economics_clock(coordinator, 1000.0):
        accumulate_energy_samples(
            coordinator,
            {
                "storage_power_active": -1000,
                "battery_soc": 50,
                "battery_capacity": 10000,
            },
        )
    with _economics_clock(coordinator, 4600.0):
        data = {
            "storage_power_active": -1000,
            "battery_soc": 50,
            "battery_capacity": 10000,
        }
        accumulate_energy_samples(coordinator, data)

    assert data["energy_charged"] == pytest.approx(1.0)
    assert data["economics_grid_charge_cost"] is None
    assert data["economics_pv_opportunity_cost"] is None
    assert data["economics_avoided_grid_cost"] is None
    assert data["economics_operating_result"] is None
    assert data["economics_net_savings"] is None
    assert data["economics_current_import_price"] is None
    assert data["economics_feed_in_price"] is None
    assert coordinator._economics_started_at is None


def test_economics_bootstrap_values_existing_energy_at_zero(hass) -> None:
    """Der Bilanzstart hängt nicht von SunSpec-Kapazität oder SOC ab."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS

    _economics_tick(coordinator, at=1000.0, soc=50, capacity_wh=0)

    assert coordinator._economics_started_at is not None
    assert coordinator._economics_unvalued_inventory_kwh == 0.0


def test_existing_energy_can_create_savings_after_bootstrap(hass) -> None:
    """Bereits vorhandene Energie hat Kosten von 0 EUR und wird deshalb
    nicht vor der ersten monetarisierbaren Entladung abgezogen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=50)

    data = _economics_tick(
        coordinator,
        at=4600.0,
        storage_power_active=1000,
        soc=40,
    )

    assert data["economics_avoided_grid_cost"] == pytest.approx(0.30)
    assert data["economics_net_savings"] == pytest.approx(0.30)


def test_economics_current_price_sensors_track_the_tariff_independently_of_bootstrap(
    hass,
) -> None:
    """Preis-Sensoren und Bilanzstart benötigen keine SunSpec-Initialwerte."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS

    with _economics_clock(coordinator, 1000.0):
        data = {
            "storage_power_active": 0,
            "battery_soc": None,
            "battery_capacity": None,
        }
        accumulate_economics_interval(coordinator, data)

    assert coordinator._economics_started_at is not None
    assert coordinator._economics_unvalued_inventory_kwh == 0.0
    assert data["economics_current_import_price"] == pytest.approx(0.30)
    assert data["economics_feed_in_price"] == pytest.approx(0.08)


def test_soc_minimum_correction_resets_the_inventory_and_logs(hass, caplog) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=50)
    coordinator._economics_unvalued_inventory_kwh = 5.0

    # Erst eine echte Entladung bis zum Minimum, dann zwei frische
    # Stillstands-Ticks: ein bloßer SOC-Messwert am Minimum reicht nach einer
    # Ladung wegen seiner Quantisierung nicht aus (Issue #145).
    _economics_tick(
        coordinator,
        at=4600.0,
        storage_power_active=1000,
        soc=5,
    )
    _economics_tick(coordinator, at=4610.0, soc=5)
    with caplog.at_level("INFO"):
        _economics_tick(coordinator, at=4620.0, soc=5)

    assert coordinator._economics_unvalued_inventory_kwh == 0.0
    assert "SOC-Minimum" in caplog.text


def _economics_tick(
    coordinator,
    *,
    at: float,
    storage_power_active: int = 0,
    smartmeter_power: int = 0,
    soc: int,
    soc_min: int = 5,
    capacity_wh: int = 10000,
) -> dict:
    """Ein Poll-Tick der Bilanz zu einem festen monotonic-Zeitpunkt."""
    with _economics_clock(coordinator, at):
        data = {
            "storage_power_active": storage_power_active,
            "smartmeter_power": smartmeter_power,
            "battery_soc": soc,
            "battery_capacity": capacity_wh,
            "battery_soc_min": soc_min,
        }
        accumulate_economics_interval(coordinator, data)
    return data


def test_unvalued_inventory_is_capped_after_confirmed_idle_with_soc_resolution(
    hass, caplog
) -> None:
    """Der unbewertete Bestand ist ein Lagerbestand: 7 kWh unbepreiste
    Ladung heben den SOC wegen der Ladeverluste nur um 6,3 kWh - der
    Bestand darf den konservativen oberen Rand der SOC-Stufe trotzdem nicht
    überschreiten (Issues #132/#145)."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=0)
    assert coordinator._economics_unvalued_inventory_kwh == 0.0

    coordinator.options = {}  # Tarifpause -> Ladung bleibt unbepreist
    with caplog.at_level("INFO"):
        _economics_tick(
            coordinator,
            at=4600.0,
            storage_power_active=-7000,
            smartmeter_power=7000,
            soc=63,
        )
        # Während der Ladung bleibt das vollständige Delta erhalten. Erst
        # zwei frische Stillstands-Messpunkte erlauben die Korrektur.
        assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(7.0)
        _economics_tick(coordinator, at=4610.0, soc=63)
        assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(7.0)
        _economics_tick(coordinator, at=4620.0, soc=63)

    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(6.4)
    assert coordinator._economics_inventory_capped_kwh == pytest.approx(0.6)
    assert coordinator.economics_diagnostics["inventory_capped_kwh"] == pytest.approx(
        0.6
    )
    assert "Speicherinhalt gedeckelt" in caplog.text
    # Der unbepreiste Ladezähler bleibt von der Deckelung unberührt - er
    # zählt tatsächlich geladene Energie, keinen Bestand.
    assert coordinator._economics_unpriced_charge_kwh == pytest.approx(7.0)


def test_unpriced_charge_accumulates_within_the_same_soc_step(hass, caplog) -> None:
    """Quantisierte SOC-Werte dürfen aktuelle Ladedeltas nicht löschen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=10)
    coordinator._economics_unvalued_inventory_kwh = 1.0

    # Tarifpause: jeder Tick lädt 0,01 kWh unbepreist nach, der gemeldete
    # SOC bleibt im selben Prozentschritt.
    coordinator.options = {}
    with caplog.at_level("INFO"):
        for at in (1010.0, 1020.0, 1030.0):
            _economics_tick(
                coordinator,
                at=at,
                storage_power_active=-3600,
                smartmeter_power=3600,
                soc=10,
            )

    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(1.03)
    assert coordinator._economics_inventory_capped_kwh == pytest.approx(0.0)
    assert "Speicherinhalt gedeckelt" not in caplog.text

    # Auch nach bestätigtem Stillstand liegt 1,03 kWh unter dem konservativen
    # oberen Rand der ganzzahligen 10-%-Stufe (1,1 kWh).
    _economics_tick(coordinator, at=1040.0, soc=10)
    _economics_tick(coordinator, at=1050.0, soc=10)
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(1.03)


def test_inventory_cap_uses_the_sunspec_soc_resolution(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator._battery_scale_factors = BatteryScaleFactors(soc=to_unsigned16(-1))

    assert coordinator._economics_soc_resolution_percent() == pytest.approx(0.1)


def test_charge_at_min_soc_stays_unvalued_until_it_is_discharged(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=5)

    coordinator.options = {}
    _economics_tick(
        coordinator,
        at=1010.0,
        storage_power_active=-3600,
        smartmeter_power=3600,
        soc=5,
    )
    _economics_tick(coordinator, at=1020.0, soc=5)
    _economics_tick(coordinator, at=1030.0, soc=5)
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(0.01)

    coordinator.options = _FIXED_TARIFF_OPTIONS
    data = _economics_tick(
        coordinator,
        at=1040.0,
        storage_power_active=3600,
        soc=5,
    )
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(0.0)
    assert data["economics_avoided_grid_cost"] == pytest.approx(0.0)


def test_capped_inventory_stops_swallowing_a_later_priced_discharge(hass) -> None:
    """Regression zu Issue #132: der Ladeverlust-Rest eines unbepreisten
    Zyklus darf eine spätere, ganz normal bepreist geladene Entladung nicht
    als unbewertet abbuchen und so den vermiedenen Netzbezug dauerhaft zu
    niedrig ausweisen. Der Speicher bleibt dabei durchgehend über seinem
    SOC-Minimum - die bestehende Minimum-Korrektur greift also nie und kann
    den Deckel nicht ersetzen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=0)

    # Tarifpause: 7 kWh geladen, der SOC steigt verlustbedingt nur um
    # 6,3 kWh. Während der Bewegung wird noch nicht korrigiert.
    coordinator.options = {}
    _economics_tick(
        coordinator,
        at=4600.0,
        storage_power_active=-7000,
        smartmeter_power=7000,
        soc=63,
    )
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(7.0)

    # ... und wieder entladen bis auf 0,7 kWh Restinhalt (SOC 7 %, also
    # deutlich über dem Minimum von 5 %).
    _economics_tick(coordinator, at=8200.0, storage_power_active=5600, soc=7)
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(1.4)

    # Zwei Stillstands-Ticks bestätigen SOC 7 %. Bei ganzzahligem SOC ist
    # der konservative obere Rand 8 % beziehungsweise 0,8 kWh.
    _economics_tick(coordinator, at=8210.0, soc=7)
    _economics_tick(coordinator, at=8220.0, soc=7)
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(0.8)

    # Tarif wieder da: 2 kWh bepreist geladen (1,8 kWh landen im Speicher),
    # danach dieselben 1,8 kWh entladen.
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _economics_tick(
        coordinator,
        at=11820.0,
        storage_power_active=-2000,
        smartmeter_power=2000,
        soc=25,
    )
    data = _economics_tick(coordinator, at=15420.0, storage_power_active=1800, soc=7)

    # 0,8 kWh gehen als konservativ unbewerteter Bestand ab, die restliche
    # 1,0 kWh ist vermiedener Netzbezug - ohne den Deckel wären es nur
    # 0,4 kWh gewesen.
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(0.0)
    assert data["economics_avoided_grid_cost"] == pytest.approx(1.0 * 0.30)
    assert data["economics_grid_charge_cost"] == pytest.approx(2.0 * 0.30)
    # Roh-Cashflow und Nettoergebnis bleiben identisch nachvollziehbar.
    expected_result = 1.0 * 0.30 - 2.0 * 0.30
    assert data["economics_operating_result"] == pytest.approx(expected_result)
    assert data["economics_net_savings"] == pytest.approx(expected_result)
    assert coordinator.economics_diagnostics["operating_result_raw_eur"] == (
        pytest.approx(expected_result)
    )


def test_inventory_cap_is_skipped_while_capacity_or_soc_are_unknown(hass) -> None:
    """Gegen einen unbekannten Wert wird nie geklemmt: fehlt Kapazität oder
    SOC (SunSpec-Modus nicht erreichbar), bleibt der Bestand unverändert."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=50)
    coordinator._economics_unvalued_inventory_kwh = 9.0

    with _economics_clock(coordinator, 4600.0):
        accumulate_economics_interval(
            coordinator,
            {
                "storage_power_active": 0,
                "smartmeter_power": 0,
                "battery_soc": None,
                "battery_capacity": 10000,
                "battery_soc_min": 5,
            },
        )
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(9.0)

    with _economics_clock(coordinator, 8200.0):
        accumulate_economics_interval(
            coordinator,
            {
                "storage_power_active": 0,
                "smartmeter_power": 0,
                "battery_soc": 50,
                "battery_capacity": None,
                "battery_soc_min": 5,
            },
        )
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(9.0)

    # Eine gemeldete Kapazität von 0 ist kein plausibler Messwert, sondern
    # ein gestörter Block - sonst würde der gesamte Bestand verworfen und
    # die nächste Entladung erzeugte den Scheingewinn aus Issue #42.
    with _economics_clock(coordinator, 11800.0):
        accumulate_economics_interval(
            coordinator,
            {
                "storage_power_active": 0,
                "smartmeter_power": 0,
                "battery_soc": 50,
                "battery_capacity": 0,
                "battery_soc_min": 5,
            },
        )
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(9.0)

    # Bekannte Kapazität/SOC genügen nicht, solange die Bewegung selbst
    # unbekannt ist: None darf nicht als bestätigter Stillstand gelten.
    coordinator._economics_inventory_idle_confirmations = 0
    for at in (12_000.0, 12_010.0):
        with _economics_clock(coordinator, at):
            accumulate_economics_interval(
                coordinator,
                {
                    "storage_power_active": None,
                    "smartmeter_power": 0,
                    "battery_soc": 50,
                    "battery_capacity": 10000,
                    "battery_soc_min": 5,
                },
            )
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(9.0)

    # Sind Bewegung, Kapazität und SOC wieder bekannt, greifen erneut zwei
    # bestätigte Stillstands-Ticks.
    _economics_tick(coordinator, at=15400.0, soc=50)
    _economics_tick(coordinator, at=15410.0, soc=50)
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(5.1)


def test_energy_during_a_tariff_pause_is_tracked_as_unpriced(hass) -> None:
    """Wird während einer Tarifpause geladen, darf die spätere Entladung
    nach der Reaktivierung keinen vermiedenen Geldwert erzeugen - die
    Ladung kam nie mit Kosten hinein (Review-Regression: sonst kostenloser
    Scheingewinn analog zum verworfenen Issue #42)."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=0)  # unbewerteter Bestand startet bei 0

    # Tarif pausieren, dann 1 kWh aus dem Netz laden.
    coordinator.options = {}
    with _economics_clock(coordinator, 4600.0):
        accumulate_economics_interval(
            coordinator,
            {
                "storage_power_active": -1000,
                "smartmeter_power": 1000,
                "battery_soc": 20,  # deutlich über battery_soc_min
                "battery_capacity": 10000,
                "battery_soc_min": 5,
            },
        )

    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(1.0)
    assert coordinator._economics_unpriced_charge_kwh == pytest.approx(1.0)
    assert coordinator._economics_grid_charge_cost_eur == 0.0

    # Reaktivieren und exakt dieselbe Menge wieder entladen.
    coordinator.options = _FIXED_TARIFF_OPTIONS
    with _economics_clock(coordinator, 8200.0):
        data = {
            "storage_power_active": 1000,
            "smartmeter_power": 0,
            "battery_soc": 10,
            "battery_capacity": 10000,
            "battery_soc_min": 5,
        }
        accumulate_economics_interval(coordinator, data)

    assert data["economics_avoided_grid_cost"] == 0.0
    assert coordinator._economics_unvalued_inventory_kwh == pytest.approx(0.0)


def test_monetary_sensors_hide_during_a_pause_but_internal_state_survives(
    hass,
) -> None:
    """Bei deaktiviertem Tarif müssen die fünf monetären Sensoren None
    liefern (Akzeptanzkriterium) - der interne Stand bleibt dabei erhalten
    und die Sensoren zeigen ihn nach der Reaktivierung unverändert wieder."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics(coordinator, soc=50)

    with _economics_clock(coordinator, 4600.0):
        accumulate_economics_interval(
            coordinator,
            {
                "storage_power_active": -1000,
                "smartmeter_power": 1000,
                "battery_soc": 50,
                "battery_capacity": 10000,
                "battery_soc_min": 5,
            },
        )
    assert coordinator._economics_grid_charge_cost_eur == pytest.approx(0.30)

    coordinator.options = {}
    with _economics_clock(coordinator, 8200.0):
        data = {
            "storage_power_active": 0,
            "battery_soc": 50,
            "battery_capacity": 10000,
        }
        accumulate_economics_interval(coordinator, data)

    assert data["economics_grid_charge_cost"] is None
    assert data["economics_pv_opportunity_cost"] is None
    assert data["economics_avoided_grid_cost"] is None
    assert data["economics_operating_result"] is None
    assert data["economics_net_savings"] is None
    # Interner Stand ist NICHT auf 0 zurückgesetzt worden.
    assert coordinator._economics_grid_charge_cost_eur == pytest.approx(0.30)

    coordinator.options = _FIXED_TARIFF_OPTIONS
    with _economics_clock(coordinator, 11800.0):
        data = {
            "storage_power_active": 0,
            "battery_soc": 50,
            "battery_capacity": 10000,
        }
        accumulate_economics_interval(coordinator, data)

    assert data["economics_grid_charge_cost"] == pytest.approx(0.30)


# -- ROI und Amortisationsstand (REQ-ECONOMICS-AMORTIZATION) -----------------
# Die reinen Formeln sind in tests/test_economics_amortization.py getestet.
# Hier folgt die Coordinator-Verdrahtung einschließlich Tageswechsel,
# Tarifpause sowie ROI-/Restbetrags-/Tagesergebnis-Sensoren.

_INVESTMENT_OPTIONS = {
    **_FIXED_TARIFF_OPTIONS,
    CONF_ECONOMICS_INVESTMENT_COST: 1000.0,
}


def _tick_on(
    coordinator,
    *,
    monotonic_value: float,
    now: datetime,
    storage_power_active: int = 0,
    smartmeter_power: int = 0,
    soc: int = 50,
    capacity_wh: int = 10000,
    soc_min: int = 5,
) -> dict:
    """Bereits beobachtetes Intervall mit fester Zeitbasis für die Geldbilanz.

    Diese Tages-/ROI-Tests aggregieren Messungen zwischen den Endpunkten;
    einzelne HIGH-Abstände prüft test_battery_energy_gaps über echtes TCP.
    """
    with (
        patch(
            "custom_components.sax_power.coordinator.monotonic",
            return_value=monotonic_value,
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.now",
            return_value=now,
        ),
    ):
        data = {
            "storage_power_active": storage_power_active,
            "smartmeter_power": smartmeter_power,
            "battery_soc": soc,
            "battery_capacity": capacity_wh,
            "battery_soc_min": soc_min,
        }
        accumulate_economics_interval(coordinator, data)
    return data


def _tick_with_delta(
    coordinator, *, monotonic_value: float, now: datetime, delta: EconomicsDelta
) -> dict:
    """Wie _tick_on, aber mit einem exakt vorgegebenen EconomicsDelta - für
    deterministische Tagesergebnisse, unabhängig von der eigentlichen
    Energiemengen-/Preisrechnung (bereits in
    tests/test_economics_accounting.py abgedeckt). Das gemessene Energieintervall
    wird an der Geldbilanzgrenze durch das vorgegebene `delta` bewertet."""
    with patch(
        "custom_components.sax_power.coordinator.compute_economics_interval",
        return_value=delta,
    ):
        return _tick_on(
            coordinator,
            monotonic_value=monotonic_value,
            now=now,
            storage_power_active=-1000,
        )


def _bootstrap_economics_on(coordinator, *, now: datetime, soc: int = 50) -> None:
    aware_now = (
        now if now.tzinfo is not None else now.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE)
    )
    with patch(
        "custom_components.sax_power.coordinator.dt_util.utcnow",
        return_value=dt_util.as_utc(aware_now),
    ):
        _tick_on(coordinator, monotonic_value=1000.0, now=now, soc=soc)


def test_day_rollover_closes_the_previous_day_exactly_once(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    day0 = datetime(2026, 3, 10, 9, 0)
    _bootstrap_economics_on(coordinator, now=day0)
    assert coordinator._economics_current_day == date(2026, 3, 10)

    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(
            avoided_grid_cost_delta=3.0, priced_discharge_kwh_delta=1.0
        ),
    )
    assert coordinator._economics_day_results == ()
    assert coordinator._economics_current_day_operating_result_eur == pytest.approx(3.0)

    _tick_with_delta(
        coordinator,
        monotonic_value=3000.0,
        now=datetime(2026, 3, 11, 9, 0),
        delta=EconomicsDelta(grid_charge_cost_delta=1.0, priced_charge_kwh_delta=1.0),
    )

    assert len(coordinator._economics_day_results) == 1
    closed_day = coordinator._economics_day_results[0]
    assert closed_day.day == date(2026, 3, 10)
    assert closed_day.operating_result_eur == pytest.approx(3.0)
    assert closed_day.priced_discharge_kwh == pytest.approx(1.0)
    # Der neue Tag beginnt frisch; seine Kosten erscheinen als signiertes
    # Tagesergebnis.
    assert coordinator._economics_current_day == date(2026, 3, 11)
    assert coordinator._economics_current_day_operating_result_eur == pytest.approx(
        -1.0
    )
    assert coordinator._economics_current_day_priced_charge_kwh == pytest.approx(1.0)


def test_several_ticks_on_the_same_day_do_not_close_it(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    day0 = datetime(2026, 3, 10, 9, 0)
    _bootstrap_economics_on(coordinator, now=day0)

    for hour, monotonic_value in ((11, 2000.0), (15, 3000.0), (20, 4000.0)):
        _tick_with_delta(
            coordinator,
            monotonic_value=monotonic_value,
            now=datetime(2026, 3, 10, hour, 0),
            delta=EconomicsDelta(avoided_grid_cost_delta=1.0),
        )

    assert coordinator._economics_day_results == ()
    assert coordinator._economics_current_day == date(2026, 3, 10)
    assert coordinator._economics_current_day_operating_result_eur == pytest.approx(3.0)


def test_a_zero_price_movement_still_schedules_a_save(hass) -> None:
    """Ein gültiger Preis von exakt 0 EUR/kWh bewegt ausschließlich
    priced_charge_kwh_delta/priced_discharge_kwh_delta, ohne einen der
    sechs ursprünglichen Delta-Felder zu verändern - trotzdem muss das
    verzögerte Speichern angestoßen werden, sonst überlebt der
    Tageszähler keinen ungeplanten Neustart."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    coordinator._async_schedule_economics_save = MagicMock()

    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(
            priced_charge_kwh_delta=1.0, priced_discharge_kwh_delta=0.5
        ),
    )

    coordinator._async_schedule_economics_save.assert_called_once()


def test_a_repeated_identical_tick_after_a_rollover_closes_only_once(hass) -> None:
    """Doppelte Verarbeitung desselben Ticks (z. B. ein erneuter Aufruf mit
    demselben lokalen Datum) darf keinen zweiten Tagesabschluss auslösen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=3.0),
    )

    next_day = datetime(2026, 3, 11, 9, 0)
    _tick_with_delta(
        coordinator, monotonic_value=3000.0, now=next_day, delta=EconomicsDelta()
    )
    assert len(coordinator._economics_day_results) == 1

    # Derselbe Tick noch einmal, exakt gleiches Datum.
    _tick_with_delta(
        coordinator, monotonic_value=3600.0, now=next_day, delta=EconomicsDelta()
    )

    assert len(coordinator._economics_day_results) == 1
    assert coordinator._economics_current_day == date(2026, 3, 11)


@pytest.mark.parametrize(
    ("before", "after"),
    [
        # Deutschland 2026: Umstellung auf Sommerzeit 29.03. (23h-Tag).
        (datetime(2026, 3, 29, 1, 0), datetime(2026, 3, 30, 1, 0)),
        # Umstellung auf Winterzeit 25.10. (25h-Tag).
        (datetime(2026, 10, 25, 1, 0), datetime(2026, 10, 26, 1, 0)),
    ],
)
def test_dst_transition_day_still_closes_exactly_once(hass, before, after) -> None:
    """Ein 23h- oder 25h-DST-Tag wird nicht auf 24h normiert - die
    Tageserkennung beruht ausschließlich auf dem lokalen Kalenderdatum
    (Regel 1), nicht auf verstrichener Zeit."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=before)
    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=before + timedelta(hours=1),
        delta=EconomicsDelta(avoided_grid_cost_delta=2.0),
    )

    _tick_with_delta(
        coordinator, monotonic_value=3000.0, now=after, delta=EconomicsDelta()
    )

    assert len(coordinator._economics_day_results) == 1
    assert coordinator._economics_day_results[0].day == before.date()
    assert coordinator._economics_current_day == after.date()


def test_observed_time_of_a_day_comes_from_the_accounted_intervals(hass) -> None:
    """Issue #131: Die Zeitabdeckung eines Tages speist sich aus derselben
    Riemann-Summe wie die Energie (keine zweite Uhr) - der allererste Tick
    nach einem Start setzt nur die Zeitbasis und zählt deshalb nicht mit."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    assert coordinator._economics_current_day_observed_seconds == 0.0

    _tick_with_delta(
        coordinator,
        monotonic_value=1000.0 + 3600,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=1.0),
    )

    assert coordinator._economics_current_day_observed_seconds == pytest.approx(3600.0)


def test_an_interval_without_a_power_value_is_not_observed_time(hass) -> None:
    """Ohne Leistungswert (SunSpec nicht erreichbar) wird keine Energie
    verbucht - genau diese Lücke soll der Tag später als Unvollständigkeit
    ausweisen, statt sie als beobachtet zu zählen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    _tick_on(
        coordinator,
        monotonic_value=1000.0 + 7200,
        now=datetime(2026, 3, 10, 11, 0),
        storage_power_active=None,
    )

    assert coordinator._economics_current_day_observed_seconds == 0.0


def test_a_closed_day_carries_its_observed_time_and_length(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    _tick_with_delta(
        coordinator,
        monotonic_value=1000.0 + 3600,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=1.0),
    )

    # Das Intervall über Mitternacht zählt vollständig zum neuen Tag -
    # wie seine Energie und sein Geldwert auch.
    _tick_with_delta(
        coordinator,
        monotonic_value=1000.0 + 7200,
        now=datetime(2026, 3, 11, 9, 0),
        delta=EconomicsDelta(),
    )

    closed = coordinator._economics_day_results[0]
    assert closed.observed_seconds == pytest.approx(3600.0)
    assert closed.day_length_seconds == pytest.approx(86400.0)
    assert closed.is_fully_observed is False
    assert coordinator._economics_current_day_observed_seconds == pytest.approx(3600.0)


@pytest.mark.parametrize(
    ("before", "after", "expected_length"),
    [
        # Deutschland 2026: Umstellung auf Sommerzeit 29.03. (23h-Tag).
        (datetime(2026, 3, 29, 1, 0), datetime(2026, 3, 30, 1, 0), 23 * 3600),
        # Umstellung auf Winterzeit 25.10. (25h-Tag).
        (datetime(2026, 10, 25, 1, 0), datetime(2026, 10, 26, 1, 0), 25 * 3600),
    ],
)
async def test_a_closed_dst_day_is_measured_against_its_actual_length(
    hass, before, after, expected_length
) -> None:
    """Regel 1: Der Nenner der Zeitabdeckung ist die tatsächliche Länge des
    lokalen Kalendertages (23/24/25 h), nicht pauschal 24 h."""
    await hass.config.async_set_time_zone("Europe/Berlin")
    try:
        coordinator = _make_coordinator(hass, _make_client())
        coordinator.options = _FIXED_TARIFF_OPTIONS
        _bootstrap_economics_on(coordinator, now=before)
        _tick_with_delta(
            coordinator,
            monotonic_value=2000.0,
            now=before + timedelta(hours=1),
            delta=EconomicsDelta(avoided_grid_cost_delta=1.0),
        )

        _tick_with_delta(
            coordinator, monotonic_value=3000.0, now=after, delta=EconomicsDelta()
        )
    finally:
        await hass.config.async_set_time_zone("UTC")

    assert coordinator._economics_day_results[0].day_length_seconds == pytest.approx(
        expected_length
    )


async def test_a_restart_resumes_the_persisted_observed_time(hass) -> None:
    """Ohne persistierte Beobachtungsdauer sähe jeder Neustart den
    laufenden Tag als unvollständiger an, als er tatsächlich war."""
    from custom_components.sax_power.infrastructure.economics_store import (
        EconomicsState,
    )

    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    coordinator._economics_store.async_load = AsyncMock(
        return_value=EconomicsState(
            grid_charge_cost_eur=0.0,
            pv_opportunity_cost_eur=0.0,
            avoided_grid_cost_eur=0.0,
            operating_result_high_water_eur=2.0,
            unvalued_inventory_kwh=0.0,
            unpriced_charge_kwh=0.0,
            unpriced_discharge_kwh=0.0,
            economics_started_at=dt_util.utcnow(),
            current_day=date(2026, 3, 10),
            current_day_operating_result_eur=2.0,
            current_day_priced_charge_kwh=0.0,
            current_day_unpriced_charge_kwh=0.0,
            current_day_priced_discharge_kwh=0.0,
            current_day_unpriced_discharge_kwh=0.0,
            current_day_observed_seconds=70_000.0,
        )
    )
    await coordinator.async_load_economics_state()
    assert coordinator._economics_current_day_observed_seconds == 70_000.0

    _tick_on(coordinator, monotonic_value=500.0, now=datetime(2026, 3, 10, 23, 0))
    _tick_with_delta(
        coordinator,
        monotonic_value=500.0 + 3600,
        now=datetime(2026, 3, 11, 0, 30),
        delta=EconomicsDelta(),
    )

    closed = coordinator._economics_day_results[0]
    assert closed.day == date(2026, 3, 10)
    assert closed.observed_seconds == pytest.approx(70_000.0)


def test_observed_time_schedules_a_save_once_per_granularity_step(hass) -> None:
    """Die beobachtete Zeit bewegt sich auch ohne jede Energiebewegung und
    muss einen ungeplanten Neustart überleben - sie darf den Store aber
    nicht dauerhaft alle ECONOMICS_SAVE_DELAY Sekunden schreiben lassen,
    auch nicht auf einem völlig ruhenden System."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    coordinator._async_schedule_economics_save = MagicMock()

    # Innerhalb desselben Rasterschritts: kein Speichern allein deswegen.
    _tick_with_delta(
        coordinator,
        monotonic_value=1000.0 + OBSERVED_TIME_SAVE_GRANULARITY_SECONDS / 2,
        now=datetime(2026, 3, 10, 9, 7),
        delta=EconomicsDelta(),
    )
    coordinator._async_schedule_economics_save.assert_not_called()

    # Erst der Rasterschritt selbst löst genau einmal aus.
    _tick_with_delta(
        coordinator,
        monotonic_value=1000.0 + OBSERVED_TIME_SAVE_GRANULARITY_SECONDS + 1,
        now=datetime(2026, 3, 10, 9, 16),
        delta=EconomicsDelta(),
    )
    coordinator._async_schedule_economics_save.assert_called_once()


async def test_a_failed_update_drops_the_riemann_baseline(hass) -> None:
    """Ein fehlgeschlagener Basic-Read überspringt _accumulate_energy
    komplett - ohne Verwerfen der Baseline verbuchte der erste
    erfolgreiche Tick danach die gesamte Ausfallzeit als Energie und als
    beobachtete Zeit des Tages (Issue #131), obwohl nichts gemessen
    wurde."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    _tick_with_delta(
        coordinator,
        monotonic_value=1000.0 + 3600,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(),
    )
    assert coordinator._economics_current_day_observed_seconds == pytest.approx(3600.0)

    coordinator._async_read_basic = AsyncMock(side_effect=UpdateFailed("Modbus weg"))
    with pytest.raises(UpdateFailed):
        await coordinator._async_update_data()

    assert coordinator._energy_last_ts is None

    # Der erste Tick nach dem Ausfall setzt nur wieder die Zeitbasis -
    # die 12 Stunden Ausfall zählen nicht als beobachtete Zeit.
    _tick_with_delta(
        coordinator,
        monotonic_value=1000.0 + 3600 + 43_200,
        now=datetime(2026, 3, 10, 22, 0),
        delta=EconomicsDelta(),
    )

    assert coordinator._economics_current_day_observed_seconds == pytest.approx(3600.0)


async def test_a_restart_resumes_the_persisted_current_day(hass) -> None:
    """Der laufende Tag ist persistiert (EconomicsState.current_day/-
    Zähler) - ein Neustart mittendrin darf weder einen zusätzlichen
    Tagesabschluss erzeugen noch bereits akkumulierte Werte verwerfen."""
    started_at = dt_util.utcnow()
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    from custom_components.sax_power.infrastructure.economics_store import (
        EconomicsState,
    )

    coordinator._economics_store.async_load = AsyncMock(
        return_value=EconomicsState(
            grid_charge_cost_eur=0.0,
            pv_opportunity_cost_eur=0.0,
            avoided_grid_cost_eur=0.0,
            operating_result_high_water_eur=2.0,
            unvalued_inventory_kwh=0.0,
            unpriced_charge_kwh=0.0,
            unpriced_discharge_kwh=0.0,
            economics_started_at=started_at,
            current_day=date(2026, 3, 10),
            current_day_operating_result_eur=2.0,
            current_day_priced_charge_kwh=0.0,
            current_day_unpriced_charge_kwh=0.0,
            current_day_priced_discharge_kwh=1.0,
            current_day_unpriced_discharge_kwh=0.0,
        )
    )
    await coordinator.async_load_economics_state()
    assert coordinator._economics_current_day == date(2026, 3, 10)

    # Erster Refresh nach dem Neustart setzt nur die Zeitbasis (wie beim
    # allerersten Tick nach jedem Neustart) - noch ohne Delta.
    _tick_on(coordinator, monotonic_value=500.0, now=datetime(2026, 3, 10, 19, 30))

    # Neustart am selben Tag: kein Abschluss, Zähler laufen weiter.
    _tick_with_delta(
        coordinator,
        monotonic_value=1000.0,
        now=datetime(2026, 3, 10, 20, 0),
        # Der Rohwert steigt von 0 auf 3 EUR; der Tageswert folgt exakt
        # diesem signierten Delta und nicht dem gespeicherten Diagnose-Peak.
        delta=EconomicsDelta(avoided_grid_cost_delta=3.0),
    )
    assert coordinator._economics_day_results == ()
    assert coordinator._economics_current_day_operating_result_eur == pytest.approx(5.0)

    # Erster Tick am Folgetag schließt den (teils vor dem Neustart
    # akkumulierten) Tag mit dem vollständigen Ergebnis ab.
    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 11, 9, 0),
        delta=EconomicsDelta(),
    )
    assert len(coordinator._economics_day_results) == 1
    assert coordinator._economics_day_results[0].operating_result_eur == pytest.approx(
        5.0
    )
    assert coordinator._economics_day_results[0].priced_discharge_kwh == pytest.approx(
        1.0
    )


def test_roi_progress_and_remaining_are_computed_from_the_operating_result(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )

    assert data["economics_roi"] == pytest.approx(25.0)
    assert data["economics_amortization_progress"] == pytest.approx(25.0)
    assert data["economics_remaining_to_payback"] == pytest.approx(750.0)
    assert data["economics_net_savings_today"] == pytest.approx(250.0)


def test_negative_operating_result_produces_negative_roi_and_zero_progress(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(grid_charge_cost_delta=50.0),
    )

    assert data["economics_net_savings"] == pytest.approx(-50.0)
    assert data["economics_net_savings_today"] == pytest.approx(-50.0)
    assert data["economics_roi"] == pytest.approx(-5.0)
    assert data["economics_amortization_progress"] == pytest.approx(0.0)
    assert data["economics_remaining_to_payback"] == pytest.approx(1050.0)


def test_prior_result_counts_towards_the_amortization_but_not_the_balance(
    hass,
) -> None:
    """Der vor der Integration erwirtschaftete Ertrag verschiebt ROI,
    Fortschritt und Restbetrag, lässt die gemessene Netto-Ersparnis und das
    Tagesergebnis aber unangetastet (REQ-ECONOMICS-AMORTIZATION): Die
    Ersparnis-Verlaufsgrafik wertet economics_net_savings über `change`
    aus - ein Offset dort erschiene als Tagesertrag."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {
        **_INVESTMENT_OPTIONS,
        CONF_ECONOMICS_PRIOR_RESULT: 400.0,
    }
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )

    # 250 EUR gemessen + 400 EUR Vorlauf = 650 von 1000 EUR.
    assert data["economics_roi"] == pytest.approx(65.0)
    assert data["economics_amortization_progress"] == pytest.approx(65.0)
    assert data["economics_remaining_to_payback"] == pytest.approx(350.0)

    # Unverändert die reine Messung.
    assert data["economics_net_savings"] == pytest.approx(250.0)
    assert data["economics_net_savings_today"] == pytest.approx(250.0)


def test_prior_result_can_complete_the_payback_on_its_own(hass) -> None:
    """Ein Vorlauf, der zusammen mit dem gemessenen Ergebnis die
    Investitionskosten erreicht, schließt die Amortisation ab - der
    Fortschritt wird dabei wie bisher auf 100 % geklemmt, der ROI nicht."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {
        **_INVESTMENT_OPTIONS,
        CONF_ECONOMICS_PRIOR_RESULT: 900.0,
    }
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )

    assert data["economics_roi"] == pytest.approx(115.0)
    assert data["economics_amortization_progress"] == pytest.approx(100.0)
    assert data["economics_remaining_to_payback"] == pytest.approx(0.0)


def test_an_out_of_range_prior_result_is_ignored_instead_of_clamped(hass) -> None:
    """Ein von Hand verstellter Vorlauf außerhalb des Wertebereichs gilt
    wie ein fehlender - ein stillschweigend geklammerter Betrag wäre
    schlechter als gar keiner, weil er unbemerkt in die Amortisation
    einginge."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {
        **_INVESTMENT_OPTIONS,
        CONF_ECONOMICS_PRIOR_RESULT: -50.0,
    }
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )

    assert data["economics_roi"] == pytest.approx(25.0)


def test_prior_result_alone_does_not_produce_an_roi_without_a_balance(hass) -> None:
    """Ohne laufende Bilanz bleiben die Amortisationssensoren unbekannt,
    auch mit hinterlegtem Vorlauf: Ein ROI aus reiner Handeingabe neben
    lauter unbekannten Geldwerten wäre irreführend."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {
        **_INVESTMENT_OPTIONS,
        CONF_ECONOMICS_PRIOR_RESULT: 400.0,
    }

    data: dict[str, object] = {}
    coordinator._publish_amortization(data, monetary_available=True)

    assert data["economics_roi"] is None
    assert data["economics_amortization_progress"] is None
    assert data["economics_remaining_to_payback"] is None


def test_roi_attributes_reconcile_the_gap_to_net_savings(hass) -> None:
    """Die ROI-Attribute lösen auf, warum ROI und Netto-Ersparnis
    auseinanderfallen: Sie nennen den Vorlauf und - bewusst ohne ihn - den
    rein gemessenen Betrag, also genau die Zahl, die der Sensor
    economics_net_savings daneben zeigt."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {
        **_INVESTMENT_OPTIONS,
        CONF_ECONOMICS_PRIOR_RESULT: 400.0,
    }
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )

    attributes = data["economics_roi_attributes"]
    assert attributes["prior_result_eur"] == pytest.approx(400.0)
    assert attributes["measured_operating_result_eur"] == pytest.approx(250.0)
    assert attributes["measured_operating_result_eur"] == pytest.approx(
        data["economics_net_savings"]
    )
    # 250 + 400 = 650 von 1000 EUR - die Attribute erklären die 65 %.
    assert data["economics_roi"] == pytest.approx(65.0)


def test_later_costs_can_move_the_current_result_below_payback(hass) -> None:
    """Ein früherer Peak darf die aktuelle Amortisation nicht festhalten."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=1200.0),
    )
    data = _tick_with_delta(
        coordinator,
        monotonic_value=2500.0,
        now=datetime(2026, 3, 10, 18, 0),
        delta=EconomicsDelta(grid_charge_cost_delta=300.0),
    )
    assert coordinator.economics_diagnostics["operating_result_raw_eur"] == (
        pytest.approx(900.0)
    )
    assert data["economics_operating_result"] == pytest.approx(900.0)
    assert data["economics_net_savings"] == pytest.approx(900.0)
    assert data["economics_roi"] == pytest.approx(90.0)
    assert data["economics_amortization_progress"] == pytest.approx(90.0)
    assert data["economics_remaining_to_payback"] == pytest.approx(100.0)
    assert data["economics_net_savings_today"] == pytest.approx(900.0)

    # Höhere Investitionskosten wirken unmittelbar auf den Restbetrag.
    coordinator.options = {
        **_INVESTMENT_OPTIONS,
        CONF_ECONOMICS_INVESTMENT_COST: 5000.0,
    }
    data = _tick_on(
        coordinator, monotonic_value=3000.0, now=datetime(2026, 3, 10, 19, 0)
    )
    assert data["economics_remaining_to_payback"] == pytest.approx(4100.0)


def test_net_savings_today_publishes_the_timestamp_of_its_daily_reset(hass) -> None:
    """economics_net_savings_today ist ein zyklisch zurückgesetzter
    total-Sensor: ohne last_reset verbucht die Langzeitstatistik den
    Sprung auf 0 um Mitternacht als negativen Zuwachs in Höhe des
    Tagesergebnisses (Issue #133)."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=2.5),
    )

    assert data["economics_net_savings_today"] == pytest.approx(2.5)
    assert data["economics_net_savings_today_last_reset"] == (
        coordinator._economics_started_at
    )

    # Mitternacht: der Tageswert beginnt wieder bei 0 - der Reset-Zeitpunkt
    # zieht mit und macht den Sprung als Reset erkennbar.
    data = _tick_with_delta(
        coordinator,
        monotonic_value=3000.0,
        now=datetime(2026, 3, 11, 0, 10),
        delta=EconomicsDelta(),
    )

    assert data["economics_net_savings_today"] == pytest.approx(0.0)
    assert data["economics_net_savings_today_last_reset"] == dt_util.start_of_local_day(
        date(2026, 3, 11)
    )


def test_net_savings_today_last_reset_survives_a_tariff_pause(hass) -> None:
    """Während einer Tarifpause blendet nur der Geldwert aus; der
    Reset-Zeitpunkt läuft weiter mit, damit der Sensor nach dem
    Reaktivieren nicht ohne Reset-Bezug wieder auftaucht (ein
    unknown-Zustand fließt ohnehin nicht in die Statistik)."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    coordinator.options = {CONF_ECONOMICS_INVESTMENT_COST: 1000.0}
    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(),
    )

    assert data["economics_net_savings_today"] is None
    assert data["economics_net_savings_today_last_reset"] == (
        coordinator._economics_started_at
    )


def test_net_savings_today_last_reset_is_none_without_investment_cost(hass) -> None:
    """Ohne Investitionskosten ist der Sensor selbst abgeschaltet - dann
    gibt es auch keinen Reset-Zeitpunkt zu melden."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=2.5),
    )

    assert data["economics_net_savings_today"] is None
    assert data["economics_net_savings_today_last_reset"] is None


def test_roi_sensors_are_none_without_a_configured_investment_cost(hass) -> None:
    """Ohne Investitionskosten liefern alle vier Sensoren None."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )

    assert data["economics_roi"] is None
    assert data["economics_amortization_progress"] is None
    assert data["economics_remaining_to_payback"] is None
    assert data["economics_net_savings_today"] is None


def test_roi_and_net_savings_today_hide_during_a_tariff_pause_but_survive_it(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )

    coordinator.options = {}
    data = _tick_on(
        coordinator, monotonic_value=3000.0, now=datetime(2026, 3, 10, 18, 0)
    )
    assert data["economics_roi"] is None
    assert data["economics_net_savings_today"] is None
    # Interner Stand bleibt erhalten.
    assert coordinator._economics_current_day_operating_result_eur == pytest.approx(
        250.0
    )

    coordinator.options = _INVESTMENT_OPTIONS
    data = _tick_on(
        coordinator, monotonic_value=4000.0, now=datetime(2026, 3, 10, 19, 0)
    )
    assert data["economics_roi"] == pytest.approx(25.0)
    assert data["economics_net_savings_today"] == pytest.approx(250.0)


def test_investment_cost_change_takes_effect_immediately_without_altering_history(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )
    assert data["economics_roi"] == pytest.approx(25.0)  # 250 / 1000 EUR

    coordinator.options = {
        **_FIXED_TARIFF_OPTIONS,
        CONF_ECONOMICS_INVESTMENT_COST: 500.0,
    }
    data = _tick_on(
        coordinator, monotonic_value=3000.0, now=datetime(2026, 3, 10, 18, 0)
    )
    assert data["economics_roi"] == pytest.approx(50.0)  # 250 / 500 EUR, sofort wirksam
    # Der bereits akkumulierte operative Betrag ist unverändert geblieben.
    assert coordinator._economics_avoided_grid_cost_eur == pytest.approx(250.0)

    coordinator.options = _FIXED_TARIFF_OPTIONS
    data = _tick_on(
        coordinator, monotonic_value=4000.0, now=datetime(2026, 3, 10, 19, 0)
    )
    assert data["economics_roi"] is None


# -- Datenqualität/Diagnose (REQ-ECONOMICS-OBSERVABILITY) --------------------
_BROKEN_FIXED_TARIFF_OPTIONS = {
    CONF_ECONOMICS_TARIFF_TYPE: TariffType.FIXED.value,
    CONF_ECONOMICS_FEED_IN_PRICE: 0.08,
    # CONF_ECONOMICS_FIXED_IMPORT_PRICE fehlt bewusst -> TARIFF_INCOMPLETE.
}


def _mark_origin_initialized(coordinator) -> None:
    coordinator._energy_grid_charged_kwh = 0.0
    coordinator._energy_pv_charged_kwh = 0.0


def test_economics_status_is_disabled_without_a_tariff(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {}

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 9, 0)
    )

    assert data["economics_status"] == EconomicsStatus.DISABLED.value


def test_economics_status_needs_no_initial_battery_state(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS

    with (
        patch("custom_components.sax_power.coordinator.monotonic", return_value=1000.0),
        patch(
            "custom_components.sax_power.coordinator.dt_util.now",
            return_value=datetime(2026, 3, 10, 9, 0),
        ),
    ):
        data = {
            "storage_power_active": 0,
            "battery_soc": None,
            "battery_capacity": None,
        }
        accumulate_economics_interval(coordinator, data)

    assert coordinator._economics_started_at is not None
    assert coordinator._economics_unvalued_inventory_kwh == 0.0
    assert data["economics_status"] == EconomicsStatus.ORIGIN_UNAVAILABLE.value


def test_economics_status_is_active_once_healthy(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _mark_origin_initialized(coordinator)

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 9, 0)
    )

    assert data["economics_status"] == EconomicsStatus.ACTIVE.value


def test_economics_status_reports_storage_error(hass) -> None:
    """REQ-ECONOMICS-OBSERVABILITY: Fehlerstatus erlaubt den Bootstrap."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    coordinator._economics_storage_error = True

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 9, 0)
    )

    assert data["economics_status"] == EconomicsStatus.STORAGE_ERROR.value
    assert coordinator._economics_started_at is not None


def test_economics_status_price_unavailable_after_grace_period(hass) -> None:
    """Ein transienter Ausfall des dynamischen Preis-Sensors braucht die
    volle Karenzzeit, bevor der Status kippt."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _mark_origin_initialized(coordinator)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    with patch.object(
        coordinator.tariff_provider,
        "quote",
        return_value=QuoteResult(reason=QuoteUnavailable.PRICE_SENSOR_UNAVAILABLE),
    ):
        data = _tick_on(
            coordinator, monotonic_value=2000.0, now=datetime(2026, 3, 10, 10, 0)
        )
        assert data["economics_status"] != EconomicsStatus.PRICE_UNAVAILABLE.value

        data = _tick_on(
            coordinator,
            monotonic_value=2000.0 + ECONOMICS_PRICE_UNAVAILABLE_GRACE_PERIOD,
            now=datetime(2026, 3, 10, 12, 0),
        )
        assert data["economics_status"] == EconomicsStatus.PRICE_UNAVAILABLE.value


def test_economics_status_price_unavailable_immediately_for_broken_fixed_tariff(
    hass,
) -> None:
    """Ein ungültig gespeicherter Fest-/Zeitfenstertarif ist ein sofortiger
    Konfigurationsfehler - keine 6h-Karenzzeit."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _mark_origin_initialized(coordinator)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    coordinator.options = _BROKEN_FIXED_TARIFF_OPTIONS
    data = _tick_on(
        coordinator, monotonic_value=2000.0, now=datetime(2026, 3, 10, 10, 0)
    )

    assert data["economics_status"] == EconomicsStatus.PRICE_UNAVAILABLE.value


def test_energy_origin_attributes_publish_the_accounting_start(hass) -> None:
    """REQ-ENERGY-ORIGIN: Der Startzeitpunkt der Herkunftszählung hängt als
    Attribut an den Herkunftssensoren - Gegenstück zu economics_started_at.
    Ohne ihn lassen sich die verschieden alten Zähler und die Geldbilanz
    nicht auseinanderhalten (Anwenderbericht zu 2,44 kWh PV-Ladung neben
    0,0084 EUR PV-Opportunitätskosten)."""
    coordinator = _make_coordinator(hass, _make_client())
    started_at = datetime(2026, 3, 1, 8, 0, tzinfo=UTC)
    with patch(
        "custom_components.sax_power.coordinator.dt_util.utcnow",
        return_value=started_at,
    ):
        coordinator._bootstrap_energy_origin(None)

    data = {"storage_power_active": 0}
    accumulate_energy_samples(coordinator, data)

    assert data["energy_origin_attributes"] == {
        "origin_accounting_started_at": started_at.isoformat()
    }
    assert coordinator.energy_diagnostics["origin_accounting_started_at"] == (
        started_at.isoformat()
    )


def test_energy_origin_attributes_stay_empty_before_the_bootstrap(hass) -> None:
    """Ein noch nicht gelesener Store (Ladefehler) darf keinen erfundenen
    Startzeitpunkt melden - das Attribut ist dann ausdrücklich None."""
    coordinator = _make_coordinator(hass, _make_client())

    data = {"storage_power_active": 0}
    accumulate_energy_samples(coordinator, data)

    assert data["energy_origin_attributes"] == {"origin_accounting_started_at": None}


def test_economics_amounts_never_publish_a_negative_zero(hass) -> None:
    """Ein winziger negativer Rohbetrag darf nicht als "-0,0" erscheinen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=-0.00001),
    )

    assert coordinator._economics_avoided_grid_cost_eur == pytest.approx(-0.00001)
    for key in (
        "economics_operating_result",
        "economics_net_savings",
        "economics_avoided_grid_cost",
        "economics_roi",
        "economics_net_savings_today",
    ):
        # `== 0.0` allein trifft auch -0.0 - das Vorzeichen ist hier die
        # eigentliche Aussage.
        assert data[key] == 0.0, key
        assert math.copysign(1.0, data[key]) > 0, key


def test_economics_status_origin_unavailable_without_origin_counters(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    assert coordinator._energy_grid_charged_kwh is None

    data = _tick_on(
        coordinator, monotonic_value=2000.0, now=datetime(2026, 3, 10, 10, 0)
    )

    assert data["economics_status"] == EconomicsStatus.ORIGIN_UNAVAILABLE.value


def test_economics_status_partial_price_coverage_from_unpriced_charge(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _mark_origin_initialized(coordinator)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(
            priced_charge_kwh_delta=1.0, unpriced_charge_delta_kwh=1.0
        ),
    )

    assert data["economics_status"] == EconomicsStatus.PARTIAL_PRICE_COVERAGE.value
    attributes = data["economics_status_attributes"]
    assert attributes["charge_price_coverage_percent"] == pytest.approx(50.0)
    assert attributes["reason"] == EconomicsStatus.PARTIAL_PRICE_COVERAGE.value


def test_economics_status_recovers_on_the_next_day_after_a_price_gap(hass) -> None:
    """partial_price_coverage meldet eine Lücke des LAUFENDEN Tages. Aus
    der Lifetime-Quote (die nie zurückgeht) wäre der Zustand dagegen nur
    noch über einen Bilanzneustart zu verlassen, der die gesamte
    Geldbilanz verwirft (Issue #134)."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _mark_origin_initialized(coordinator)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(
            priced_charge_kwh_delta=1.0, unpriced_charge_delta_kwh=1.0
        ),
    )
    assert data["economics_status"] == EconomicsStatus.PARTIAL_PRICE_COVERAGE.value

    # Nächster Kalendertag, wieder vollständig bepreist: der Tagesbucket
    # startet bei 0/0, der Zustand kehrt zurück auf active.
    data = _tick_with_delta(
        coordinator,
        monotonic_value=3000.0,
        now=datetime(2026, 3, 11, 0, 10),
        delta=EconomicsDelta(priced_charge_kwh_delta=1.0),
    )

    assert data["economics_status"] == EconomicsStatus.ACTIVE.value
    attributes = data["economics_status_attributes"]
    assert attributes["charge_price_coverage_percent_today"] == pytest.approx(100.0)
    # Die Lifetime-Quote bleibt als Langzeitinformation erhalten - sie ist
    # nur kein Zustandsauslöser mehr.
    assert attributes["charge_price_coverage_percent"] == pytest.approx(66.7)


@pytest.mark.parametrize(
    ("priced_kwh", "unpriced_kwh", "expected_coverage"),
    [
        # Relativ verschwindende Lücke an einem energiereichen Tag.
        pytest.param(100.0, 0.001, 100.0, id="relatively_negligible"),
        # Erster Tick nach einem Neustart: der Tagesbucket ist noch leer,
        # die relative Quote steht dadurch auf 0 % - 10 Wh dürfen den
        # Sensor trotzdem nicht den ganzen Tag warnen lassen.
        pytest.param(0.0, 0.01, 0.0, id="tiny_gap_in_an_almost_empty_day"),
    ],
)
def test_economics_status_tolerates_a_negligible_unpriced_share(
    hass, priced_kwh: float, unpriced_kwh: float, expected_coverage: float
) -> None:
    """Eine einzelne unbepreiste Kilowattstunde (z. B. der erste Tick nach
    einem Neustart, bevor die Preis-Integration ihre Entity angelegt hat)
    darf den Sensor nicht auf partial_price_coverage kippen."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _mark_origin_initialized(coordinator)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(
            priced_charge_kwh_delta=priced_kwh,
            unpriced_charge_delta_kwh=unpriced_kwh,
        ),
    )

    assert data["economics_status"] == EconomicsStatus.ACTIVE.value
    assert data["economics_status_attributes"][
        "charge_price_coverage_percent_today"
    ] == pytest.approx(expected_coverage)


def test_economics_status_stays_active_while_unvalued_inventory_is_discharged(
    hass,
) -> None:
    """Entladung aus dem unbewerteten Bestand ist weder bepreiste noch
    unbepreiste Entladung: gemeldet wird die Lücke an dem Tag, an dem die
    nicht bepreisbare LADUNG stattfand. Ein späterer Tag, an dem dieser
    Bestand entladen wird, ist rechnerisch einwandfrei (Ergebnis korrekt
    0 EUR, nicht unbekannt) und bleibt deshalb active."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    _mark_origin_initialized(coordinator)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))

    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 10, 0),
        delta=EconomicsDelta(
            unpriced_charge_delta_kwh=10.0, unvalued_inventory_delta_kwh=10.0
        ),
    )
    assert data["economics_status"] == EconomicsStatus.PARTIAL_PRICE_COVERAGE.value

    data = _tick_with_delta(
        coordinator,
        monotonic_value=3000.0,
        now=datetime(2026, 3, 11, 10, 0),
        delta=EconomicsDelta(unvalued_inventory_delta_kwh=-10.0),
    )

    assert data["economics_status"] == EconomicsStatus.ACTIVE.value
    assert data["economics_net_savings_today"] == pytest.approx(0.0)


def test_economics_status_attributes_contain_expected_diagnostics(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _mark_origin_initialized(coordinator)

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 9, 0)
    )

    attributes = data["economics_status_attributes"]
    assert attributes["tariff_type"] == "fixed"
    assert attributes["price_sensor_entity_id"] is None
    assert attributes["economics_started_at"] is not None
    assert attributes["current_import_price_eur_kwh"] == pytest.approx(0.30)
    assert attributes["feed_in_price_eur_kwh"] == pytest.approx(0.08)


# -- Kontrollierter Bilanzneustart (REQ-ECONOMICS-OBSERVABILITY) -------------
async def test_restart_economics_accounting_rejects_when_disabled(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {}

    with pytest.raises(ServiceValidationError):
        await coordinator.async_restart_economics_accounting()


async def test_restart_economics_accounting_rejects_before_first_bootstrap(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS

    with pytest.raises(ServiceValidationError):
        await coordinator.async_restart_economics_accounting()


async def test_restart_economics_accounting_needs_no_current_battery_data(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    coordinator._economics_store.async_reset = AsyncMock(return_value=True)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    coordinator.data = {}

    async with coordinator._charge_control_lock, coordinator._write_lock:
        await asyncio.wait_for(coordinator.async_restart_economics_accounting(), 0.2)

    assert coordinator._economics_unvalued_inventory_kwh == 0.0


async def test_restart_economics_accounting_resets_money_but_not_energy(hass) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    coordinator._economics_store.async_reset = AsyncMock(return_value=True)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )
    coordinator._economics_payback_achieved_at = dt_util.utcnow()
    coordinator._energy_charged_kwh = 12.5
    coordinator._energy_discharged_kwh = 9.0
    coordinator._energy_grid_charged_kwh = 5.0
    coordinator.data = {"battery_capacity": 10000, "battery_soc": 50}

    await coordinator.async_restart_economics_accounting(reason="Testneustart")

    assert coordinator._economics_avoided_grid_cost_eur == 0.0
    assert coordinator._economics_grid_charge_cost_eur == 0.0
    assert coordinator._economics_pv_opportunity_cost_eur == 0.0
    assert coordinator._economics_operating_result_high_water_eur == 0.0
    assert coordinator._economics_unpriced_charge_kwh == 0.0
    assert coordinator._economics_priced_charge_kwh == 0.0
    assert coordinator._economics_day_results == ()
    assert coordinator._economics_current_day is None
    assert coordinator._economics_payback_achieved_at is None
    assert coordinator._economics_unvalued_inventory_kwh == 0.0
    # Energie-/Herkunftszähler aus REQ-ENERGY-ORIGIN bleiben unangetastet.
    assert coordinator._energy_charged_kwh == 12.5
    assert coordinator._energy_discharged_kwh == 9.0
    assert coordinator._energy_grid_charged_kwh == 5.0
    coordinator._economics_store.async_reset.assert_awaited_once()
    reset_state = coordinator._economics_store.async_reset.await_args.args[0]
    assert reset_state.operating_result_high_water_eur == 0.0


async def test_restart_mid_day_moves_the_last_reset_of_net_savings_today(hass) -> None:
    """Ein Bilanzneustart markiert beide zurückgesetzten Recorder-Totals."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _INVESTMENT_OPTIONS
    coordinator._economics_store.async_reset = AsyncMock(return_value=True)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    data = _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )
    assert data["economics_net_savings_today"] == pytest.approx(250.0)
    assert data["economics_net_savings"] == pytest.approx(250.0)
    previous_started_at = coordinator._economics_started_at
    assert data["economics_net_savings_today_last_reset"] == previous_started_at
    assert data["economics_balance_last_reset"] == previous_started_at
    assert data["economics_net_savings_last_reset"] == previous_started_at

    coordinator.data = {"battery_capacity": 10000, "battery_soc": 50}
    restarted_at = datetime(2026, 3, 10, 16, 0, tzinfo=UTC)
    with patch(
        "custom_components.sax_power.coordinator.dt_util.utcnow",
        return_value=restarted_at,
    ):
        await coordinator.async_restart_economics_accounting()

    data = _tick_with_delta(
        coordinator,
        monotonic_value=3000.0,
        now=datetime(2026, 3, 10, 17, 0),
        delta=EconomicsDelta(),
    )

    assert data["economics_net_savings_today"] == pytest.approx(0.0)
    assert data["economics_net_savings_today_last_reset"] == restarted_at
    assert data["economics_net_savings"] == pytest.approx(0.0)
    assert data["economics_balance_last_reset"] == restarted_at
    assert data["economics_net_savings_last_reset"] == restarted_at

    # Am Folgetag zählt wieder der Tagesbeginn - der (ältere) Neustart darf
    # den Reset-Zeitpunkt nicht dauerhaft festhalten.
    data = _tick_with_delta(
        coordinator,
        monotonic_value=4000.0,
        now=datetime(2026, 3, 11, 0, 10),
        delta=EconomicsDelta(),
    )
    assert data["economics_net_savings_today_last_reset"] == dt_util.start_of_local_day(
        date(2026, 3, 11)
    )
    assert data["economics_net_savings_last_reset"] == restarted_at
    assert data["economics_balance_last_reset"] == restarted_at


async def test_restart_economics_accounting_keeps_old_state_if_save_fails(
    hass,
) -> None:
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    coordinator._economics_store.async_reset = AsyncMock(return_value=False)
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )
    coordinator.data = {"battery_capacity": 10000, "battery_soc": 50}

    with pytest.raises(HomeAssistantError):
        await coordinator.async_restart_economics_accounting()

    assert coordinator._economics_avoided_grid_cost_eur == pytest.approx(250.0)
    assert coordinator._economics_operating_result_high_water_eur == pytest.approx(
        250.0
    )


async def test_restart_economics_accounting_keeps_old_state_if_write_is_silently_lost(
    hass,
) -> None:
    """Home Assistants Store fängt eine echte WriteError intern ab und
    kehrt regulär zurück (siehe EconomicsStateStore-Klassen-Docstring) -
    ohne die Lese-Rückprobe in EconomicsStateStore._write_and_verify würde
    async_reset hier fälschlich True melden, obwohl der Neustart nie auf
    der Platte gelandet ist. Anders als
    test_restart_economics_accounting_keeps_old_state_if_save_fails (mockt
    EconomicsStateStore.async_reset direkt) verwendet dieser Test die
    echte EconomicsStateStore und simuliert den Fehler erst eine Ebene
    tiefer, im zugrunde liegenden Home-Assistant-Store."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _FIXED_TARIFF_OPTIONS
    _bootstrap_economics_on(coordinator, now=datetime(2026, 3, 10, 9, 0))
    _tick_with_delta(
        coordinator,
        monotonic_value=2000.0,
        now=datetime(2026, 3, 10, 15, 0),
        delta=EconomicsDelta(avoided_grid_cost_delta=250.0),
    )
    coordinator.data = {"battery_capacity": 10000, "battery_soc": 50}
    coordinator._economics_store._store.async_save = AsyncMock()
    coordinator._economics_store._store.async_load = AsyncMock(
        return_value={"stale": True}
    )

    with pytest.raises(HomeAssistantError):
        await coordinator.async_restart_economics_accounting()

    assert coordinator._economics_avoided_grid_cost_eur == pytest.approx(250.0)
    assert coordinator._economics_operating_result_high_water_eur == pytest.approx(
        250.0
    )


# --------------------------------------------------------------------------
# Anzeige des Tarifplans (REQ-VUE-SAVINGS)
# --------------------------------------------------------------------------
_TOU_TARIFF_OPTIONS = {
    CONF_ECONOMICS_TARIFF_TYPE: TariffType.TIME_OF_USE.value,
    CONF_ECONOMICS_FEED_IN_PRICE: 0.08,
    CONF_ECONOMICS_TOU_BASE_PRICE: 0.30,
    economics_tou_window_key(1): {
        CONF_ECONOMICS_WINDOW_START: "22:00:00",
        CONF_ECONOMICS_WINDOW_END: "06:00:00",
        CONF_ECONOMICS_WINDOW_PRICE: 0.21,
    },
    economics_tou_window_key(2): {
        CONF_ECONOMICS_WINDOW_START: "06:00:00",
        CONF_ECONOMICS_WINDOW_END: "08:00:00",
        CONF_ECONOMICS_WINDOW_PRICE: 0.41,
    },
}


def test_tariff_plan_attributes_show_the_active_window(hass) -> None:
    """Der Preiswert allein sagt nicht, welches Fenster ihn liefert und
    wann er sich wieder ändert - der Sensor trägt beides als Attribute."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _TOU_TARIFF_OPTIONS

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 23, 30)
    )

    attributes = data["economics_price_attributes"]
    assert attributes["tariff_type"] == "time_of_use"
    assert attributes["quote_source"] == "time_of_use_window"
    assert attributes["unavailable_reason"] is None
    assert attributes["active_window"] == {
        "start": "22:00:00",
        "end": "06:00:00",
        "price_eur_kwh": 0.21,
    }
    assert data["economics_current_import_price"] == pytest.approx(0.21)
    # Das Fenster läuft über Mitternacht: der nächste Wechsel liegt am
    # Folgetag um 06:00 Ortszeit.
    assert attributes["next_price_change_at"].startswith("2026-03-11T06:00:00")


def test_tariff_plan_attributes_list_windows_sorted_by_start(hass) -> None:
    """REQ-TIME-OF-USE-CHARGE-SOURCE: Sortierter Plan markiert den Niedertarif."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = _TOU_TARIFF_OPTIONS

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 12, 0)
    )

    attributes = data["economics_price_attributes"]
    assert attributes["base_price_eur_kwh"] == pytest.approx(0.30)
    assert attributes["feed_in_price_eur_kwh"] == pytest.approx(0.08)
    assert attributes["windows"] == [
        {
            "start": "06:00:00",
            "end": "08:00:00",
            "price_eur_kwh": 0.41,
            "low_tariff": False,
        },
        {
            "start": "22:00:00",
            "end": "06:00:00",
            "price_eur_kwh": 0.21,
            "low_tariff": True,
        },
    ]
    # Mittags gilt der Grundpreis - kein Fenster darf als aktiv gelten.
    assert attributes["active_window"] is None
    assert attributes["quote_source"] == "time_of_use_base"
    assert attributes["low_tariff_price_eur_kwh"] == pytest.approx(0.21)
    assert attributes["base_price_is_low_tariff"] is False
    assert attributes["low_tariff_active"] is False
    assert attributes["low_tariff_valid_until"] is None


def test_tariff_plan_attributes_are_empty_for_a_fixed_tariff(hass) -> None:
    """Zeitfenster einer früheren Konfiguration bleiben zwar in den
    Options stehen, gelten aber nicht mehr - ein sichtbarer Tarifplan, der
    gar nicht gilt, wäre irreführender als gar keiner."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {**_TOU_TARIFF_OPTIONS, **_FIXED_TARIFF_OPTIONS}

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 23, 30)
    )

    attributes = data["economics_price_attributes"]
    assert attributes["tariff_type"] == "fixed"
    assert attributes["windows"] is None
    assert attributes["base_price_eur_kwh"] is None
    assert attributes["feed_in_price_eur_kwh"] == pytest.approx(0.08)
    assert attributes["active_window"] is None
    # Ein Festpreis gilt unbegrenzt und wechselt deshalb nie.
    assert attributes["next_price_change_at"] is None


def test_tariff_plan_attributes_name_the_reason_without_a_price(hass) -> None:
    """Ohne Preis muss die Karte erklären können, warum - der Grund ist
    derselbe maschinenlesbare QuoteUnavailable wie überall sonst."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {}

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 23, 30)
    )

    attributes = data["economics_price_attributes"]
    assert attributes["tariff_type"] == "disabled"
    assert attributes["quote_source"] is None
    assert attributes["unavailable_reason"] == "tariff_disabled"
    assert data["economics_current_import_price"] is None


def test_tariff_plan_reports_no_price_change_without_windows(hass) -> None:
    """Alle acht Gruppen leer zu lassen ist eine gültige Konfiguration; sie
    verhält sich dann wie ein Festpreis. Der zugrunde liegende Quote trägt
    dort trotzdem den bloßen Tagesumbruch als Gültigkeitsende
    (domain.tariff._segment_bounds) - als "nächster Preiswechsel" gemeldet
    wäre das ein Wechsel um Mitternacht, den es nicht gibt."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {
        CONF_ECONOMICS_TARIFF_TYPE: TariffType.TIME_OF_USE.value,
        CONF_ECONOMICS_FEED_IN_PRICE: 0.08,
        CONF_ECONOMICS_TOU_BASE_PRICE: 0.30,
    }

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 14, 0)
    )

    attributes = data["economics_price_attributes"]
    assert data["economics_current_import_price"] == pytest.approx(0.30)
    assert attributes["windows"] == []
    assert attributes["next_price_change_at"] is None


def test_tariff_plan_marks_no_active_window_without_a_price(hass) -> None:
    """Ein von Hand bearbeiteter Store kann Fenster ohne Grundpreis
    enthalten (TARIFF_INCOMPLETE). Dann gilt gerade gar kein Preis - kein
    Fenster darf als "jetzt geltend" erscheinen, die Fensterliste bleibt
    für die Fehlersuche aber sichtbar."""
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.options = {
        CONF_ECONOMICS_TARIFF_TYPE: TariffType.TIME_OF_USE.value,
        CONF_ECONOMICS_FEED_IN_PRICE: 0.08,
        # Grundpreis fehlt bewusst.
        economics_tou_window_key(1): {
            CONF_ECONOMICS_WINDOW_START: "22:00:00",
            CONF_ECONOMICS_WINDOW_END: "06:00:00",
            CONF_ECONOMICS_WINDOW_PRICE: 0.21,
        },
    }

    data = _tick_on(
        coordinator, monotonic_value=1000.0, now=datetime(2026, 3, 10, 23, 0)
    )

    attributes = data["economics_price_attributes"]
    assert data["economics_current_import_price"] is None
    assert attributes["unavailable_reason"] == "tariff_incomplete"
    assert attributes["active_window"] is None
    assert attributes["next_price_change_at"] is None
    assert attributes["low_tariff_price_eur_kwh"] is None
    assert attributes["base_price_is_low_tariff"] is False
    assert attributes["low_tariff_active"] is False
    assert attributes["low_tariff_valid_until"] is None
    assert attributes["windows"] == [
        {
            "start": "22:00:00",
            "end": "06:00:00",
            "price_eur_kwh": 0.21,
            "low_tariff": False,
        }
    ]


_HYSTERESIS_CASES = [
    pytest.param(
        "_timed_charge_pv_surplus_cycles",
        {"smartmeter_power": -800},
        {"_timed_charge_enabled": True},
        "_timed_charge_active",
        True,
        False,
        id="timed-pv-surplus",
    ),
    pytest.param(
        "_max_soc_grid_import_wait_cycles",
        {"soc": 85, "smartmeter_power": 800},
        {"_max_soc": 80},
        "_max_soc_clamped",
        True,
        False,
        id="max-soc-grid-import",
    ),
    pytest.param(
        "_max_soc_recharge_confirm_cycles",
        {"soc": 80, "storage_power_active": -800},
        {"_max_soc": 80, "_max_soc_released_for_discharge": True},
        "_max_soc_clamped",
        False,
        True,
        id="max-soc-recharge",
    ),
    pytest.param(
        "_grid_serving_charge_confirm_cycles",
        {"smartmeter_power": -800, "storage_power_active": -800},
        {"_grid_serving_enabled": True},
        "_grid_serving_setpoint_active",
        False,
        True,
        id="grid-serving-charge",
    ),
    pytest.param(
        "_grid_serving_release_confirm_cycles",
        {},
        {"_grid_serving_enabled": True, "_grid_serving_setpoint_active": True},
        "_grid_serving_setpoint_active",
        True,
        False,
        id="grid-serving-release",
    ),
    pytest.param(
        "_grid_serving_import_confirm_cycles",
        {"smartmeter_power": 800},
        {
            "_grid_serving_enabled": True,
            "_grid_serving_setpoint_active": True,
            "_grid_serving_wait_cycles": 100,
        },
        "_grid_serving_setpoint_active",
        True,
        False,
        id="grid-serving-import",
    ),
]


@pytest.mark.parametrize(
    ("counter", "measurements", "settings", "state", "before", "after"),
    _HYSTERESIS_CASES,
)
@pytest.mark.parametrize("interrupt_sample", [False, True], ids=["events", "missing"])
async def test_hysteresis_counts_fresh_measurements_not_repeated_evaluations(
    hass,
    counter: str,
    measurements: dict[str, int],
    settings: dict[str, int | bool],
    state: str,
    before: bool,
    after: bool,
    interrupt_sample: bool,
) -> None:
    """REQ-TIMED-SOC-CHARGE / REQ-GRID-SERVING-CHARGE / REQ-DYNAMIC-PRICE-CHARGE:
    Events/Setter bestätigen keine Messausreißer; fehlende Werte resetten sofort.
    """
    coordinator = _make_coordinator(hass, _make_client())
    coordinator.data = {
        "soc": 50,
        "smartmeter_power": 0,
        "storage_power_active": 0,
        "ic_max_power_reference": 4600,
        "ic_timeout": 300,
        "ic_control_mode": SUN_IC_CONTROL_MODE_SMARTMETER,
        **measurements,
    }
    coordinator._timed_charge_start = coordinator._grid_serving_start = dt_time(10)
    coordinator._timed_charge_end = coordinator._grid_serving_end = dt_time(18)
    for name, value in settings.items():
        setattr(coordinator, name, value)

    try:
        with _patched_now(12):
            # Ohne einen erfolgreichen HIGH-Read existiert noch keine Bestätigung.
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert getattr(coordinator, counter) == 0

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert getattr(coordinator, counter) == 1
            assert getattr(coordinator, state) is before

            for _ in range(3):
                await coordinator.async_apply_price_plan()
                await coordinator.async_set_max_soc(coordinator._max_soc)
                assert getattr(coordinator, counter) == 1
                assert getattr(coordinator, state) is before

            if interrupt_sample:
                saved = coordinator.data.copy()
                coordinator.data.pop("smartmeter_power")
                coordinator.data.pop("storage_power_active")
                # Ein fehlgeschlagener HIGH-Read erhöht die Revision nicht.
                await coordinator.async_apply_price_plan()
                assert getattr(coordinator, counter) == 0
                coordinator.data.update(saved)
                await coordinator.async_apply_price_plan()
                assert getattr(coordinator, counter) == 0
                coordinator._high_sample_revision += 1
                await coordinator._async_enforce_grid_charge(coordinator.data)
                assert getattr(coordinator, counter) == 1
                assert getattr(coordinator, state) is before

            coordinator._high_sample_revision += 1
            await coordinator._async_enforce_grid_charge(coordinator.data)
            assert getattr(coordinator, state) is after
    finally:
        await coordinator.async_shutdown(reset_device=False)
