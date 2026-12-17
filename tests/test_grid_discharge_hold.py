"""REQ-TIMED-SOC-CHARGE: measured grid energy belongs to the whole cheap period."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from pymodbus.exceptions import ModbusException, ModbusIOException

from custom_components.sax_power.application.timed_discharge import (
    DYNAMIC_SOURCE,
    TimedDischargeState,
)
from custom_components.sax_power.const import (
    CONF_FIXED_TIME_CHARGE_ENABLED,
    CONF_FIXED_TIME_CHARGE_START,
    PRICE_STRATEGY_ABSOLUTE,
    PRICE_STRATEGY_RELATIVE,
    PRICE_STRATEGY_SMART,
    REG_SUN_IC_CONTROL_MODE,
    REG_SUN_IC_POWER_SETPOINT_PCT,
    SUN_IC_CONTROL_MODE_SETPOINT,
    SUN_IC_CONTROL_MODE_SMARTMETER,
)
from custom_components.sax_power.coordinator import SaxPowerCoordinator
from custom_components.sax_power.domain.tariff import TariffType
from custom_components.sax_power.price_optimizer import PriceSlot

from .test_fixed_time_charge import _at, _coordinator
from .test_price_charge_deadline import BERLIN, Clock, _prices, _writes
from .test_price_charge_deadline import system as system
from .test_tariff_charge_coordinator import _options
from .test_timed_discharge_coordinator import _evaluate, _sample

type PriceSystem = tuple[SaxPowerCoordinator, MagicMock, Clock]
START = datetime(2026, 12, 17, 2, tzinfo=BERLIN)
END = START.replace(hour=5)
RELEASE = (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER)
ZERO = (REG_SUN_IC_POWER_SETPOINT_PCT, 0)
STRATEGIES = (PRICE_STRATEGY_ABSOLUTE, PRICE_STRATEGY_RELATIVE, PRICE_STRATEGY_SMART)


async def _measure_charge(coordinator: SaxPowerCoordinator) -> None:
    assert coordinator.sun_charge_active and coordinator._sun_charge_power < 0
    for _ in range(2):
        _sample(coordinator, storage_power_active=-4000, smartmeter_power=4500)
        await _evaluate(coordinator)
    assert coordinator._timed_discharge_state is not None
    assert coordinator._timed_discharge_state.expires_at == END.astimezone(UTC)


async def _start_price_charge(
    hass: HomeAssistant, system: PriceSystem, strategy: str
) -> None:
    coordinator, _, clock = system
    clock.now = START
    coordinator._price_charge_strategy = strategy
    coordinator._price_charge_hours = 1
    coordinator._price_charge_neutral_price = 0.30
    _prices(
        hass,
        *[
            (
                START + timedelta(minutes=15 * i),
                START + timedelta(minutes=15 * (i + 1)),
                0.10 if i < 12 else 0.40,
            )
            for i in range(16)
        ],
    )
    assert coordinator.price_planner.evaluate().charge_now
    await _evaluate(coordinator)
    await _measure_charge(coordinator)


@pytest.mark.parametrize("strategy", STRATEGIES)
@pytest.mark.parametrize("price_lost", [False, True])
async def test_whole_price_period_survives_replanning_and_budget_end(
    hass: HomeAssistant, system: PriceSystem, strategy: str, price_lost: bool
) -> None:
    """The smart plan becomes empty at the target, the relative plan at 03:00."""
    c, client, clock = system
    await _start_price_charge(hass, system, strategy)
    clock.now = START + timedelta(minutes=45)
    _sample(c, soc=90, storage_power_active=0, smartmeter_power=500)
    await _evaluate(c)
    assert _writes(client)[-1] == ZERO
    assert c._sun_charge_timed_discharge
    if price_lost:
        hass.states.async_set("sensor.deadline_price", "unavailable")
    clock.now += timedelta(seconds=30)
    await c.price_planner._async_interval_evaluate(clock.now)
    if strategy == PRICE_STRATEGY_SMART or price_lost:
        assert not c.price_planner.plan.charge_now
    assert c.sun_charge_active and c._sun_charge_power == 0
    assert await c._timed_discharge_store.async_load() == TimedDischargeState(
        END.astimezone(UTC), DYNAMIC_SOURCE, 90
    )
    for clock.now in (
        START + timedelta(minutes=53),
        START.replace(hour=3),
        END - timedelta(seconds=1),
    ):
        _sample(c, soc=89, storage_power_active=0, smartmeter_power=4500)
        await c.price_planner._async_interval_evaluate(clock.now)
        await _evaluate(c)
        assert not c.price_charge_active
        assert c.sun_charge_active and c._sun_charge_power == 0
        assert c._active_charge_deadline() is None
        assert RELEASE not in _writes(client)
    clock.now = END
    await c.price_planner._async_boundary_evaluate(clock.now)
    assert _writes(client)[-1] == RELEASE
    assert c._timed_discharge_state is None


async def test_measured_smart_hold_survives_reload_and_target_change(
    hass: HomeAssistant, system: PriceSystem
) -> None:
    c, client, clock = system
    await _start_price_charge(hass, system, PRICE_STRATEGY_SMART)
    clock.now += timedelta(minutes=45)
    _sample(c, soc=90, storage_power_active=0, smartmeter_power=500)
    await c.price_planner._async_interval_evaluate(clock.now)
    await c.async_shutdown()
    assert RELEASE not in _writes(client)
    assert _writes(client)[-1] == ZERO
    restored = SaxPowerCoordinator(
        hass, client, 64, 100, 10, c.entry_id, options=c.options
    )
    restored._price_charge_enabled = True
    restored._price_charge_strategy = PRICE_STRATEGY_SMART
    restored._max_soc = 90
    restored.data = c.data | {"soc": 89}
    try:
        await restored.async_load_timed_discharge_state()
        await restored.price_planner._async_interval_evaluate(clock.now)
        assert restored.price_planner.plan.charge_now
        assert not restored.price_charge_active
        assert restored.sun_charge_active and _writes(client)[-1] == ZERO
        await restored.async_set_max_soc(95)
        assert restored.price_charge_active
        assert restored._sun_charge_power < 0
        assert RELEASE not in _writes(client)
        assert restored._timed_discharge_is_active(clock.now)
    finally:
        await restored.async_shutdown()


@pytest.mark.parametrize("strategy", STRATEGIES)
async def test_shortened_plan_and_missing_soc_keep_original_deadline(
    hass: HomeAssistant, system: PriceSystem, strategy: str
) -> None:
    c, client, clock = system
    await _start_price_charge(hass, system, strategy)
    clock.now += timedelta(minutes=5)
    _prices(hass, (START, END, 0.40))
    if strategy == PRICE_STRATEGY_ABSOLUTE:
        await c.price_planner._async_interval_evaluate(clock.now)
    else:
        await c.async_set_price_charge_enabled(False)
    assert not c.price_charge_active
    assert _writes(client)[-1] == ZERO
    assert c._sun_charge_timed_discharge
    c._basic_read_failed = True
    await _evaluate(c)
    assert RELEASE not in _writes(client)
    assert c._timed_discharge_state.expires_at == END.astimezone(UTC)
    clock.now = END
    await _evaluate(c)
    assert _writes(client)[-1] == RELEASE


@pytest.mark.parametrize("manual", [False, True])
@pytest.mark.parametrize("dynamic", [False, True])
async def test_daily_and_manual_orders_do_not_release_the_low_tariff(
    hass: HomeAssistant, system: PriceSystem, manual: bool, dynamic: bool
) -> None:
    c, client, clock = system
    clock.now = START
    if dynamic:
        _prices(hass, (START, END, 0.10), (END, END + timedelta(hours=1), 0.40))
    else:
        c.options = _options("00:00:00", "05:00:00")
    c._timed_charge_enabled = not manual and not dynamic
    c._price_charge_enabled = not manual and dynamic
    c._timed_charge_max_soc = 75
    if not manual:
        c.options |= {
            CONF_FIXED_TIME_CHARGE_ENABLED: True,
            CONF_FIXED_TIME_CHARGE_START: "02:00:00",
        }
    c.price_planner.evaluate()
    if manual:
        await c.async_start_grid_charge(-4000)
    else:
        await _evaluate(c)
    await _measure_charge(c)
    clock.now += timedelta(minutes=45)
    _sample(c, soc=75, storage_power_active=0, smartmeter_power=500)
    if manual:
        await c.async_stop_grid_charge()
        assert not c.grid_charge_active
    else:
        await _evaluate(c)
        assert c._fixed_time_charge_state.completed
    assert _writes(client)[-1] == ZERO
    clock.now = END - timedelta(seconds=1)
    _sample(c, soc=74, storage_power_active=0, smartmeter_power=3500)
    await _evaluate(c)
    assert c._sun_charge_timed_discharge and c._sun_charge_power == 0
    assert RELEASE not in _writes(client)
    clock.now = END
    await _evaluate(c)
    assert _writes(client)[-1] == RELEASE


async def test_month_boundary_does_not_shorten_protection(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("Europe/Berlin")
    c = _coordinator(hass, tariff=TariffType.TIME_OF_USE)
    c.options = _options("22:00:00", "05:00:00")
    c._timed_charge_months = {12}
    c.data["soc"] = 10
    try:
        with _at("2026-12-31T23:00:00"):
            await _evaluate(c)
            for _ in range(2):
                _sample(c, storage_power_active=-4000, smartmeter_power=4500)
                await _evaluate(c)
        with _at("2027-01-01T00:00:00"):
            _sample(c, soc=80, storage_power_active=0, smartmeter_power=400)
            await _evaluate(c)
            assert c._sun_charge_timed_discharge
            assert _writes(c.client)[-1] == ZERO
            assert RELEASE not in _writes(c.client)
        with _at("2027-01-01T05:00:00"):
            await _evaluate(c)
            assert _writes(c.client)[-1] == RELEASE
    finally:
        await c.async_shutdown()


@pytest.mark.parametrize("already_at_zero", [False, True])
async def test_failed_manual_stop_does_not_claim_confirmation(
    system: PriceSystem, hass: HomeAssistant, already_at_zero: bool
) -> None:
    c, client, clock = system
    clock.now = START
    _prices(hass, (START, END, 0.1))
    c._price_charge_enabled = False
    c.price_planner.evaluate()
    await c.async_start_grid_charge(-4000)
    await _measure_charge(c)
    if already_at_zero:
        _sample(c, soc=90, storage_power_active=0, smartmeter_power=500)
        await _evaluate(c)
        assert c.grid_charge_active and _writes(client)[-1] == ZERO
    client.write_register.side_effect = ModbusException("offline")
    with pytest.raises(HomeAssistantError):
        await c.async_stop_grid_charge()
    assert not c.grid_charge_active
    assert c._timed_discharge_is_active(clock.now)
    assert RELEASE not in _writes(client)
    client.write_register.side_effect = None


@pytest.mark.parametrize(
    "address", [REG_SUN_IC_CONTROL_MODE, REG_SUN_IC_POWER_SETPOINT_PCT]
)
async def test_replan_during_price_refresh_goes_directly_to_zero(
    hass: HomeAssistant, system: PriceSystem, address: int
) -> None:
    c, client, clock = system
    await _start_price_charge(hass, system, PRICE_STRATEGY_SMART)
    client.write_register.reset_mock()
    success = client.write_register.return_value
    delayed = address

    async def write(*, address: int, value: int, device_id: int) -> MagicMock:
        if address == delayed and value:
            hass.states.async_set("sensor.deadline_price", "unavailable")
            assert not c.price_planner.evaluate().charge_now
        return success

    client.write_register.side_effect = write
    async with c._charge_control_lock:
        with pytest.raises(HomeAssistantError, match="auf 0 W"):
            await c._async_write_sun_charge_setpoint()
        assert _writes(client)[-1] == ZERO
        assert c._timed_discharge_is_active(clock.now)
        worker = c._month_control_task
    client.write_register.side_effect = None
    await worker
    assert RELEASE not in _writes(client)
    assert c.sun_charge_active and c._sun_charge_timed_discharge
    assert not c.price_charge_active


async def test_rejected_refresh_keeps_previously_confirmed_zero_until_expiry(
    hass: HomeAssistant, system: PriceSystem
) -> None:
    c, client, clock = system
    await _start_price_charge(hass, system, PRICE_STRATEGY_RELATIVE)
    _sample(c, soc=90, storage_power_active=0, smartmeter_power=500)
    await _evaluate(c)
    assert _writes(client)[-1] == ZERO
    await c._async_cancel_sun_charge_task()
    client.write_register.reset_mock()
    success = client.write_register.return_value
    busy = MagicMock()
    busy.isError.return_value = True
    client.write_register.side_effect = [success, busy, busy]
    with pytest.raises(HomeAssistantError, match="0 W nicht erneut bestätigt"):
        await c._async_write_sun_charge_setpoint(0, timed_discharge_hold=True)
    assert _writes(client) == [
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT),
        ZERO,
        ZERO,
    ]
    client.write_register.side_effect = None
    clock.now = END - timedelta(milliseconds=500)
    await _evaluate(c)
    assert _writes(client)[-1] == ZERO
    assert RELEASE not in _writes(client)
    await c._async_cancel_sun_charge_task()

    async def expire(interval: float) -> None:
        assert interval == 0.5
        clock.now = END

    with patch(
        "custom_components.sax_power.coordinator.asyncio.sleep",
        new=AsyncMock(side_effect=expire),
    ):
        await c._async_sun_charge_loop()
    assert _writes(client)[-1] == RELEASE
    assert c._timed_discharge_state is None


async def test_backoff_allows_cancelling_charge_without_releasing_protection(
    hass: HomeAssistant, system: PriceSystem
) -> None:
    c, client, clock = system
    await _start_price_charge(hass, system, PRICE_STRATEGY_ABSOLUTE)
    client.write_register.side_effect = ModbusIOException("offline")
    _sample(c, soc=90, storage_power_active=0, smartmeter_power=500)
    with pytest.raises(HomeAssistantError):
        await _evaluate(c)
    assert c._sun_comm_backoff_until is not None
    client.write_register.side_effect = None
    client.write_register.reset_mock()
    with pytest.raises(HomeAssistantError, match="ausgesetzt"):
        await _evaluate(c)
    assert _writes(client) == [ZERO]
    assert c._timed_discharge_is_active(clock.now)
    assert not c.sun_charge_active


@pytest.mark.parametrize("new_end_hour", [4, 6])
async def test_only_a_second_measured_charge_can_extend_an_existing_hold(
    hass: HomeAssistant, system: PriceSystem, new_end_hour: int
) -> None:
    c, client, clock = system
    clock.now = START
    c._price_charge_enabled = False
    _prices(hass, (START, END, 0.1))
    c.price_planner.evaluate()
    await c.async_start_grid_charge(-4000)
    await _measure_charge(c)
    await c.async_stop_grid_charge()
    clock.now += timedelta(hours=1)
    new_end = END.replace(hour=new_end_hour)
    _prices(hass, (START, new_end, 0.1))
    await c.price_planner._async_interval_evaluate(clock.now)
    await c.async_start_grid_charge(-4000)
    _sample(c, storage_power_active=-4000, smartmeter_power=4500)
    await _evaluate(c)
    assert c._timed_discharge_state.expires_at == END.astimezone(UTC)
    _sample(c, storage_power_active=-4000, smartmeter_power=4500)
    await _evaluate(c)
    await c.async_stop_grid_charge()
    assert c._timed_discharge_state.expires_at == max(END, new_end).astimezone(UTC)
    clock.now = min(END, new_end)
    await _evaluate(c)
    assert RELEASE not in _writes(client)
    clock.now = max(END, new_end)
    await _evaluate(c)
    assert _writes(client)[-1] == RELEASE


@pytest.mark.parametrize("strategy", STRATEGIES)
async def test_price_protection_without_neutral_or_remaining_budget(
    system: PriceSystem, hass: HomeAssistant, strategy: str
) -> None:
    c, _, clock = system
    clock.now = START
    c._price_charge_strategy = strategy
    c._price_charge_hours = 1
    c._price_charge_neutral_price = None
    _prices(
        hass,
        (START, START.replace(hour=3), 0.1),
        (START.replace(hour=3), END, 0.1),
        (END, END.replace(hour=6), 0.2),
        (END.replace(hour=6), END.replace(hour=7), 0.21),
    )
    assert c.price_planner.evaluate().charge_now
    expected = END.replace(hour=6) if strategy == PRICE_STRATEGY_ABSOLUTE else END
    assert c.price_planner.discharge_hold_end(
        clock.now, price_charge=True
    ) == expected.astimezone(UTC)


@pytest.mark.parametrize("hours", [1, 2])
def test_dynamic_period_crosses_the_repeated_hour_but_not_a_gap(
    system: PriceSystem, hours: int
) -> None:
    c, _, clock = system
    first = datetime(2026, 10, 25, 0, tzinfo=UTC)
    second = first + timedelta(hours=1)
    end = second + timedelta(hours=1)

    def slot(start: datetime, stop: datetime, price: float) -> PriceSlot:
        return PriceSlot(start.astimezone(BERLIN), stop.astimezone(BERLIN), price)

    c.price_planner._price_slots = (
        slot(first, second, 0.10),
        slot(second + timedelta(minutes=1 if hours == 1 else 0), end, 0.09),
        slot(end, end + timedelta(hours=1), 0.31),
    )
    clock.now = first.astimezone(BERLIN)
    assert c.price_planner.discharge_hold_end(
        clock.now, price_charge=True
    ) == first + timedelta(hours=hours)
