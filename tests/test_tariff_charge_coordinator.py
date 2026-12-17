"""REQ-TIME-OF-USE-CHARGE-SOURCE: tariff boundaries own fixed SOC charging."""

from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator
from datetime import UTC, datetime, timedelta
from datetime import time as dt_time
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import issue_registry as ir

from custom_components.sax_power.application.timed_charge import TimedChargeState
from custom_components.sax_power.application.timed_discharge import TimedDischargeState
from custom_components.sax_power.const import (
    CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED,
    CONF_TOU_STORAGE_CHARGING,
    DOMAIN,
    ISSUE_CONTROL_CONFIG_UNRESOLVED,
    MIN_SETPOINT_POWER,
    REG_SUN_IC_CONTROL_MODE,
    SUN_IC_CONTROL_MODE_SETPOINT,
    SUN_IC_CONTROL_MODE_SMARTMETER,
)
from custom_components.sax_power.coordinator import SaxPowerCoordinator
from custom_components.sax_power.time import (
    SaxPowerTimedChargeEndTime,
    SaxPowerTimedChargeStartTime,
)
from tests.ha import MockConfigEntry

NOW = datetime(2026, 9, 13, 2, tzinfo=UTC)
PREFIX = "custom_components.sax_power.coordinator."


def _options(start: str = "01:00:00", end: str = "06:00:00") -> dict[str, Any]:
    return {
        "economics_tariff_type": "time_of_use",
        "economics_feed_in_price_eur_kwh": 0.08,
        "economics_tou_base_price_eur_kwh": 0.4,
        "economics_tou_window_1": {
            "start": start,
            "end": end,
            "price_eur_kwh": 0.1,
        },
    }


@pytest.fixture
async def coordinator(hass: HomeAssistant) -> AsyncIterator[SaxPowerCoordinator]:
    await hass.config.async_set_time_zone("UTC")
    instance = SaxPowerCoordinator(
        hass, MagicMock(), 64, 100, 10, "tariff-test", options=_options()
    )
    instance._control_bootstrap_pending = False
    instance._timed_charge_enabled = True
    instance._timed_charge_start = dt_time(12)
    instance._timed_charge_end = dt_time(18)
    instance._timed_charge_min_soc = 20
    instance._timed_charge_max_soc = 60
    instance._max_soc = 80
    instance._async_update_cell_calibration = AsyncMock(return_value=False)
    instance.async_start_sun_charge = AsyncMock()
    instance.async_stop_sun_charge = AsyncMock()
    instance.async_write_extended_register = AsyncMock()
    yield instance
    await instance.async_shutdown()


async def _evaluate(
    coordinator: SaxPowerCoordinator, now: datetime = NOW, soc: int | None = 10
) -> None:
    coordinator.data = {
        "soc": soc,
        "smartmeter_power": 500,
        "storage_power_active": 0,
        "ic_max_power_reference": 4600,
    }
    with (
        patch(PREFIX + "dt_util.now", return_value=now),
        patch(PREFIX + "dt_util.utcnow", return_value=now.astimezone(UTC)),
    ):
        await coordinator._async_enforce_grid_charge_locked(coordinator.data)
        coordinator._publish_charge_state(coordinator.data)


async def test_tariff_replaces_contradictory_legacy_times_and_keeps_soc_latch(
    coordinator: SaxPowerCoordinator,
) -> None:
    await _evaluate(coordinator)
    assert coordinator._timed_charge_active
    assert coordinator._tariff_charge_deadline == NOW.replace(hour=6)
    assert coordinator.timed_charge_start == dt_time(12)
    await _evaluate(coordinator, NOW + timedelta(minutes=1), soc=30)
    assert coordinator._timed_charge_active
    await _evaluate(coordinator, NOW + timedelta(minutes=2), soc=60)
    assert not coordinator._timed_charge_active
    await _evaluate(coordinator, NOW.replace(hour=13))
    assert not coordinator._timed_charge_active
    assert coordinator._tariff_charge_deadline is None


async def test_all_low_tariffs_start_each_phase_and_hold_completed_target(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-ALL-LOW-TARIFFS-CHARGE: a completed phase survives a restart."""
    coordinator.options |= {
        CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED: True,
        "economics_tou_window_2": {
            "start": "06:00:00",
            "end": "08:00:00",
            "price_eur_kwh": 0.2,
        },
        "economics_tou_window_3": {
            "start": "08:00:00",
            "end": "09:00:00",
            "price_eur_kwh": 0.4,
        },
        "economics_tou_window_4": {
            "start": "10:00:00",
            "end": "11:00:00",
            "price_eur_kwh": 0.3,
        },
    }
    coordinator._timed_charge_min_soc = None
    await _evaluate(coordinator, NOW.replace(hour=6), soc=40)
    assert coordinator._timed_charge_active
    assert coordinator._tariff_charge_deadline == NOW.replace(hour=8)
    await _evaluate(coordinator, NOW.replace(hour=6, minute=1), soc=60)
    assert not coordinator._timed_charge_active
    assert coordinator._timed_charge_completed_target == 60

    coordinator._timed_charge_window = None
    coordinator._timed_charge_completed_target = None
    await coordinator.async_load_timed_charge_state()
    await _evaluate(coordinator, NOW.replace(hour=7), soc=40)
    assert not coordinator._timed_charge_active
    assert coordinator._timed_charge_completed_target == 60

    await _evaluate(coordinator, NOW.replace(hour=8), soc=40)
    assert not coordinator._timed_charge_active
    await _evaluate(coordinator, NOW.replace(hour=9), soc=40)
    assert not coordinator._timed_charge_active
    await _evaluate(coordinator, NOW.replace(hour=10), soc=40)
    assert coordinator._timed_charge_active
    assert coordinator._tariff_charge_deadline == NOW.replace(hour=11)


async def test_all_low_tariffs_apply_a_higher_target_and_the_global_cap(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator.options[CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED] = True
    await _evaluate(coordinator, soc=60)
    assert not coordinator._timed_charge_active
    await _evaluate(coordinator, NOW + timedelta(minutes=1), soc=55)
    assert not coordinator._timed_charge_active

    coordinator._timed_charge_max_soc = 95
    await _evaluate(coordinator, NOW + timedelta(minutes=2), soc=55)
    assert coordinator._timed_charge_active
    await _evaluate(coordinator, NOW + timedelta(minutes=3), soc=80)
    assert not coordinator._timed_charge_active
    assert coordinator._max_soc_clamped
    assert coordinator._timed_charge_completed_target == 80


@pytest.mark.parametrize("stop", ["disabled", "month", "missing_soc", "pv_surplus"])
async def test_all_low_tariffs_respect_automatic_charging_guards(
    coordinator: SaxPowerCoordinator, stop: str
) -> None:
    coordinator.options[CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED] = True
    if stop == "disabled":
        coordinator._timed_charge_enabled = False
    elif stop == "month":
        coordinator._timed_charge_months.discard(NOW.month)
    elif stop == "pv_surplus":
        coordinator._cycles_confirmed = MagicMock(
            side_effect=lambda counter, _condition: counter
            == "_timed_charge_pv_surplus_cycles"
        )

    await _evaluate(coordinator, soc=None if stop == "missing_soc" else 40)

    assert not coordinator._timed_charge_active
    coordinator.async_start_sun_charge.assert_not_awaited()


@pytest.mark.parametrize(
    "change",
    [
        {"economics_tou_base_price_eur_kwh": None},
        {"economics_tou_window_1": {"start": "01:00:00"}},
        {
            "economics_tou_window_2": {
                "start": "02:00:00",
                "end": "08:00:00",
                "price_eur_kwh": 0.05,
            }
        },
    ],
)
async def test_invalid_tariff_never_uses_legacy_window(
    coordinator: SaxPowerCoordinator, change: dict[str, Any]
) -> None:
    coordinator._timed_charge_start = dt_time(0)
    coordinator._timed_charge_end = dt_time(23)
    coordinator.options |= change
    await _evaluate(coordinator)
    assert not coordinator._timed_charge_active
    assert coordinator._timed_charge_window is None


async def test_base_price_and_all_cheapest_windows_share_one_definition(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator.options["economics_tou_base_price_eur_kwh"] = 0.05
    await _evaluate(coordinator)
    assert not coordinator._timed_charge_active
    await _evaluate(coordinator, NOW.replace(hour=6))
    assert coordinator._timed_charge_active
    coordinator.options = _options()
    coordinator.options["economics_tou_window_2"] = {
        "start": "06:00:00",
        "end": "08:00:00",
        "price_eur_kwh": 0.1,
    }
    await _evaluate(coordinator)
    state = coordinator._timed_charge_window
    await _evaluate(coordinator, NOW.replace(hour=6), soc=30)
    assert coordinator._timed_charge_active
    assert coordinator._timed_charge_window == state
    assert coordinator._tariff_charge_deadline == NOW.replace(hour=8)


async def test_month_change_ends_tariff_permission_at_midnight(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator.options = _options("22:00:00", "06:00:00")
    coordinator._timed_charge_months = {9}
    now = datetime(2026, 9, 30, 23, tzinfo=UTC)
    await _evaluate(coordinator, now)
    assert coordinator._tariff_charge_deadline == datetime(2026, 10, 1, tzinfo=UTC)
    await _evaluate(coordinator, datetime(2026, 10, 1, tzinfo=UTC))
    assert not coordinator._timed_charge_active


async def test_tariff_edit_revokes_old_latch_but_preserves_original_hold(
    coordinator: SaxPowerCoordinator,
) -> None:
    await _evaluate(coordinator)
    window = coordinator._timed_charge_window
    assert window is not None
    coordinator._timed_discharge_state = TimedDischargeState(
        window.expires_at, window.source
    )
    coordinator.options = _options("01:00:00", "07:00:00")
    await _evaluate(coordinator, soc=30)
    assert not coordinator._timed_charge_active
    assert not coordinator._timed_charge_armed
    assert coordinator._timed_discharge_state == TimedDischargeState(
        window.expires_at, window.source
    )
    await _evaluate(coordinator, soc=10)
    assert coordinator._timed_charge_active
    assert coordinator._tariff_charge_deadline == NOW.replace(hour=7)
    coordinator.options = _options("03:00:00", "07:00:00")
    await _evaluate(coordinator)
    assert not coordinator._timed_charge_active


@pytest.mark.parametrize("tariff_proof", [False, True])
async def test_only_charge_permission_requires_exact_tariff_identity(
    coordinator: SaxPowerCoordinator, tariff_proof: bool
) -> None:
    state = coordinator._active_tariff_charge_state(NOW)
    assert state is not None
    coordinator._timed_charge_restore_state = (
        state
        if tariff_proof
        else TimedChargeState(state.start, state.end, state.expires_at)
    )
    coordinator._timed_discharge_state = TimedDischargeState(
        state.expires_at, state.source if tariff_proof else None
    )
    await _evaluate(coordinator, soc=30)
    assert coordinator._timed_charge_active is tariff_proof
    assert coordinator._timed_discharge_is_active(NOW)


async def test_return_to_legacy_does_not_inherit_tariff_completion(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(5)
    coordinator._timed_discharge_last_window_end = NOW.replace(hour=3)
    coordinator._timed_discharge_last_source = "a" * 64
    coordinator.options = {"economics_tariff_type": "disabled"}
    await _evaluate(coordinator, NOW.replace(hour=4))
    assert coordinator._timed_charge_active


@pytest.mark.parametrize(
    "method",
    [
        "async_set_timed_charge_start",
        "async_set_timed_charge_end",
        "async_set_timed_charge_window",
    ],
)
async def test_legacy_time_writes_are_rejected_without_mutation(
    coordinator: SaxPowerCoordinator, method: str
) -> None:
    original = (coordinator.timed_charge_start, coordinator.timed_charge_end)
    args = (dt_time(1), dt_time(6)) if method.endswith("window") else (dt_time(1),)
    with pytest.raises(ServiceValidationError, match="Tarifpreisfenstern"):
        await getattr(coordinator, method)(*args)
    assert (coordinator.timed_charge_start, coordinator.timed_charge_end) == original
    assert not SaxPowerTimedChargeStartTime(coordinator, "test").available
    assert not SaxPowerTimedChargeEndTime(coordinator, "test").available


async def test_unused_legacy_overlap_does_not_block_months_or_pause(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator._grid_serving_start = dt_time(12)
    coordinator._grid_serving_end = dt_time(18)
    await coordinator.async_set_timed_charge_month(10, True)
    await coordinator.async_set_grid_serving_window(
        dt_time(13), dt_time(17), defer_device_update=True
    )
    assert coordinator.grid_serving_start == dt_time(13)
    assert coordinator.timed_charge_start == dt_time(12)
    config = coordinator.control_config().sanitized(validate_legacy_windows=False)
    assert config.timed_charge_start == dt_time(12)


async def test_irrelevant_legacy_repairs_are_hidden_but_preserved(
    coordinator: SaxPowerCoordinator, hass: HomeAssistant
) -> None:
    MockConfigEntry(domain=DOMAIN, entry_id=coordinator.entry_id).add_to_hass(hass)
    coordinator._control_unresolved_fields = {"timed_charge_start", "timed_charge_end"}
    coordinator.reconcile_charge_time_source()
    issue_id = f"{ISSUE_CONTROL_CONFIG_UNRESOLVED}_{coordinator.entry_id}"
    assert ir.async_get(hass).async_get_issue(DOMAIN, issue_id) is None
    coordinator.options = {"economics_tariff_type": "disabled"}
    coordinator.reconcile_charge_time_source()
    assert ir.async_get(hass).async_get_issue(DOMAIN, issue_id) is not None


@pytest.mark.parametrize("all_low", [False, True])
async def test_deadline_stops_writer_without_poll(
    coordinator: SaxPowerCoordinator, all_low: bool
) -> None:
    coordinator.options[CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED] = all_low
    await _evaluate(coordinator)
    deadline = coordinator._tariff_charge_deadline
    assert deadline is not None
    with (
        patch(PREFIX + "asyncio.sleep", new=AsyncMock()),
        patch(PREFIX + "dt_util.utcnow", return_value=deadline),
        patch(PREFIX + "dt_util.now", return_value=deadline),
    ):
        await coordinator._async_sun_charge_loop()
    coordinator.async_write_extended_register.assert_awaited_once_with(
        REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER
    )
    assert not coordinator._timed_charge_active
    assert coordinator._tariff_charge_deadline is None


@pytest.mark.parametrize(
    "change", ["deadline", "tariff", "month", "disabled", "mode", "target"]
)
async def test_late_mode_ack_cannot_extend_tariff_permission(
    coordinator: SaxPowerCoordinator, change: str
) -> None:
    if change in ("mode", "target"):
        coordinator.options[CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED] = True
    await _evaluate(coordinator)
    clock = NOW

    async def write(address: int, value: int) -> None:
        nonlocal clock
        if value == SUN_IC_CONTROL_MODE_SETPOINT and address == REG_SUN_IC_CONTROL_MODE:
            if change == "deadline":
                clock = NOW.replace(hour=6)
            elif change == "tariff":
                coordinator.options = _options("03:00:00", "06:00:00")
            elif change == "month":
                coordinator._timed_charge_months = set()
            elif change == "disabled":
                coordinator._timed_charge_enabled = False
            elif change == "mode":
                coordinator.options[CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED] = False
            elif change == "target":
                coordinator._timed_charge_max_soc = 10

    coordinator.async_write_extended_register = AsyncMock(side_effect=write)
    with (
        patch(PREFIX + "dt_util.now", side_effect=lambda: clock),
        patch(PREFIX + "dt_util.utcnow", side_effect=lambda: clock),
    ):
        with pytest.raises(HomeAssistantError):
            await coordinator._async_write_sun_charge_setpoint(
                MIN_SETPOINT_POWER, data=coordinator.data
            )
    assert [
        call.args for call in coordinator.async_write_extended_register.await_args_list
    ] == [
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT),
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER),
    ]


async def test_new_tariff_deadline_replaces_sleeping_writer(
    coordinator: SaxPowerCoordinator,
) -> None:
    sleeping = asyncio.create_task(asyncio.sleep(3600))
    coordinator._sun_charge_task = sleeping
    await _evaluate(coordinator)
    assert sleeping.cancelled()


async def test_outage_cannot_transfer_max_soc_hold_to_changed_tariff(
    coordinator: SaxPowerCoordinator,
) -> None:
    await _evaluate(coordinator, soc=80)
    assert coordinator._max_soc_clamped
    with patch(PREFIX + "dt_util.now", return_value=NOW):
        assert coordinator._max_soc_outage_hold_still_required()
        coordinator.options = _options("01:00:00", "07:00:00")
        assert not coordinator._max_soc_outage_hold_still_required()


async def test_missing_soc_preserves_confirmed_hold_until_its_own_deadline(
    coordinator: SaxPowerCoordinator,
) -> None:
    await _evaluate(coordinator)
    window = coordinator._timed_charge_window
    assert window is not None
    coordinator._timed_discharge_state = TimedDischargeState(
        window.expires_at, window.source
    )
    coordinator._basic_read_failed = True
    with (
        patch(PREFIX + "dt_util.utcnow", return_value=NOW),
        patch(PREFIX + "dt_util.now", return_value=NOW),
    ):
        await coordinator._async_suspend_charge_for_missing_soc()
    coordinator.async_start_sun_charge.assert_awaited_with(0, timed_discharge_hold=True)
    assert coordinator._active_charge_deadline() is None
    coordinator._sun_charge_timed_discharge = True
    coordinator._sun_charge_power = 0
    coordinator._async_write_sun_charge_setpoint = AsyncMock(
        side_effect=asyncio.CancelledError
    )
    with (
        patch(PREFIX + "asyncio.sleep", new=AsyncMock()),
        patch(PREFIX + "dt_util.utcnow", return_value=NOW),
        patch(PREFIX + "dt_util.now", return_value=NOW),
    ):
        with pytest.raises(asyncio.CancelledError):
            await coordinator._async_sun_charge_loop()
    coordinator._async_write_sun_charge_setpoint.assert_awaited_once_with(
        0, timed_discharge_hold=True
    )
    coordinator.async_write_extended_register.assert_not_awaited()


async def test_restore_long_low_tariff_phase_across_spring_gap(
    coordinator: SaxPowerCoordinator,
    hass: HomeAssistant,
) -> None:
    from zoneinfo import ZoneInfo

    await hass.config.async_set_time_zone("Europe/Berlin")
    now = datetime(2026, 3, 28, 3, tzinfo=ZoneInfo("Europe/Berlin"))
    coordinator.options = _options("02:15:00", "02:45:00")
    coordinator.options["economics_tou_base_price_eur_kwh"] = 0.05
    state = coordinator._active_tariff_charge_state(now)
    assert state is not None
    assert state.expires_at - now.astimezone(UTC) > timedelta(hours=25)
    proof = TimedDischargeState(state.expires_at, state.source)
    coordinator._timed_discharge_store.async_load = AsyncMock(return_value=proof)
    with patch(PREFIX + "dt_util.utcnow", return_value=now.astimezone(UTC)):
        await coordinator.async_load_timed_discharge_state()
    assert coordinator._timed_discharge_is_active(now)


async def test_return_to_legacy_revalidates_previously_unused_times(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(6)
    coordinator._grid_serving_start = dt_time(2)
    coordinator._grid_serving_end = dt_time(5)
    coordinator.reconcile_charge_time_source()
    assert coordinator.timed_charge_start == dt_time(1)
    coordinator.options = {"economics_tariff_type": "disabled"}
    coordinator.reconcile_charge_time_source()
    assert coordinator.timed_charge_start is None
    assert coordinator.timed_charge_end is None
    await _evaluate(coordinator)
    assert not coordinator._timed_charge_active


async def test_legacy_mode_ack_cannot_authorize_new_tariff_outside_low_price(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator.options = {"economics_tariff_type": "disabled"}
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(6)
    await _evaluate(coordinator)
    assert coordinator._timed_charge_active
    assert coordinator._tariff_charge_deadline is None

    async def write(address: int, value: int) -> None:
        if address == REG_SUN_IC_CONTROL_MODE and value == SUN_IC_CONTROL_MODE_SETPOINT:
            coordinator.options = _options("03:00:00", "06:00:00")

    coordinator.async_write_extended_register = AsyncMock(side_effect=write)
    with (
        patch(PREFIX + "dt_util.now", return_value=NOW),
        patch(PREFIX + "dt_util.utcnow", return_value=NOW),
    ):
        with pytest.raises(HomeAssistantError, match="Tarifquelle"):
            await coordinator._async_write_sun_charge_setpoint(
                MIN_SETPOINT_POWER, data=coordinator.data
            )
    assert [
        call.args for call in coordinator.async_write_extended_register.await_args_list
    ] == [
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT),
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER),
    ]


@pytest.mark.parametrize("initial_tariff", [True, False])
async def test_source_change_during_persistence_cannot_rebind_old_decision(
    coordinator: SaxPowerCoordinator,
    initial_tariff: bool,
) -> None:
    coordinator._timed_charge_start = dt_time(1)
    coordinator._timed_charge_end = dt_time(6)
    if not initial_tariff:
        coordinator.options = {"economics_tariff_type": "disabled"}
    await _evaluate(coordinator)
    assert coordinator._timed_charge_armed
    coordinator.async_start_sun_charge.reset_mock()

    async def change_source(now: datetime) -> None:
        coordinator.options = (
            {"economics_tariff_type": "disabled"} if initial_tariff else _options()
        )

    coordinator._async_update_timed_discharge_proof = AsyncMock(
        side_effect=change_source
    )
    await _evaluate(coordinator, soc=30)
    coordinator.async_start_sun_charge.assert_not_awaited()
    assert not coordinator._timed_charge_active
    assert coordinator._timed_charge_window is None
    assert not coordinator._timed_charge_armed
    assert coordinator._active_charge_deadline() is None
    coordinator.async_stop_sun_charge.assert_awaited()


@pytest.mark.parametrize("tariff", [False, True])
async def test_zero_start_threshold_starts_at_zero_and_continues_to_target(
    coordinator: SaxPowerCoordinator, tariff: bool
) -> None:
    """REQ-TIMED-SOC-CHARGE: 0 % ist keine Abschaltung der Netzladung."""
    if not tariff:
        coordinator.options = {}
        coordinator._timed_charge_start = dt_time(1)
        coordinator._timed_charge_end = dt_time(6)
    await coordinator.async_set_timed_charge_min_soc(0, defer_device_update=True)
    await coordinator._month_control_task
    await _evaluate(coordinator, soc=1)
    assert not coordinator._timed_charge_active
    await _evaluate(coordinator, soc=0)
    assert coordinator._timed_charge_active
    assert coordinator._timed_charge_armed
    coordinator.async_start_sun_charge.assert_awaited_with(
        MIN_SETPOINT_POWER, data=coordinator.data
    )
    await _evaluate(coordinator, soc=1)
    assert coordinator._timed_charge_active
    await _evaluate(coordinator, soc=59)
    assert coordinator._timed_charge_active
    await _evaluate(coordinator, soc=60)
    assert not coordinator._timed_charge_active
    assert not coordinator._timed_charge_armed
    await _evaluate(coordinator, soc=1)
    assert not coordinator._timed_charge_active
    await _evaluate(coordinator, soc=0)
    assert coordinator._timed_charge_active
    await _evaluate(coordinator, now=NOW.replace(hour=7), soc=0)
    assert not coordinator._timed_charge_active
    assert not coordinator._timed_charge_armed


@pytest.mark.parametrize("threshold", [0, 20])
async def test_measured_empty_fixed_target_plans_and_starts_at_tariff_open(
    coordinator: SaxPowerCoordinator, threshold: int
) -> None:
    """REQ-TIME-OF-USE-CHARGE-SOURCE: preview and first permitted write agree."""
    coordinator._timed_charge_min_soc = threshold
    start = NOW.replace(hour=1)
    await _evaluate(coordinator, start - timedelta(seconds=1), soc=0)
    assert (
        coordinator.data["bridge_charge_plan_attributes"]["empty_battery_start"]
        == start.isoformat()
    )
    coordinator.async_start_sun_charge.assert_not_awaited()
    await _evaluate(coordinator, start, soc=0)
    assert coordinator.data["bridge_charge_plan_attributes"]["empty_battery_start_due"]
    coordinator.async_start_sun_charge.assert_awaited_once_with(
        MIN_SETPOINT_POWER, data=coordinator.data
    )
    assert coordinator._tariff_charge_deadline == NOW.replace(hour=6)


@pytest.mark.parametrize("blocked", ["off", "month", "window", "target", "global"])
async def test_zero_threshold_preserves_other_start_conditions(
    coordinator: SaxPowerCoordinator, blocked: str
) -> None:
    """REQ-TIMED-SOC-CHARGE: 0 % umgeht weder Freigaben noch SOC-Obergrenzen."""
    coordinator._timed_charge_min_soc = 0
    now = NOW
    if blocked == "off":
        coordinator._timed_charge_enabled = False
    elif blocked == "month":
        coordinator._timed_charge_months = set()
    elif blocked == "window":
        now = NOW.replace(hour=7)
    elif blocked == "target":
        coordinator._timed_charge_max_soc = 0
    else:
        coordinator._max_soc = 0
    await _evaluate(coordinator, now=now, soc=0)
    assert not coordinator._timed_charge_active
    assert not coordinator._timed_charge_armed
    attributes = coordinator.data["bridge_charge_plan_attributes"]
    assert "empty_battery_start_due" not in attributes
    if blocked != "window":
        assert "empty_battery_start" not in attributes
    assert all(
        call.args != (MIN_SETPOINT_POWER,)
        for call in coordinator.async_start_sun_charge.await_args_list
    )


@pytest.mark.parametrize("mode", ["fixed", "fixed_time", "all_low_tariffs"])
async def test_storage_price_guards_every_tariff_charge_and_resumes_when_profitable(
    coordinator: SaxPowerCoordinator, mode: str
) -> None:
    """REQ-VUE-ELECTRICITY-TARIFF: 22/0.88 equals 25 and cannot start a charge."""
    coordinator.options |= {
        "fixed_time_charge_enabled": mode == "fixed_time",
        "fixed_time_charge_start": "01:00:00",
        CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED: mode == "all_low_tariffs",
        CONF_TOU_STORAGE_CHARGING: {
            "use_efficiency": True,
            "efficiency_percent": 88,
            "only_profitable": True,
        },
        "economics_tou_base_price_eur_kwh": 0.25,
        "economics_tou_window_1": {
            "start": "01:00",
            "end": "06:00",
            "price_eur_kwh": 0.22,
        },
    }
    await _evaluate(coordinator)
    assert not coordinator._timed_charge_active
    coordinator.async_start_sun_charge.assert_not_awaited()
    coordinator.options["economics_tou_base_price_eur_kwh"] = 0.26
    await _evaluate(coordinator)
    assert coordinator._timed_charge_active
    await _evaluate(coordinator, NOW.replace(hour=6))
    assert not coordinator._timed_charge_active
    coordinator.options["economics_tou_base_price_eur_kwh"] = 0.24
    coordinator.options[CONF_TOU_STORAGE_CHARGING]["only_profitable"] = False
    await _evaluate(coordinator)
    assert coordinator._timed_charge_active
