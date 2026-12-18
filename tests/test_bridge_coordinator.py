"""Device control boundaries for REQ-BRIDGE-CHARGE."""

from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator
from datetime import UTC, datetime, timedelta
from datetime import time as dt_time
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch
from zoneinfo import ZoneInfo

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.update_coordinator import UpdateFailed
from pymodbus.constants import ExcCodes
from pymodbus.pdu import ExceptionResponse

from custom_components.sax_power import async_update_options
from custom_components.sax_power.application.timed_discharge import TimedDischargeState
from custom_components.sax_power.const import (
    CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED,
    CONF_BRIDGE_CHARGE_ENABLED,
    CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH,
    CONF_BRIDGE_CHARGE_SOC_BUFFER,
    CONF_INTERNAL_PV_FORECAST,
    CONF_TOU_STORAGE_CHARGING,
    DATA_COORDINATOR,
    DOMAIN,
    MIN_SETPOINT_POWER,
    REG_SUN_IC_CONTROL_MODE,
    REG_SUN_IC_POWER_SETPOINT_PCT,
    SUN_IC_CONTROL_MODE_SETPOINT,
    SUN_IC_CONTROL_MODE_SMARTMETER,
    SWITCH_STATE_CONNECTED,
)
from custom_components.sax_power.coordinator import SaxPowerCoordinator
from custom_components.sax_power.domain.consumption import History, Interval
from custom_components.sax_power.domain.registers import to_unsigned16
from tests.ha import MockConfigEntry

NOW = datetime(2026, 9, 13, tzinfo=UTC)
_CLOCK = "custom_components.sax_power.coordinator.monotonic"


@pytest.fixture
async def coordinator(hass: HomeAssistant) -> AsyncIterator[SaxPowerCoordinator]:
    client = MagicMock()
    client.read_holding_registers = AsyncMock(
        return_value=ExceptionResponse(3, ExcCodes.GATEWAY_NO_RESPONSE)
    )
    instance = SaxPowerCoordinator(
        hass,
        client,
        64,
        100,
        10,
        "bridge-test",
        options={
            CONF_BRIDGE_CHARGE_ENABLED: True,
            "economics_tariff_type": "time_of_use",
            "economics_feed_in_price_eur_kwh": 0.08,
            "economics_tou_base_price_eur_kwh": 0.4,
            "economics_tou_window_1": {
                "start": "00:00:00",
                "end": "06:00:00",
                "price_eur_kwh": 0.1,
            },
        },
    )
    instance._pv_bridge_forecast = MagicMock()
    instance._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(hours=1)
    instance._pv_bridge_forecast.async_refresh = AsyncMock()
    instance._control_bootstrap_pending = False
    instance._timed_charge_enabled = True
    instance._timed_charge_start = dt_time(0)
    instance._timed_charge_end = dt_time(6)
    instance._timed_charge_min_soc = 0
    instance._timed_charge_max_soc = 80
    instance._max_soc = 80
    instance.async_start_sun_charge = AsyncMock()
    instance.async_stop_sun_charge = AsyncMock()
    instance.async_write_extended_register = AsyncMock()
    yield instance
    await instance.async_shutdown()


def _end_low_tariff(coordinator: SaxPowerCoordinator, end: str) -> None:
    coordinator.options = dict(coordinator.options) | {
        "economics_tou_window_1": {
            "start": "00:00:00",
            "end": end,
            "price_eur_kwh": 0.1,
        },
    }


def _data(
    now: datetime, *, soc: float = 10, observation: bool = True
) -> dict[str, Any]:
    return {
        "soc": round(soc),
        "battery_soc": soc,
        "battery_soc_min": 10,
        "battery_capacity": 10000,
        "ic_max_power_reference": 2000,
        "smartmeter_power": 500,
        "storage_power_active": 1000,
        "discharge_forecast_attributes": (
            {
                "observed_at": now.isoformat(),
                "observation_minutes": 15,
                "average_discharge_w": 1000,
            }
            if observation
            else {}
        ),
    }


async def _evaluate(
    coordinator: SaxPowerCoordinator, now: datetime, data: dict[str, Any]
) -> None:
    coordinator.data = data
    coordinator._high_data = dict(data)
    coordinator._high_sample_time = 100
    with (
        patch(_CLOCK, return_value=100),
        patch("custom_components.sax_power.coordinator.dt_util.now", return_value=now),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=now.astimezone(UTC),
        ),
    ):
        await coordinator._async_enforce_grid_charge_locked(data)
        coordinator._publish_charge_state(data)


async def test_planned_charge_replaces_min_soc_trigger_and_survives_forecast_reset(
    coordinator: SaxPowerCoordinator,
) -> None:
    await _evaluate(coordinator, NOW, _data(NOW))
    assert coordinator._timed_charge_active
    coordinator.async_start_sun_charge.assert_awaited_with(
        MIN_SETPOINT_POWER, data=coordinator.data
    )
    deadline = coordinator._bridge_charge_deadline
    assert deadline == NOW + timedelta(minutes=30)
    later = NOW + timedelta(minutes=2)
    await _evaluate(coordinator, later, _data(later, soc=11, observation=False))
    assert coordinator._timed_charge_active
    assert coordinator._bridge_charge_deadline == deadline
    assert coordinator.data["bridge_charge_plan"] == "charging"
    assert (
        coordinator.data["bridge_charge_plan_attributes"]["observation_minutes"] == 15
    )


async def test_empty_battery_uses_measured_grid_demand_and_starts_at_tariff_open(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: an empty, idle battery can plan before the cheap hours."""
    before = NOW - timedelta(seconds=62)
    coordinator._timed_charge_max_soc = 5
    coordinator.options[CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH] = 0
    coordinator._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(hours=6)
    coordinator.async_start_sun_charge = (
        SaxPowerCoordinator.async_start_sun_charge.__get__(coordinator)
    )
    coordinator._async_read_basic = AsyncMock(return_value={"soc": 0})

    def read_extended() -> dict[str, Any]:
        coordinator._high_sample_revision += 1
        coordinator._high_data = {
            "battery_soc": 0.4,
            "battery_soc_min": 0,
            "battery_capacity": 10000,
            "ic_max_power_reference": 2000,
            "storage_power_active": 0,
            "smartmeter_power": 500,
        }
        return coordinator._high_data

    coordinator._async_read_extended = AsyncMock(side_effect=read_extended)
    for elapsed in range(0, 63, 2):
        when = before + timedelta(seconds=elapsed)
        coordinator._high_sample_time = elapsed
        with (
            patch(_CLOCK, return_value=elapsed),
            patch(
                "custom_components.sax_power.coordinator.dt_util.now", return_value=when
            ),
            patch(
                "custom_components.sax_power.coordinator.dt_util.utcnow",
                return_value=when,
            ),
        ):
            coordinator.data = await coordinator._async_update_data()
        data = coordinator.data
        attributes = data["bridge_charge_plan_attributes"]
        assert data["discharge_forecast"] is None
        if elapsed < 60:
            assert data["bridge_charge_plan"] == "waiting_for_data"
            assert "empty_battery_start" not in attributes
        else:
            assert (
                attributes["empty_battery_start"]
                == attributes["charge_start"]
                == NOW.isoformat()
            )
            assert attributes["average_discharge_w"] == 500
            assert attributes["target_soc"] == 5
        if when < NOW:
            coordinator.async_write_extended_register.assert_not_awaited()
    assert data["bridge_charge_plan"] == "charging"
    assert [
        c.args for c in coordinator.async_write_extended_register.await_args_list
    ] == [
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT),
        (REG_SUN_IC_POWER_SETPOINT_PCT, to_unsigned16(-10000)),
    ]
    await coordinator._async_cancel_sun_charge_task()


async def test_positive_measured_soc_preserves_later_bridge_start(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator.options[CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH] = 0
    coordinator._timed_charge_max_soc = 5
    coordinator._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(hours=6)
    data = _data(NOW, soc=1)
    data["battery_soc_min"] = 0
    data["battery_soc"] = 0
    await _evaluate(coordinator, NOW, data)
    attributes = data["bridge_charge_plan_attributes"]
    assert "empty_battery_start" not in attributes
    assert datetime.fromisoformat(attributes["charge_start"]) > NOW
    coordinator.async_start_sun_charge.assert_not_awaited()


@pytest.mark.parametrize("blocked", ["pv", "month", "target", "meter_gap"])
async def test_empty_battery_respects_bridge_permissions_at_open(
    coordinator: SaxPowerCoordinator, blocked: str
) -> None:
    data = _data(NOW, soc=0, observation=False)
    data.update(battery_soc_min=0, storage_power_active=0)
    for elapsed in range(0, 63, 2):
        coordinator._high_sample_revision += 1
        coordinator._high_sample_time = elapsed
        if blocked == "meter_gap" and elapsed == 62:
            data["smartmeter_power"] = None
        with (
            patch(_CLOCK, return_value=elapsed),
            patch(
                "custom_components.sax_power.coordinator.dt_util.utcnow",
                return_value=NOW - timedelta(seconds=62 - elapsed),
            ),
        ):
            coordinator._update_discharge_forecast(data)
    if blocked == "pv":
        coordinator._pv_bridge_forecast.pv_start.return_value = None
    elif blocked == "month":
        coordinator._timed_charge_months = set()
    elif blocked == "target":
        coordinator._timed_charge_max_soc = 0
    await _evaluate(coordinator, NOW, data)
    attributes = data["bridge_charge_plan_attributes"]
    assert "empty_battery_start" not in attributes
    assert not attributes.get("charge_start")
    assert not coordinator._timed_charge_active
    coordinator.async_start_sun_charge.assert_not_awaited()


@pytest.mark.parametrize(
    ("initial_soc", "soc_buffer", "minimum_kwh", "minutes"),
    [(15, 0, 1, 30), (25, 20, 0, 10)],
)
async def test_buffered_bridge_plan_starts_writing_at_published_start(
    coordinator: SaxPowerCoordinator,
    initial_soc: int,
    soc_buffer: int,
    minimum_kwh: int,
    minutes: int,
) -> None:
    """REQ-BRIDGE-CHARGE: Report and execute the same reserve-based charge."""
    coordinator.options = {
        **coordinator.options,
        CONF_BRIDGE_CHARGE_SOC_BUFFER: soc_buffer,
        CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH: minimum_kwh,
    }
    coordinator.async_start_sun_charge = (
        SaxPowerCoordinator.async_start_sun_charge.__get__(coordinator)
    )
    start = NOW + timedelta(minutes=20)
    end = start + timedelta(minutes=minutes)
    for when in (NOW, start - timedelta(seconds=1), start):
        soc = initial_soc - (when - NOW) / timedelta(minutes=6)
        await _evaluate(coordinator, when, _data(when, soc=soc))
        attributes = coordinator.data["bridge_charge_plan_attributes"]
        assert attributes["charge_start"] == start.isoformat()
        assert attributes["charge_end"] == end.isoformat()
        assert attributes["charge_energy_kwh"] == pytest.approx(2 * minutes / 60)
        assert attributes["soc_buffer"] == soc_buffer
        assert attributes["minimum_charge_energy_kwh"] == minimum_kwh
        if when < start:
            assert coordinator.data["bridge_charge_plan"] == "planned"
            coordinator.async_write_extended_register.assert_not_awaited()

    assert coordinator.data["bridge_charge_plan"] == "charging"
    assert coordinator._bridge_charge_deadline == end
    assert [
        call.args for call in coordinator.async_write_extended_register.await_args_list
    ] == [
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT),
        (REG_SUN_IC_POWER_SETPOINT_PCT, to_unsigned16(-10000)),
    ]
    await coordinator._async_cancel_sun_charge_task()


@pytest.mark.parametrize("gap", ["pv", "measurements", "stale_measurements"])
@pytest.mark.parametrize("changed_pv_start", [False, True])
async def test_transient_data_gap_pauses_and_resumes_frozen_bridge_plan(
    coordinator: SaxPowerCoordinator, gap: str, changed_pv_start: bool
) -> None:
    """REQ-BRIDGE-CHARGE: Missing inputs stop writes without losing demand (#247)."""
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    attributes = dict(coordinator._bridge_session.attributes)
    interrupted = NOW + timedelta(minutes=2)
    data = _data(interrupted, soc=11, observation=False)
    if gap == "pv":
        coordinator._pv_bridge_forecast.pv_start.return_value = None
    elif gap == "measurements":
        data["battery_capacity"] = None
    with patch.object(
        coordinator,
        "_timed_discharge_measurements_fresh",
        return_value=gap != "stale_measurements",
    ):
        await _evaluate(coordinator, interrupted, data)
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_charge_deadline is None
    coordinator.async_stop_sun_charge.assert_awaited()
    assert coordinator._bridge_session.plan is plan
    assert coordinator._bridge_session.started
    assert coordinator.data["bridge_charge_plan"] == "paused"
    assert coordinator._bridge_session.attributes == attributes | {
        "reason": "pv_start_missing" if gap == "pv" else "measurements_missing",
        "data_gap_reason": (
            "pv_start_missing" if gap == "pv" else "measurements_missing"
        ),
    }

    recovered = interrupted + timedelta(seconds=2)
    coordinator._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(
        hours=2 if changed_pv_start else 1
    )
    await _evaluate(coordinator, recovered, _data(recovered, soc=11, observation=False))
    assert coordinator._timed_charge_active
    assert coordinator._bridge_session.plan is plan
    assert coordinator._bridge_charge_deadline == NOW + timedelta(minutes=30)
    assert coordinator._bridge_session.attributes == attributes


@pytest.mark.parametrize("invalidate", ["deadline", "target", "configuration"])
async def test_data_gap_cannot_resume_expired_or_invalidated_bridge_plan(
    coordinator: SaxPowerCoordinator, invalidate: str
) -> None:
    """REQ-BRIDGE-CHARGE: A pause never extends a plan or its authorization."""
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    assert plan is not None and plan.latest_end is not None
    interrupted = NOW + timedelta(minutes=2)
    coordinator._pv_bridge_forecast.pv_start.return_value = None
    await _evaluate(
        coordinator, interrupted, _data(interrupted, soc=11, observation=False)
    )
    assert coordinator._bridge_session.plan is plan
    if invalidate == "configuration":
        coordinator._max_soc = 12
    recovered = (
        plan.latest_end
        if invalidate == "deadline"
        else interrupted + timedelta(seconds=2)
    )
    coordinator._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(hours=1)
    coordinator.async_start_sun_charge.reset_mock()
    await _evaluate(
        coordinator,
        recovered,
        _data(
            recovered,
            soc=plan.target_soc if invalidate == "target" else 11,
            observation=False,
        ),
    )
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_charge_deadline is None
    assert not coordinator._bridge_session.started
    coordinator.async_start_sun_charge.assert_not_awaited()


async def test_configuration_change_during_gap_discards_frozen_plan_immediately(
    coordinator: SaxPowerCoordinator,
) -> None:
    await _evaluate(coordinator, NOW, _data(NOW))
    coordinator._pv_bridge_forecast.pv_start.return_value = None
    coordinator._max_soc = 12
    interrupted = NOW + timedelta(minutes=2)
    await _evaluate(
        coordinator, interrupted, _data(interrupted, soc=11, observation=False)
    )
    assert not coordinator._bridge_session.started
    assert coordinator._bridge_session.plan is None
    coordinator._max_soc = 80
    coordinator._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(hours=1)
    recovered = interrupted + timedelta(seconds=2)
    await _evaluate(coordinator, recovered, _data(recovered, soc=11, observation=False))
    assert not coordinator._timed_charge_active


@pytest.mark.parametrize("setting", ["enabled", "max_soc"])
@pytest.mark.parametrize("defer_device_update", [False, True])
async def test_configuration_round_trip_during_basic_outage_discards_frozen_plan(
    coordinator: SaxPowerCoordinator, setting: str, defer_device_update: bool
) -> None:
    """REQ-BRIDGE-CHARGE: Basic outage cannot hide revoked charge permissions."""
    await _evaluate(coordinator, NOW, _data(NOW))
    coordinator._basic_read_failed = True
    interrupted = NOW + timedelta(minutes=2)
    await _evaluate(
        coordinator, interrupted, _data(interrupted, soc=11, observation=False)
    )
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_session.started
    with (
        patch(
            "custom_components.sax_power.coordinator.dt_util.now",
            return_value=interrupted,
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=interrupted,
        ),
    ):
        if setting == "enabled":
            await coordinator.async_set_timed_charge_enabled(
                False, defer_device_update=defer_device_update
            )
            await coordinator.async_set_timed_charge_enabled(
                True, defer_device_update=defer_device_update
            )
        else:
            await coordinator.async_set_max_soc(
                12, defer_device_update=defer_device_update
            )
            await coordinator.async_set_max_soc(
                80, defer_device_update=defer_device_update
            )
    assert not coordinator._bridge_session.started
    assert coordinator._bridge_session.plan is None
    recovered = interrupted + timedelta(seconds=2)
    coordinator._basic_read_failed = False
    coordinator.async_start_sun_charge.reset_mock()
    await _evaluate(coordinator, recovered, _data(recovered, soc=11, observation=False))
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_session.attributes["reason"] == "consumption_missing"
    coordinator.async_start_sun_charge.assert_not_awaited()


async def test_plan_expiring_during_gap_requires_a_minute_before_replanning(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: An outage cannot bypass the post-charge observation wait."""
    coordinator._timed_charge_max_soc = 10.25
    coordinator._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(minutes=1)
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    assert plan is not None and plan.latest_end == NOW + timedelta(minutes=1)
    coordinator._pv_bridge_forecast.pv_start.return_value = None
    await _evaluate(coordinator, plan.latest_end, _data(plan.latest_end))
    assert not coordinator._bridge_session.started
    coordinator._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(hours=1)
    recovered = plan.latest_end + timedelta(seconds=2)
    coordinator.async_start_sun_charge.reset_mock()
    await _evaluate(coordinator, recovered, _data(recovered))
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_session.plan is plan
    assert coordinator._bridge_session.completed_at == plan.latest_end
    coordinator.async_start_sun_charge.assert_not_awaited()


async def test_basic_read_failure_preserves_bounded_plan_for_recovery(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: The poll exception path must preserve the same pause."""
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    interrupted = NOW + timedelta(minutes=2)
    with (
        patch.object(coordinator, "_async_read_basic", side_effect=UpdateFailed),
        patch(
            "custom_components.sax_power.coordinator.dt_util.now",
            return_value=interrupted,
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=interrupted,
        ),
    ):
        with pytest.raises(UpdateFailed):
            await coordinator._async_update_data()
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_charge_deadline is None
    assert coordinator._bridge_session.plan is plan
    assert coordinator._bridge_session.started
    assert coordinator._bridge_session.status == "paused"
    coordinator.async_stop_sun_charge.assert_awaited()
    recovered = interrupted + timedelta(seconds=2)
    data = _data(recovered, soc=11, observation=False)

    async def read_extended() -> dict[str, Any]:
        coordinator._high_sample_time = 100
        coordinator._high_data = dict(data)
        return data

    with (
        patch.object(coordinator, "_async_read_basic", return_value={"soc": 11}),
        patch.object(coordinator, "_async_read_extended", side_effect=read_extended),
        patch(_CLOCK, return_value=100),
        patch(
            "custom_components.sax_power.coordinator.dt_util.now",
            return_value=recovered,
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=recovered,
        ),
    ):
        await coordinator._async_update_data()
    assert coordinator._timed_charge_active
    assert coordinator._bridge_session.plan is plan
    assert coordinator._bridge_charge_deadline == NOW + timedelta(minutes=30)


async def test_no_charge_if_existing_energy_covers_until_pv(
    coordinator: SaxPowerCoordinator,
) -> None:
    await _evaluate(coordinator, NOW, _data(NOW, soc=60))
    assert coordinator.data["bridge_charge_plan"] == "not_needed"
    assert not coordinator._timed_charge_active
    coordinator.async_start_sun_charge.assert_not_awaited()


@pytest.mark.parametrize(
    ("capacity_wh", "required_wh"),
    [(5000, 500), (7500, 250), (10000, 0)],
)
async def test_device_capacity_reduces_bridge_charge_demand(
    coordinator: SaxPowerCoordinator,
    capacity_wh: int,
    required_wh: int,
) -> None:
    """REQ-BRIDGE-CHARGE: equal SOC stores more usable energy at higher capacity.

    At 20 % SOC and a 10 % floor, existing energy must cover one hour at 1 kW.
    A remaining deficit schedules the one-kWh minimum with 2 kW charging power.
    """
    data = _data(NOW, soc=20)
    data["battery_capacity"] = capacity_wh

    await _evaluate(coordinator, NOW, data)

    plan = coordinator._bridge_session.plan
    assert plan is not None
    assert plan.required_energy_wh == required_wh
    assert plan.missing_energy_wh == 0
    if required_wh:
        assert plan.charge_energy_wh == pytest.approx(1000)
        assert plan.start is not None and plan.end is not None
        # The 5-kWh battery gains 20 SOC points in the measured 10–50% band.
        expected_minutes = 34.5 if capacity_wh == 5000 else 30
        assert plan.end - plan.start == timedelta(minutes=expected_minutes)
        assert coordinator.data["bridge_charge_plan"] == "planned"
        attributes = coordinator.data["bridge_charge_plan_attributes"]
        assert attributes["charge_start"] == plan.start.isoformat()
        assert attributes["charge_end"] == plan.end.isoformat()
    else:
        assert plan.charge_energy_wh == 0
        assert plan.start is None and plan.end is None
        assert coordinator.data["bridge_charge_plan"] == "not_needed"
    coordinator.async_start_sun_charge.assert_not_awaited()


@pytest.mark.parametrize("stop", ["end", "target"])
async def test_unmeasured_charge_ends_without_discharge_hold(
    coordinator: SaxPowerCoordinator, stop: str
) -> None:
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    assert plan is not None
    when = plan.end if stop == "end" else NOW + timedelta(minutes=20)
    assert when is not None
    await _evaluate(
        coordinator, when, _data(when, soc=plan.target_soc, observation=False)
    )
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_charge_deadline is None
    coordinator.async_stop_sun_charge.assert_awaited()
    assert coordinator._timed_discharge_state is None


async def _start_measured_tariff_charge(
    coordinator: SaxPowerCoordinator, start: datetime, **battery: int
) -> None:
    """Run the actual writer with simulated ACKs and two post-start HIGH reads."""
    await coordinator.hass.config.async_set_time_zone(str(start.tzinfo))
    coordinator.async_start_sun_charge = (
        SaxPowerCoordinator.async_start_sun_charge.__get__(coordinator)
    )
    coordinator.async_stop_sun_charge = (
        SaxPowerCoordinator.async_stop_sun_charge.__get__(coordinator)
    )
    await _evaluate(coordinator, start, _data(start) | battery)
    assert coordinator._timed_charge_active
    initial_plan = coordinator._bridge_session.plan
    for seconds in (2, 4):
        now = start + timedelta(seconds=seconds)
        coordinator._high_sample_revision += 1
        coordinator._high_sample_started_at = 100
        coordinator._high_sample_control_mode = SUN_IC_CONTROL_MODE_SETPOINT
        await _evaluate(
            coordinator,
            now,
            _data(now, observation=False)
            | battery
            | {
                "ic_control_mode": SUN_IC_CONTROL_MODE_SETPOINT,
                "storage_power_active": -2000,
                "smartmeter_power": 2500,
            },
        )
        if seconds == 2:
            assert coordinator._timed_discharge_state is None
            assert coordinator._bridge_session.plan == initial_plan


async def test_only_measured_grid_charge_shortens_bridge_until_solar(
    coordinator: SaxPowerCoordinator,
) -> None:
    """Two fresh HIGH samples bind the charge to the actual hold expiry."""
    coordinator._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(hours=8)
    await _start_measured_tariff_charge(coordinator, NOW)
    plan = coordinator._bridge_session.plan
    assert plan is not None
    # 1 kW from 06:00 to 08:00, with no energy above the floor at midnight.
    assert plan.charge_energy_wh == pytest.approx(2000)
    assert plan.target_soc == pytest.approx(30)
    assert coordinator._bridge_charge_deadline == NOW + timedelta(hours=1)
    attributes = coordinator.data["bridge_charge_plan_attributes"]
    assert attributes["charge_energy_kwh"] == pytest.approx(2)
    assert attributes["charging_target_soc"] == pytest.approx(30)
    end = NOW + timedelta(hours=1)
    await _evaluate(coordinator, end, _data(end, soc=30, observation=False))
    assert not coordinator._timed_charge_active
    assert coordinator._sun_charge_timed_discharge
    assert coordinator._timed_discharge_state.expires_at == NOW + timedelta(hours=6)
    assert coordinator.data["bridge_charge_plan"] == "complete"
    assert coordinator.data["bridge_charge_plan_attributes"]["shortfall_kwh"] == 0


async def test_existing_hold_needs_no_bridge_when_energy_covers_after_expiry(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator._timed_discharge_state = TimedDischargeState(
        NOW + timedelta(minutes=45)
    )
    await _evaluate(coordinator, NOW, _data(NOW, soc=13))
    assert coordinator.data["bridge_charge_plan"] == "not_needed"
    assert not coordinator._timed_charge_active
    coordinator.async_start_sun_charge.assert_awaited_once_with(
        0, timed_discharge_hold=True, data=coordinator.data
    )


@pytest.mark.parametrize("method", ["fixed", "all_low_tariffs", "bridge"])
async def test_measured_charge_blocks_discharge_until_low_tariff_ends(
    coordinator: SaxPowerCoordinator, method: str
) -> None:
    """REQ-TIMED-SOC-CHARGE: the charge target and tariff end are independent."""
    midnight = datetime(2026, 12, 17, tzinfo=ZoneInfo("Europe/Berlin"))
    end = midnight.replace(hour=5)
    _end_low_tariff(coordinator, "05:00:00")
    coordinator.options |= {
        CONF_BRIDGE_CHARGE_ENABLED: method == "bridge",
        CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED: method == "all_low_tariffs",
        CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH: 3.0,
        CONF_BRIDGE_CHARGE_SOC_BUFFER: 10,
        CONF_INTERNAL_PV_FORECAST: True,
        "economics_tou_base_price_eur_kwh": 0.26,
        CONF_TOU_STORAGE_CHARGING: {
            "use_efficiency": True,
            "efficiency_percent": 88,
            "only_profitable": True,
        },
    }
    coordinator._pv_bridge_forecast.pv_start.return_value = midnight.replace(hour=8)
    coordinator._max_soc = 100
    coordinator._timed_charge_max_soc = 40
    coordinator._timed_charge_min_soc = 15 if method == "fixed" else None
    battery = {"battery_soc_min": 0, "ic_max_power_reference": 4600}
    await _start_measured_tariff_charge(
        coordinator, midnight.replace(minute=25), **battery
    )
    if method == "bridge":
        plan = coordinator._bridge_session.plan
        assert plan is not None
        assert plan.target_soc == pytest.approx(40)
        assert plan.charge_energy_wh == pytest.approx(3000)
    coordinator.async_write_extended_register.reset_mock()
    for now in (
        midnight.replace(hour=1, minute=15),
        midnight.replace(hour=2, minute=5),
        end - timedelta(seconds=1),
    ):
        await _evaluate(
            coordinator,
            now,
            _data(now, soc=40, observation=False)
            | battery
            | {"storage_power_active": 0},
        )
        assert not coordinator._timed_charge_active
        assert coordinator._sun_charge_timed_discharge
        assert coordinator._sun_charge_power == 0
        assert coordinator._timed_discharge_state.expires_at == end.astimezone(UTC)
    assert [
        call.args for call in coordinator.async_write_extended_register.await_args_list
    ] == [
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT),
        (REG_SUN_IC_POWER_SETPOINT_PCT, 0),
    ]

    await _evaluate(coordinator, end, _data(end, soc=40, observation=False) | battery)
    assert coordinator._timed_discharge_state is None
    assert not coordinator.sun_charge_active
    coordinator.async_write_extended_register.assert_awaited_with(
        REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER
    )


@pytest.mark.parametrize("reason", ["deadline", "missing_forecast", "missing_high"])
async def test_bridge_writer_switches_to_hold_without_poll(
    coordinator: SaxPowerCoordinator, reason: str
) -> None:
    """REQ-BRIDGE-CHARGE: only the tariff end may release confirmed charging."""
    await _start_measured_tariff_charge(coordinator, NOW)
    await coordinator._async_cancel_sun_charge_task()
    coordinator.async_write_extended_register.reset_mock()
    clock = NOW + timedelta(minutes=5)
    if reason == "deadline":
        clock = NOW + timedelta(minutes=30)
        coordinator._high_data = _data(clock, soc=20, observation=False)
    elif reason == "missing_forecast":
        coordinator._pv_bridge_forecast.pv_start.return_value = None
    else:
        coordinator._high_sample_time = None
    end = NOW.replace(hour=6)
    sleeps = 0

    async def advance(_interval: float) -> None:
        nonlocal clock, sleeps
        sleeps += 1
        assert sleeps <= 2
        if sleeps == 2:
            assert coordinator._sun_charge_timed_discharge
            assert not coordinator._timed_charge_active
            assert coordinator._active_charge_deadline() is None
            assert coordinator._bridge_session.started is (reason != "deadline")
            clock = end

    with (
        patch(_CLOCK, return_value=100),
        patch(
            "custom_components.sax_power.coordinator.asyncio.sleep", side_effect=advance
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            side_effect=lambda: clock,
        ),
    ):
        await coordinator._async_sun_charge_loop()

    assert clock == end
    assert coordinator._timed_discharge_state is None
    assert [
        call.args for call in coordinator.async_write_extended_register.await_args_list
    ] == [
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT),
        (REG_SUN_IC_POWER_SETPOINT_PCT, 0),
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER),
    ]


@pytest.mark.parametrize(
    "register", [REG_SUN_IC_CONTROL_MODE, REG_SUN_IC_POWER_SETPOINT_PCT]
)
@pytest.mark.parametrize("reject_zero", [False, True])
async def test_measured_bridge_expiring_during_ack_preserves_proof(
    coordinator: SaxPowerCoordinator, register: int, reject_zero: bool
) -> None:
    """REQ-BRIDGE-CHARGE: only a failed zero requires a mode reset and retry."""
    await _start_measured_tariff_charge(coordinator, NOW)
    await coordinator._async_cancel_sun_charge_task()
    deadline = NOW + timedelta(minutes=30)
    clock = deadline - timedelta(seconds=1)
    coordinator.data = _data(clock, soc=20, observation=False) | {
        "storage_power_active": 0
    }
    coordinator._high_data = dict(coordinator.data)

    async def late_ack(address: int, value: int) -> None:
        nonlocal clock
        if reject_zero and address == REG_SUN_IC_POWER_SETPOINT_PCT and value == 0:
            raise HomeAssistantError("0 W abgelehnt")
        if address == register:
            clock = deadline

    coordinator.async_write_extended_register = AsyncMock(side_effect=late_ack)
    with (
        patch(_CLOCK, return_value=100),
        patch(
            "custom_components.sax_power.coordinator.dt_util.now",
            side_effect=lambda: clock,
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            side_effect=lambda: clock,
        ),
    ):
        async with coordinator._charge_control_lock:
            with pytest.raises(HomeAssistantError):
                await coordinator.async_start_sun_charge(MIN_SETPOINT_POWER)
            assert coordinator._timed_discharge_is_active(clock)
            assert not coordinator._timed_charge_active
            assert coordinator._sun_charge_timed_discharge is not reject_zero
            calls = [
                call.args
                for call in coordinator.async_write_extended_register.await_args_list
            ]
            expected = [(REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT)]
            if register == REG_SUN_IC_POWER_SETPOINT_PCT:
                expected.append((REG_SUN_IC_POWER_SETPOINT_PCT, to_unsigned16(-10000)))
            expected.append((REG_SUN_IC_POWER_SETPOINT_PCT, 0))
            if reject_zero:
                expected.append(
                    (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER)
                )
            assert calls == expected
        if reject_zero:
            coordinator.async_write_extended_register.side_effect = None
            await _evaluate(coordinator, clock, coordinator.data)
        else:
            worker = coordinator._month_control_task
            assert worker is not None
            await worker

    assert not coordinator._timed_charge_active
    assert coordinator._sun_charge_timed_discharge
    assert coordinator._sun_charge_power == 0
    assert coordinator.sun_charge_active
    coordinator.async_write_extended_register.assert_awaited_with(
        REG_SUN_IC_POWER_SETPOINT_PCT, 0
    )


async def test_bridge_hold_survives_restart_and_method_change(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: preserve the tariff proof independently of the plan."""
    await _start_measured_tariff_charge(coordinator, NOW)
    await coordinator.async_shutdown()
    restored = SaxPowerCoordinator(
        coordinator.hass,
        MagicMock(),
        64,
        100,
        10,
        coordinator.entry_id,
        options=dict(coordinator.options),
    )
    restored.async_write_extended_register = AsyncMock()
    restored._timed_charge_enabled = True
    restored._timed_charge_min_soc = 15
    now = NOW.replace(hour=3)
    try:
        with patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow", return_value=now
        ):
            await restored.async_load_timed_discharge_state()
        await _evaluate(
            restored,
            now,
            _data(now, soc=20, observation=False)
            | {"smartmeter_power": -500, "storage_power_active": 0},
        )
        assert restored._bridge_session.plan is None
        assert restored._sun_charge_timed_discharge
        assert restored._sun_charge_power == -500
        restored.options[CONF_BRIDGE_CHARGE_ENABLED] = False
        await _evaluate(restored, now, _data(now, soc=20, observation=False))
        assert restored._timed_discharge_state == coordinator._timed_discharge_state
        assert restored.sun_charge_active
        assert restored._sun_charge_timed_discharge
        assert (
            await restored._timed_discharge_store.async_load()
            == restored._timed_discharge_state
        )
    finally:
        await restored.async_shutdown()


async def test_basic_soc_rounding_does_not_replace_precise_plan_target(
    coordinator: SaxPowerCoordinator,
) -> None:
    await _evaluate(coordinator, NOW, _data(NOW))
    later = NOW + timedelta(minutes=29)
    await _evaluate(coordinator, later, _data(later, soc=19.9, observation=False))
    assert coordinator._bridge_session.plan.target_soc == 20
    assert coordinator.data["soc"] == 20
    assert coordinator._timed_charge_active


async def test_basic_soc_at_network_limit_finishes_bridge_after_planned_end(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: The network SOC ceiling still applies to an extension."""
    coordinator._timed_charge_max_soc = 20
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    assert coordinator._timed_charge_active
    assert plan is not None and plan.end is not None and plan.latest_end is not None
    now = plan.end + timedelta(seconds=2)
    assert now < plan.latest_end
    coordinator._basic_data["soc"] = 20
    coordinator.async_start_sun_charge.reset_mock()
    coordinator.async_stop_sun_charge.reset_mock()

    await _evaluate(coordinator, now, _data(now, soc=19.9, observation=False))

    assert not coordinator._timed_charge_active
    assert coordinator._bridge_session.completed_at == now
    coordinator.async_start_sun_charge.assert_not_awaited()
    coordinator.async_stop_sun_charge.assert_awaited_once()


@pytest.mark.parametrize(
    "key,value",
    [
        ("battery_soc", -1),
        ("battery_soc", 101),
        ("battery_capacity", 0),
        ("ic_max_power_reference", 0),
        ("battery_soc_min", None),
    ],
)
async def test_invalid_measurement_stops_active_plan(
    coordinator: SaxPowerCoordinator, key: str, value: Any
) -> None:
    await _evaluate(coordinator, NOW, _data(NOW))
    later = NOW + timedelta(minutes=2)
    data = _data(later, observation=False)
    data[key] = value
    await _evaluate(coordinator, later, data)
    assert not coordinator._timed_charge_active
    assert coordinator.data["bridge_charge_plan"] == "paused"
    coordinator.async_stop_sun_charge.assert_awaited()


@pytest.mark.parametrize(
    "setting", ["disabled", "months", "pv_missing", "window", "max_soc"]
)
async def test_changed_permissions_invalidate_running_plan(
    coordinator: SaxPowerCoordinator, setting: str
) -> None:
    await _evaluate(coordinator, NOW, _data(NOW))
    if setting == "disabled":
        coordinator._timed_charge_enabled = False
    elif setting == "months":
        coordinator._timed_charge_months = set()
    elif setting == "pv_missing":
        coordinator._pv_bridge_forecast.pv_start.return_value = None
    elif setting == "window":
        coordinator.options = dict(coordinator.options) | {
            "economics_tou_window_1": {
                "start": "03:00:00",
                "end": "06:00:00",
                "price_eur_kwh": 0.1,
            }
        }
    else:
        coordinator._max_soc = 12
    later = NOW + timedelta(minutes=2)
    await _evaluate(coordinator, later, _data(later, soc=11, observation=False))
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_charge_deadline is None


async def test_new_mode_keeps_legacy_discharge_hold(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator._timed_discharge_state = TimedDischargeState(NOW + timedelta(hours=6))
    await _evaluate(coordinator, NOW, _data(NOW, soc=60))
    assert coordinator._timed_discharge_is_active(NOW)
    coordinator.async_start_sun_charge.assert_awaited_with(
        0, timed_discharge_hold=True, data=coordinator.data
    )


async def test_writer_enforces_expiry_without_poll(
    coordinator: SaxPowerCoordinator,
) -> None:
    _end_low_tariff(coordinator, "00:30:00")
    await _evaluate(coordinator, NOW, _data(NOW))
    deadline = coordinator._bridge_charge_deadline
    with (
        patch("custom_components.sax_power.coordinator.asyncio.sleep", new=AsyncMock()),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=deadline,
        ),
    ):
        await coordinator._async_sun_charge_loop()
    coordinator.async_write_extended_register.assert_awaited_once_with(
        REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER
    )
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_charge_deadline is None


@pytest.mark.parametrize("stop", ["minimum", "tariff_end"])
async def test_writer_continues_toward_minimum_after_planned_end_without_poll(
    coordinator: SaxPowerCoordinator, stop: str
) -> None:
    """REQ-BRIDGE-CHARGE: Only the authorized window may cover a slow charge."""
    _end_low_tariff(coordinator, "00:45:00")
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    assert plan is not None and plan.end == NOW + timedelta(minutes=30)
    assert plan.latest_end == NOW + timedelta(minutes=45)
    cutoff = plan.end + timedelta(seconds=2) if stop == "minimum" else plan.latest_end
    clock = plan.end
    coordinator._sun_charge_power = MIN_SETPOINT_POWER
    coordinator._high_data = _data(clock, soc=19.9, observation=False)
    sleeps = 0

    async def advance_after_first_write(_interval: float) -> None:
        nonlocal clock, sleeps
        sleeps += 1
        assert sleeps <= 2
        if sleeps == 2:
            clock = cutoff
            coordinator._high_data = _data(
                clock, soc=20 if stop == "minimum" else 19.9, observation=False
            )

    with (
        patch(
            "custom_components.sax_power.coordinator.asyncio.sleep",
            side_effect=advance_after_first_write,
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            side_effect=lambda: clock,
        ),
        patch(_CLOCK, return_value=100),
    ):
        await coordinator._async_sun_charge_loop()

    assert [
        call.args for call in coordinator.async_write_extended_register.await_args_list
    ] == [
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT),
        (REG_SUN_IC_POWER_SETPOINT_PCT, to_unsigned16(-10000)),
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER),
    ]
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_charge_deadline is None
    assert coordinator._bridge_session.completed_at == cutoff


async def test_writer_finishes_extension_at_basic_network_soc_limit_without_poll(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: Basic SOC can revoke a periodic charging write."""
    coordinator._timed_charge_max_soc = 20
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    assert coordinator._timed_charge_active
    assert plan is not None and plan.end is not None and plan.latest_end is not None
    now = plan.end + timedelta(seconds=2)
    assert now < plan.latest_end
    coordinator._sun_charge_power = MIN_SETPOINT_POWER
    coordinator._basic_data["soc"] = 20
    coordinator._high_data = _data(now, soc=19.9, observation=False)

    with (
        patch(
            "custom_components.sax_power.coordinator.asyncio.sleep",
            side_effect=[None, AssertionError("Writer still active after SOC limit")],
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow", return_value=now
        ),
        patch(_CLOCK, return_value=100),
    ):
        await coordinator._async_sun_charge_loop()

    coordinator.async_write_extended_register.assert_awaited_once_with(
        REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER
    )
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_session.completed_at == now


async def test_writer_pauses_on_missing_forecast_without_poll(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: A stale forecast cannot authorize a periodic write."""
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    coordinator._pv_bridge_forecast.pv_start.return_value = None
    with (
        patch("custom_components.sax_power.coordinator.asyncio.sleep", new=AsyncMock()),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow", return_value=NOW
        ),
        patch(_CLOCK, return_value=100),
        patch.object(
            coordinator,
            "_async_write_sun_charge_setpoint",
            side_effect=AssertionError("No periodic setpoint without PV forecast"),
        ),
    ):
        await coordinator._async_sun_charge_loop()
    coordinator.async_write_extended_register.assert_awaited_once_with(
        REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER
    )
    assert not coordinator._timed_charge_active
    assert coordinator._bridge_charge_deadline is None
    assert coordinator._bridge_session.plan is plan
    assert coordinator._bridge_session.started
    assert coordinator._bridge_session.status == "paused"
    assert coordinator._bridge_session.attributes["reason"] == "pv_start_missing"


@pytest.mark.parametrize("phase", ["before", "mode_ack", "setpoint_ack"])
async def test_forecast_gap_blocks_or_rolls_back_charge_ack(
    coordinator: SaxPowerCoordinator, phase: str
) -> None:
    """REQ-BRIDGE-CHARGE: Each ACK must still have a current forecast."""
    await _evaluate(coordinator, NOW, _data(NOW))

    async def write(address: int, value: int) -> None:
        if (
            (
                phase == "mode_ack"
                and address == REG_SUN_IC_CONTROL_MODE
                and value == SUN_IC_CONTROL_MODE_SETPOINT
            )
            or phase == "setpoint_ack"
            and address == REG_SUN_IC_POWER_SETPOINT_PCT
        ):
            coordinator._pv_bridge_forecast.pv_start.return_value = None

    coordinator.async_write_extended_register = AsyncMock(side_effect=write)
    if phase == "before":
        coordinator._pv_bridge_forecast.pv_start.return_value = None
    with (
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow", return_value=NOW
        ),
        patch(_CLOCK, return_value=100),
    ):
        with pytest.raises(HomeAssistantError):
            await coordinator._async_write_sun_charge_setpoint(
                MIN_SETPOINT_POWER, data=coordinator.data
            )
    calls = [
        call.args for call in coordinator.async_write_extended_register.await_args_list
    ]
    if phase == "before":
        assert calls == []
    else:
        assert calls[0] == (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT)
        assert calls[-1] == (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER)
        assert len(calls) == (3 if phase == "setpoint_ack" else 2)


async def test_new_deadline_replaces_sleeping_legacy_writer(
    coordinator: SaxPowerCoordinator,
) -> None:
    sleeping = asyncio.create_task(asyncio.sleep(3600))
    coordinator._sun_charge_task = sleeping
    await _evaluate(coordinator, NOW, _data(NOW))
    assert sleeping.cancelled()
    assert coordinator._bridge_charge_deadline == NOW + timedelta(minutes=30)


@pytest.mark.parametrize(
    "delayed_register", [REG_SUN_IC_CONTROL_MODE, REG_SUN_IC_POWER_SETPOINT_PCT]
)
@pytest.mark.parametrize("via_options", [False, True])
@pytest.mark.parametrize(
    ("key", "value", "energy_wh"),
    [
        (CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH, 1.4, 1400),
        (CONF_BRIDGE_CHARGE_SOC_BUFFER, 20, 4000 / 3),
    ],
)
async def test_bridge_setting_change_revokes_write_during_either_ack(
    coordinator: SaxPowerCoordinator,
    delayed_register: int,
    via_options: bool,
    key: str,
    value: float,
    energy_wh: float,
) -> None:
    """REQ-BRIDGE-CHARGE: A reply cannot restore an older minimum."""
    await _evaluate(coordinator, NOW, _data(NOW))
    entered = asyncio.Event()
    release = asyncio.Event()
    dashboard_sync_started = asyncio.Event()
    release_dashboard = asyncio.Event()
    entry = MockConfigEntry(
        domain=DOMAIN, entry_id=coordinator.entry_id, options=dict(coordinator.options)
    )
    entry.add_to_hass(coordinator.hass)
    entry.add_update_listener(async_update_options)
    coordinator.hass.data.setdefault(DOMAIN, {})[entry.entry_id] = {
        DATA_COORDINATOR: coordinator
    }

    async def sync_dashboard(*_args: Any) -> None:
        dashboard_sync_started.set()
        await release_dashboard.wait()

    async def write(address: int, value: int) -> None:
        if address == delayed_register and value != SUN_IC_CONTROL_MODE_SMARTMETER:
            entered.set()
            await release.wait()

    coordinator.async_write_extended_register = AsyncMock(side_effect=write)
    with (
        patch("custom_components.sax_power.coordinator.dt_util.now", return_value=NOW),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow", return_value=NOW
        ),
        patch(_CLOCK, return_value=100),
        patch("custom_components.sax_power.async_sync_vue_dashboard", sync_dashboard),
    ):
        async with coordinator._charge_control_lock:
            command = asyncio.create_task(
                coordinator._async_write_sun_charge_setpoint(
                    MIN_SETPOINT_POWER, data=coordinator.data
                )
            )
            try:
                await asyncio.wait_for(entered.wait(), 1)
                if via_options:
                    coordinator.hass.config_entries.async_update_entry(
                        entry,
                        options={
                            **entry.options,
                            key: value,
                        },
                    )
                    await asyncio.wait_for(dashboard_sync_started.wait(), 1)
                else:
                    await asyncio.wait_for(
                        coordinator.async_set_charging_settings({key: value}), 1
                    )
                assert coordinator.options[key] == entry.options[key] == value
                assert coordinator._bridge_session.plan is None
                revision = coordinator._tariff_source_revision
                with pytest.raises(HomeAssistantError):
                    coordinator._check_timed_charge_write(MIN_SETPOINT_POWER)
            finally:
                release.set()
                release_dashboard.set()
            with pytest.raises(HomeAssistantError):
                await command
            worker = coordinator._month_control_task
            assert worker is not None
        await worker

    calls = [
        call.args for call in coordinator.async_write_extended_register.await_args_list
    ]
    assert calls[0] == (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT)
    assert calls[-1] == (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER)
    assert len(calls) == (2 if delayed_register == REG_SUN_IC_CONTROL_MODE else 3)
    assert coordinator._tariff_control_revision == revision
    assert coordinator._bridge_session.plan is not None
    assert coordinator._bridge_session.plan.charge_energy_wh == pytest.approx(energy_wh)


async def test_deadline_expiring_during_mode_ack_rolls_back_without_setpoint(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: An ACK cannot extend the finite charge permission."""
    from homeassistant.exceptions import HomeAssistantError

    from custom_components.sax_power.const import SUN_IC_CONTROL_MODE_SETPOINT

    await _evaluate(coordinator, NOW, _data(NOW))
    coordinator._bridge_charge_deadline = NOW + timedelta(seconds=2)
    clock = NOW

    async def write(address: int, value: int) -> None:
        nonlocal clock
        if address == REG_SUN_IC_CONTROL_MODE and value == SUN_IC_CONTROL_MODE_SETPOINT:
            clock = NOW + timedelta(seconds=3)

    coordinator.async_write_extended_register = AsyncMock(side_effect=write)
    with (
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            side_effect=lambda: clock,
        ),
        patch(_CLOCK, return_value=100),
    ):
        with pytest.raises(HomeAssistantError):
            await coordinator._async_write_sun_charge_setpoint(
                MIN_SETPOINT_POWER, data=coordinator.data
            )
    calls = [
        call.args for call in coordinator.async_write_extended_register.await_args_list
    ]
    assert calls == [
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT),
        (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER),
    ]


@pytest.mark.parametrize("low_tariff", [True, False])
async def test_calibration_cannot_restore_hidden_legacy_window(
    coordinator: SaxPowerCoordinator, low_tariff: bool
) -> None:
    """REQ-BRIDGE-CHARGE: Calibration raises only the cap, not tariff permission."""
    coordinator._cell_calibration_active = True
    coordinator._async_update_cell_calibration = AsyncMock(return_value=False)
    coordinator._timed_charge_min_soc = 100
    coordinator._timed_charge_start = dt_time(12) if low_tariff else dt_time(0)
    coordinator._timed_charge_end = dt_time(18) if low_tariff else dt_time(6)
    if not low_tariff:
        coordinator.options = dict(coordinator.options) | {
            "economics_tou_window_1": {
                "start": "03:00:00",
                "end": "06:00:00",
                "price_eur_kwh": 0.1,
            }
        }
    await _evaluate(coordinator, NOW, _data(NOW))
    assert coordinator._timed_charge_active is low_tariff
    assert coordinator.effective_timed_charge_max_soc == 100


async def test_replanning_uses_same_new_consumption_for_pv_and_energy(
    coordinator: SaxPowerCoordinator,
) -> None:
    await _evaluate(coordinator, NOW, _data(NOW))
    end = coordinator._bridge_charge_deadline
    assert end is not None
    await _evaluate(coordinator, end, _data(end, soc=20, observation=False))
    next_time = end + timedelta(minutes=1)
    data = _data(next_time, soc=14)
    data["discharge_forecast_attributes"]["average_discharge_w"] = 2000
    await _evaluate(coordinator, next_time, data)
    coordinator._pv_bridge_forecast.pv_start.assert_called_with(next_time, 2000)
    assert coordinator._bridge_session.attributes["average_discharge_w"] == 2000


@pytest.mark.parametrize(
    "soc,status,shortfall", [(11, "insufficient", 0.4), (15, "complete", 0)]
)
async def test_deadline_with_missing_pv_reports_measured_completion(
    coordinator: SaxPowerCoordinator, soc: float, status: str, shortfall: float
) -> None:
    """REQ-BRIDGE-CHARGE: Forecast gaps cannot hide a charge shortfall (#252)."""
    _end_low_tariff(coordinator, "00:30:00")
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    assert plan is not None and plan.end is not None
    coordinator._pv_bridge_forecast.pv_start.return_value = None
    await _evaluate(coordinator, plan.end, _data(plan.end, soc=soc, observation=False))
    attributes = coordinator.data["bridge_charge_plan_attributes"]
    assert coordinator.data["bridge_charge_plan"] == status
    assert attributes["shortfall_kwh"] == pytest.approx(shortfall)
    assert attributes["reason"] == ("charge_shortfall" if shortfall else None)
    assert attributes["data_gap_reason"] == "pv_start_missing"
    assert attributes["completion_evaluated_at"] == plan.end.isoformat()
    assert not coordinator._bridge_session.started
    coordinator.async_start_sun_charge.reset_mock()
    recovered = plan.end + timedelta(minutes=2)
    coordinator._pv_bridge_forecast.pv_start.return_value = NOW + timedelta(hours=3)
    await _evaluate(
        coordinator, recovered, _data(recovered, soc=soc, observation=False)
    )
    assert coordinator.data["bridge_charge_plan"] == status
    assert coordinator.data["bridge_charge_plan_attributes"] == attributes
    coordinator.async_start_sun_charge.assert_not_awaited()


@pytest.mark.parametrize("gap", ["missing", "stale", "pv_and_stale"])
@pytest.mark.parametrize("recovery_soc", [11, 15])
async def test_expired_plan_defers_completion_until_measurements_recover(
    coordinator: SaxPowerCoordinator, gap: str, recovery_soc: float
) -> None:
    """REQ-BRIDGE-CHARGE: Unknown energy is never replaced by cached plan zero."""
    _end_low_tariff(coordinator, "00:30:00")
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    assert plan is not None and plan.end is not None
    data = _data(plan.end, soc=50, observation=False)
    if gap == "missing":
        data["battery_capacity"] = None
    if gap == "pv_and_stale":
        coordinator._pv_bridge_forecast.pv_start.return_value = None
    with patch.object(
        coordinator,
        "_timed_discharge_measurements_fresh",
        return_value=gap == "missing",
    ):
        await _evaluate(coordinator, plan.end, data)
    attributes = coordinator.data["bridge_charge_plan_attributes"]
    assert coordinator.data["bridge_charge_plan"] == "waiting_for_data"
    assert attributes["shortfall_kwh"] is None
    assert attributes["completion_evaluated_at"] is None
    assert attributes["reason"] == "measurements_missing"
    assert attributes["data_gap_reason"] == (
        "pv_start_missing" if gap == "pv_and_stale" else "measurements_missing"
    )
    recovered = plan.end + timedelta(minutes=2)
    coordinator.async_start_sun_charge.reset_mock()
    await _evaluate(
        coordinator, recovered, _data(recovered, soc=recovery_soc, observation=False)
    )
    shortfall = max(0, 28 / 60 - (recovery_soc - 10) / 10)
    assert coordinator.data["bridge_charge_plan"] == (
        "insufficient" if shortfall else "complete"
    )
    attributes = coordinator.data["bridge_charge_plan_attributes"]
    assert attributes["shortfall_kwh"] == pytest.approx(shortfall)
    assert attributes["completion_evaluated_at"] == recovered.isoformat()
    assert attributes["reason"] == ("charge_shortfall" if shortfall else None)
    assert coordinator._bridge_session.plan is plan
    assert coordinator._bridge_session.completed_at == plan.end
    assert not coordinator._timed_charge_active
    coordinator.async_start_sun_charge.assert_not_awaited()


async def test_target_soc_with_missing_pv_finishes_frozen_plan_before_deadline(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: Fresh target feedback also ends a paused charge."""
    _end_low_tariff(coordinator, "00:25:00")
    coordinator._timed_charge_max_soc = 15
    await _evaluate(coordinator, NOW, _data(NOW))
    assert coordinator._bridge_session.started
    coordinator._pv_bridge_forecast.pv_start.return_value = None
    finished = NOW + timedelta(minutes=10)
    await _evaluate(coordinator, finished, _data(finished, soc=15, observation=False))
    assert not coordinator._bridge_session.started
    assert coordinator._bridge_session.completed_at == finished
    assert coordinator.data["bridge_charge_plan"] == "insufficient"
    assert coordinator.data["bridge_charge_plan_attributes"][
        "shortfall_kwh"
    ] == pytest.approx(1 / 3)


@pytest.mark.parametrize("pv_available", [True, False])
async def test_completion_needs_no_charge_power_reference(
    coordinator: SaxPowerCoordinator, pv_available: bool
) -> None:
    """REQ-BRIDGE-CHARGE: Actual remaining energy does not need a charging rate."""
    _end_low_tariff(coordinator, "00:30:00")
    await _evaluate(coordinator, NOW, _data(NOW))
    plan = coordinator._bridge_session.plan
    assert plan is not None and plan.end is not None
    if not pv_available:
        coordinator._pv_bridge_forecast.pv_start.return_value = None
    data = _data(plan.end, soc=11, observation=False)
    data["ic_max_power_reference"] = None
    await _evaluate(coordinator, plan.end, data)
    assert coordinator.data["bridge_charge_plan"] == "insufficient"
    assert coordinator.data["bridge_charge_plan_attributes"][
        "shortfall_kwh"
    ] == pytest.approx(0.4)


@pytest.mark.parametrize("measurements_fresh", [True, False])
async def test_writer_expiry_uses_only_fresh_measurements_for_completion(
    coordinator: SaxPowerCoordinator, measurements_fresh: bool
) -> None:
    """REQ-BRIDGE-CHARGE: Deadline enforcement and polls share the same verdict."""
    _end_low_tariff(coordinator, "00:30:00")
    await _evaluate(coordinator, NOW, _data(NOW))
    deadline = coordinator._bridge_charge_deadline
    assert deadline is not None
    coordinator.data = _data(deadline, soc=50, observation=False)
    coordinator._high_data = _data(deadline, soc=11, observation=False)
    with (
        patch("custom_components.sax_power.coordinator.asyncio.sleep", new=AsyncMock()),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=deadline,
        ),
        patch.object(
            coordinator,
            "_timed_discharge_measurements_fresh",
            return_value=measurements_fresh,
        ),
    ):
        await coordinator._async_sun_charge_loop()
    attributes = coordinator.data["bridge_charge_plan_attributes"]
    assert attributes["completed_at"] == deadline.isoformat()
    if measurements_fresh:
        assert coordinator.data["bridge_charge_plan"] == "insufficient"
        assert attributes["shortfall_kwh"] == pytest.approx(0.4)
        assert "data_gap_reason" not in attributes
    else:
        assert coordinator.data["bridge_charge_plan"] == "waiting_for_data"
        assert attributes["shortfall_kwh"] is None
        assert attributes["data_gap_reason"] == "measurements_missing"
    assert not coordinator._timed_charge_active
    coordinator.async_write_extended_register.assert_awaited_once_with(
        REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER
    )


async def test_invalid_new_consumption_cannot_erase_completed_plan(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: Invalid new demand leaves the prior verdict reviewable."""
    _end_low_tariff(coordinator, "00:30:00")
    await _evaluate(coordinator, NOW, _data(NOW))
    deadline = coordinator._bridge_charge_deadline
    assert deadline is not None
    await _evaluate(coordinator, deadline, _data(deadline, soc=11, observation=False))
    later = deadline + timedelta(minutes=2)
    data = _data(later)
    data["discharge_forecast_attributes"]["average_discharge_w"] = None
    await _evaluate(coordinator, later, data)
    assert coordinator.data["bridge_charge_plan"] == "insufficient"
    assert coordinator.data["bridge_charge_plan_attributes"][
        "shortfall_kwh"
    ] == pytest.approx(0.4)
    assert coordinator._bridge_session.completed_at == deadline


def _publish_at(
    coordinator: SaxPowerCoordinator,
    now: datetime,
    data: dict[str, Any],
    *,
    update_high: bool = True,
) -> dict[str, Any]:
    coordinator.data = data
    if update_high:
        coordinator._high_data = dict(data)
    with (
        patch(_CLOCK, return_value=100),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow", return_value=now
        ),
    ):
        coordinator._publish_charge_state(data)
    return data["bridge_charge_plan_attributes"]


def _measure_running_charge(coordinator: SaxPowerCoordinator) -> None:
    """Supply a new HIGH measurement taken after the acknowledged start."""
    coordinator._sun_charge_task = asyncio.get_running_loop().create_future()
    coordinator._sun_charge_power = -2000
    coordinator._sun_charge_commanded_mode = SUN_IC_CONTROL_MODE_SETPOINT
    coordinator._high_sample_control_mode = SUN_IC_CONTROL_MODE_SETPOINT
    coordinator._high_sample_revision = coordinator._timed_charge_start_revision + 1
    coordinator._high_sample_started_at = coordinator._timed_charge_started_at


async def test_live_charge_progress_updates_without_mutating_frozen_plan(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: the actual target and measured rate drive the ETA."""
    data = _data(NOW) | {"storage_power_active": -2000}
    await _evaluate(coordinator, NOW, data)
    frozen = dict(coordinator._bridge_session.attributes)
    _measure_running_charge(coordinator)
    first = _publish_at(coordinator, NOW, data)
    assert first["charging_active"] is True
    assert first["charging_power_w"] == 2000
    assert first["charging_target_soc"] == 20
    assert first["charging_max_soc"] == 80
    assert first["charging_remaining_seconds"] == 1800
    later = NOW + timedelta(minutes=2)
    next_data = _data(later, soc=12, observation=False) | {
        "storage_power_active": -4000
    }
    updated = _publish_at(coordinator, later, next_data)
    assert updated["charging_power_w"] == 4000
    assert updated["charging_remaining_seconds"] == pytest.approx(8 * 69 / 40 * 60)
    assert coordinator._bridge_session.attributes == frozen
    coordinator.async_start_sun_charge.reset_mock()
    coordinator.async_write_extended_register.reset_mock()
    next_data["storage_power_active"] = -100
    bounded = _publish_at(coordinator, later, next_data)
    assert bounded["charging_remaining_seconds"] == 28 * 60
    coordinator.async_start_sun_charge.assert_not_awaited()
    coordinator.async_write_extended_register.assert_not_awaited()


@pytest.mark.parametrize("calibration", [False, True])
async def test_fixed_soc_charging_publishes_progress_while_bridge_is_off(
    coordinator: SaxPowerCoordinator, calibration: bool
) -> None:
    """REQ-VUE-ELECTRICITY-TARIFF: fixed charging uses its effective SOC cap."""
    coordinator.options = dict(coordinator.options) | {
        CONF_BRIDGE_CHARGE_ENABLED: False
    }
    coordinator._timed_charge_min_soc = 50
    coordinator._max_soc = 60
    coordinator._cell_calibration_active = calibration
    coordinator._async_update_cell_calibration = AsyncMock(return_value=False)
    await coordinator.hass.config.async_set_time_zone("UTC")
    now = NOW + timedelta(hours=2)
    data = _data(now, soc=40) | {"storage_power_active": -2000}
    await _evaluate(coordinator, now, data)
    assert coordinator._timed_charge_active
    _measure_running_charge(coordinator)
    attributes = _publish_at(coordinator, now, data)
    assert data["bridge_charge_plan"] == "off"
    assert attributes["charging_active"] is True
    assert attributes["charging_target_soc"] == (100 if calibration else 60)
    assert attributes["charging_max_soc"] == (100 if calibration else 60)
    # At 2 kW, 40–90% takes 150 minutes. The curve adds 70.5 minutes to 100%.
    assert attributes["charging_remaining_seconds"] == (
        220.5 * 60 if calibration else 3600
    )
    coordinator._tariff_charge_deadline = now + timedelta(minutes=10)
    attributes = _publish_at(coordinator, now, data)
    assert attributes["charging_remaining_seconds"] == 600


@pytest.mark.parametrize(
    "unavailable",
    [
        "stale",
        "basic_failed",
        "no_power",
        "discharging",
        "paused",
        "end",
        "old_revision",
        "read_started_before_ack",
        "readback_mode",
        "commanded_mode",
        "writer_finished",
        "zero_setpoint",
    ],
)
async def test_inactive_or_unmeasured_charge_clears_all_live_progress(
    coordinator: SaxPowerCoordinator, unavailable: str
) -> None:
    """REQ-BRIDGE-CHARGE: a retained plan alone cannot claim running charge."""
    data = _data(NOW) | {"storage_power_active": -2000}
    await _evaluate(coordinator, NOW, data)
    _measure_running_charge(coordinator)
    assert _publish_at(coordinator, NOW, data)["charging_active"] is True
    if unavailable == "stale":
        coordinator._high_sample_time = 94.9
    elif unavailable == "basic_failed":
        coordinator._basic_read_failed = True
    elif unavailable == "no_power":
        data["storage_power_active"] = None
    elif unavailable == "discharging":
        data["storage_power_active"] = 1000
    elif unavailable == "paused":
        coordinator._bridge_session.pause("pv_surplus")
    elif unavailable == "old_revision":
        coordinator._high_sample_revision = coordinator._timed_charge_start_revision
    elif unavailable == "read_started_before_ack":
        coordinator._high_sample_started_at = coordinator._timed_charge_started_at - 1
    elif unavailable == "readback_mode":
        coordinator._high_sample_control_mode = SUN_IC_CONTROL_MODE_SMARTMETER
    elif unavailable == "commanded_mode":
        coordinator._sun_charge_commanded_mode = SUN_IC_CONTROL_MODE_SMARTMETER
    elif unavailable == "writer_finished":
        coordinator._sun_charge_task.cancel()
        await asyncio.gather(coordinator._sun_charge_task, return_exceptions=True)
    elif unavailable == "zero_setpoint":
        coordinator._sun_charge_power = 0
    plan = coordinator._bridge_session.plan
    assert plan is not None
    now = plan.latest_end if unavailable == "end" else NOW
    assert now is not None
    attributes = _publish_at(coordinator, now, data)
    assert attributes["charging_active"] is False
    for key in (
        "charging_power_w",
        "charging_target_soc",
        "charging_max_soc",
        "charging_remaining_seconds",
    ):
        assert attributes[key] is None


@pytest.mark.parametrize("phase", ["mode", "setpoint"])
@pytest.mark.parametrize("failed", [False, True])
async def test_progress_waits_for_both_physical_charge_acknowledgments(
    coordinator: SaxPowerCoordinator, phase: str, failed: bool
) -> None:
    """REQ-BRIDGE-CHARGE: pending physical writes never publish charging."""
    entered = asyncio.Event()
    release = asyncio.Event()

    async def delayed_write(address: int, value: int) -> None:
        if (
            phase == "mode"
            and address == REG_SUN_IC_CONTROL_MODE
            and value == SUN_IC_CONTROL_MODE_SETPOINT
            or phase == "setpoint"
            and address == REG_SUN_IC_POWER_SETPOINT_PCT
        ):
            entered.set()
            await release.wait()
            if failed:
                raise HomeAssistantError("delayed failed acknowledgment")

    coordinator.async_start_sun_charge = (
        SaxPowerCoordinator.async_start_sun_charge.__get__(coordinator)
    )
    coordinator.async_write_extended_register = AsyncMock(side_effect=delayed_write)
    data = _data(NOW) | {"storage_power_active": -2000}
    task = asyncio.create_task(_evaluate(coordinator, NOW, data))
    try:
        await entered.wait()
        pending = _publish_at(coordinator, NOW, data)
        assert pending["charging_active"] is False
        assert pending["charging_remaining_seconds"] is None
        release.set()
        if failed:
            with pytest.raises(HomeAssistantError):
                await task
        else:
            await task
        assert data["bridge_charge_plan_attributes"]["charging_active"] is False
        if not failed:
            coordinator._high_sample_revision += 1
            coordinator._high_sample_started_at = coordinator._timed_charge_started_at
            coordinator._high_sample_control_mode = SUN_IC_CONTROL_MODE_SETPOINT
            assert _publish_at(coordinator, NOW, data)["charging_active"] is True
    finally:
        release.set()
        await asyncio.gather(task, return_exceptions=True)
        await coordinator._async_cancel_sun_charge_task()


async def test_post_charge_forecast_defers_discharge_to_confirmed_expiry(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator._bridge_session.completed_at = NOW
    coordinator._bridge_session.status = "complete"
    expiry = NOW + timedelta(minutes=45)
    coordinator._high_sample_time = 100
    coordinator._timed_discharge_state = TimedDischargeState(expiry)
    now = NOW + timedelta(minutes=2)
    attributes = _publish_at(coordinator, now, _data(now, soc=13))
    assert attributes["post_charge_status"] == "not_needed"
    assert (
        attributes["post_charge_forecast_attributes"]["discharge_at"]
        == (expiry + timedelta(minutes=18)).isoformat()
    )


async def test_completed_charge_returns_to_current_status_without_old_eta(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: completion must not retain the live running label."""
    await _evaluate(coordinator, NOW, _data(NOW) | {"storage_power_active": -2000})
    deadline = coordinator._bridge_charge_deadline
    assert deadline is not None
    data = _data(deadline, soc=20, observation=False) | {"storage_power_active": 1000}
    await _evaluate(coordinator, deadline, data)
    attributes = data["bridge_charge_plan_attributes"]
    assert data["bridge_charge_plan"] == "complete"
    assert attributes["charging_active"] is False
    assert attributes["charging_remaining_seconds"] is None
    assert attributes["post_charge_status"] == "unknown"
    assert attributes["post_charge_forecast_attributes"] == {}
    later = deadline + timedelta(minutes=1)
    data = _data(later, soc=15)
    data["discharge_forecast"] = later + timedelta(minutes=30)
    await _evaluate(coordinator, later, data)
    assert data["bridge_charge_plan"] == "not_needed"
    assert data["bridge_charge_plan_attributes"]["charging_active"] is False
    assert "post_charge_status" not in data["bridge_charge_plan_attributes"]


@pytest.mark.parametrize(
    "soc,buffer,expected",
    [
        (20, 0, "not_needed"),
        (15, 0, "needed"),
        (20, 15, "needed"),
        (25, 15, "not_needed"),
    ],
)
async def test_post_charge_display_uses_live_energy_and_preserves_historical_verdict(
    coordinator: SaxPowerCoordinator, soc: float, buffer: int, expected: str
) -> None:
    """REQ-VUE-ELECTRICITY-TARIFF: the archive cannot supply a green all-clear."""
    coordinator.options = {**coordinator.options, CONF_BRIDGE_CHARGE_SOC_BUFFER: buffer}
    session = coordinator._bridge_session
    session.completed_at = NOW
    session.status = "complete"
    session.attributes = {"completed_at": NOW.isoformat(), "shortfall_kwh": 0}
    now = NOW + timedelta(minutes=2)
    data = _data(now, soc=soc)
    data["discharge_forecast"] = now + timedelta(minutes=30)
    coordinator._high_sample_time = 100
    attributes = _publish_at(coordinator, now, data)
    assert attributes["post_charge_status"] == expected
    assert attributes["post_charge_forecast_attributes"] == {
        "observed_at": now.isoformat(),
        "observation_minutes": 15,
        "average_discharge_w": 1000,
        "discharge_at": (now + timedelta(minutes=6 * (soc - 10))).isoformat(),
        "pv_start": (NOW + timedelta(hours=1)).isoformat(),
    }
    assert session.status == "complete"
    assert session.attributes == {"completed_at": NOW.isoformat(), "shortfall_kwh": 0}
    coordinator.async_start_sun_charge.assert_not_awaited()
    coordinator.async_write_extended_register.assert_not_awaited()


@pytest.mark.parametrize(
    "missing",
    [
        "stale_measurement",
        "missing_observation",
        "stale_observation",
        "precharge_observation",
        "first_minute",
        "pv_start",
        "overflow_forecast",
        "unrepresentable_forecast",
        "capacity",
    ],
)
async def test_post_charge_verdict_needs_new_fresh_consumption_data(
    coordinator: SaxPowerCoordinator, missing: str
) -> None:
    """REQ-BRIDGE-CHARGE: missing current inputs stay unknown after completion."""
    session = coordinator._bridge_session
    session.completed_at = NOW
    session.status = "complete"
    session.attributes = {"completed_at": NOW.isoformat(), "shortfall_kwh": 0}
    now = NOW + timedelta(seconds=59 if missing == "first_minute" else 120)
    data = _data(now, soc=80)
    data["discharge_forecast"] = now + timedelta(hours=7)
    coordinator._high_sample_time = 94 if missing == "stale_measurement" else 100
    if missing == "missing_observation":
        data["discharge_forecast_attributes"] = {}
    elif missing == "stale_observation":
        data["discharge_forecast_attributes"]["observed_at"] = (
            now - timedelta(seconds=6)
        ).isoformat()
    elif missing == "precharge_observation":
        data["discharge_forecast_attributes"]["observed_at"] = (
            NOW - timedelta(seconds=1)
        ).isoformat()
    elif missing == "pv_start":
        coordinator._pv_bridge_forecast.pv_start.return_value = None
    elif missing == "overflow_forecast":
        data["discharge_forecast_attributes"]["average_discharge_w"] = 1e-308
    elif missing == "unrepresentable_forecast":
        data["discharge_forecast_attributes"]["average_discharge_w"] = 1e-9
    elif missing == "capacity":
        data["battery_capacity"] = None
    attributes = _publish_at(coordinator, now, data)
    assert attributes["post_charge_status"] == "unknown"
    assert attributes["post_charge_forecast_attributes"] == {}
    assert attributes["charging_active"] is False


@pytest.mark.parametrize("current_power", [0, 500])
async def test_high_measurement_evidence_cannot_validate_an_old_charging_snapshot(
    coordinator: SaxPowerCoordinator, current_power: int
) -> None:
    """REQ-BRIDGE-CHARGE: a worker may publish self.data during a newer poll."""
    old_data = _data(NOW) | {"storage_power_active": -2000}
    await _evaluate(coordinator, NOW, old_data)
    _measure_running_charge(coordinator)
    coordinator._high_data = old_data | {"storage_power_active": current_power}
    attributes = _publish_at(coordinator, NOW, old_data, update_high=False)
    assert attributes["charging_active"] is False
    assert attributes["charging_remaining_seconds"] is None


async def test_post_charge_verdict_uses_the_latest_high_soc(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: a previous full SOC cannot mask fresh missing energy."""
    coordinator._bridge_session.completed_at = NOW
    coordinator._bridge_session.status = "complete"
    now = NOW + timedelta(minutes=2)
    old_data = _data(now, soc=80)
    old_data["discharge_forecast"] = now + timedelta(hours=7)
    coordinator._high_data = _data(now, soc=15)
    coordinator._high_sample_time = 100
    attributes = _publish_at(coordinator, now, old_data, update_high=False)
    assert attributes["post_charge_status"] == "needed"
    assert (
        attributes["post_charge_forecast_attributes"]["discharge_at"]
        == (now + timedelta(minutes=30)).isoformat()
    )
    assert (
        attributes["post_charge_forecast_attributes"]["discharge_at"]
        != old_data["discharge_forecast"].isoformat()
    )


def _seasonal_morning(
    coordinator: SaxPowerCoordinator,
) -> tuple[tuple[datetime, datetime, float], ...]:
    store = coordinator.consumption
    store.recording = True
    store.history = History(
        UTC,
        [
            Interval(
                int((NOW - timedelta(days=d) + timedelta(minutes=i * 15)).timestamp()),
                900,
                175,
                "battery",
            )
            for d in (7, 14, 21)
            for i in range(10)
        ],
    )
    intervals = tuple(
        (
            NOW + timedelta(minutes=15 * i),
            NOW + timedelta(minutes=15 * (i + 1)),
            800 if i >= 6 else 200,
        )
        for i in range(10)
    )
    coordinator._pv_bridge_forecast.intervals.return_value = intervals
    return intervals


async def test_seasonal_plan_preserves_confirmed_limits_and_freshness(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-CONSUMPTION-HISTORY: only new plans may change their demand basis."""
    intervals = _seasonal_morning(coordinator)
    store = coordinator.consumption
    # Recording alone keeps the existing method.
    await _evaluate(coordinator, NOW, _data(NOW, soc=60))
    assert coordinator._bridge_session.profile is None
    store.planning = True
    await _evaluate(coordinator, NOW, _data(NOW))
    session = coordinator._bridge_session
    assert session.profile is not None and session.started
    assert session.plan.required_energy_wh == pytest.approx(1050)
    assert session.attributes["seasonal_forecast"] is True
    frozen = session.plan
    # A shift alone cannot change or prematurely interrupt a confirmed plan.
    coordinator._pv_bridge_forecast.intervals.return_value = tuple(
        (left, right, 800 if i >= 8 else 200)
        for i, (left, right, _) in enumerate(intervals)
    )
    store.planning = store.recording = False
    store.history = History(UTC, [])
    later = NOW + timedelta(minutes=1)
    await _evaluate(coordinator, later, _data(later, observation=False))
    assert session.plan is frozen and session.status == "charging"
    coordinator._pv_bridge_forecast.intervals.return_value = ()
    await _evaluate(coordinator, later, _data(later, observation=False))
    assert session.status == "paused" and session.plan is frozen
    coordinator._pv_bridge_forecast.intervals.return_value = intervals
    await _evaluate(coordinator, later, _data(later, observation=False))
    assert session.status == "charging" and session.plan is frozen


@pytest.mark.parametrize(
    "register", [REG_SUN_IC_CONTROL_MODE, REG_SUN_IC_POWER_SETPOINT_PCT]
)
async def test_stop_recording_during_first_charge_ack(
    coordinator: SaxPowerCoordinator, register: int
) -> None:
    """Withdraw an unconfirmed seasonal order and replan via the shared worker."""
    _seasonal_morning(coordinator)
    store = coordinator.consumption
    store.planning = True
    store._loaded = True

    async def write(address: int, value: int) -> None:
        if address == register and value != SUN_IC_CONTROL_MODE_SMARTMETER:
            assert coordinator._bridge_session.profile is not None
            await asyncio.wait_for(
                coordinator.async_change_consumption(
                    store.revision, "recording", False, False
                ),
                1,
            )

    coordinator.async_write_extended_register = AsyncMock(side_effect=write)
    coordinator.async_start_sun_charge.side_effect = (
        coordinator._async_write_sun_charge_setpoint
    )
    with (
        patch("custom_components.sax_power.infrastructure.consumption_store._save"),
        patch(_CLOCK, return_value=100),
        patch("custom_components.sax_power.coordinator.dt_util.now", return_value=NOW),
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow", return_value=NOW
        ),
    ):
        async with coordinator._charge_control_lock:
            with pytest.raises(HomeAssistantError):
                await _evaluate(coordinator, NOW, _data(NOW))
            assert not store.recording and not store.planning
            assert coordinator._bridge_session.plan is None
            calls = coordinator.async_write_extended_register.await_args_list
            assert calls[-1].args == (
                REG_SUN_IC_CONTROL_MODE,
                SUN_IC_CONTROL_MODE_SMARTMETER,
            )
            assert len(calls) == (2 if register == REG_SUN_IC_CONTROL_MODE else 3)
            coordinator.async_start_sun_charge.side_effect = None
            worker = coordinator._month_control_task
            assert worker is not None
        await worker
    assert coordinator._bridge_session.started
    assert coordinator._bridge_session.profile is None


async def test_collect_only_new_free_measurements_with_automation_off(
    coordinator: SaxPowerCoordinator,
) -> None:
    coordinator._timed_charge_enabled = False
    coordinator._high_sample_control_mode = SUN_IC_CONTROL_MODE_SMARTMETER
    coordinator._high_sample_time = 100
    coordinator._pv_bridge_forecast.intervals.return_value = ()
    coordinator._pv_bridge_forecast.pv_start.return_value = None
    store = coordinator.consumption
    store.history = History(UTC, [])
    store.recording = True
    for i in range(7):
        now = NOW + timedelta(seconds=i * 2)
        coordinator._high_sample_control_mode = (
            SUN_IC_CONTROL_MODE_SETPOINT if i == 3 else SUN_IC_CONTROL_MODE_SMARTMETER
        )
        with (
            patch(_CLOCK, return_value=100),
            patch(
                "custom_components.sax_power.coordinator.dt_util.now", return_value=now
            ),
        ):
            coordinator._record_consumption(
                _data(now) | {"switch_state": SWITCH_STATE_CONNECTED}, i != 6
            )
    assert store.history.rows[int(NOW.timestamp())].seconds == 6
    assert store.history.rows[int(NOW.timestamp())].wh == pytest.approx(1000 * 6 / 3600)
    coordinator.async_start_sun_charge.assert_not_awaited()
    coordinator.async_write_extended_register.assert_not_awaited()
