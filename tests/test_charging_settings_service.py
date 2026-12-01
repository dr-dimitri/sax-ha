"""REQ-VUE-ENTITY-BINDING: One Apply accepts the complete charging draft."""

from __future__ import annotations

import asyncio
from datetime import UTC, datetime, timedelta
from datetime import time as dt_time
from typing import Any
from unittest.mock import patch

import pytest
import voluptuous as vol
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import (
    HomeAssistantError,
    ServiceValidationError,
    Unauthorized,
    UnknownUser,
)
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util
from pymodbus.exceptions import ModbusException

from custom_components.sax_power import _async_register_services
from custom_components.sax_power.const import (
    CHARGING_SETTING_KEYS,
    CONF_BRIDGE_CHARGE_ENABLED,
    CONF_ECONOMICS_FEED_IN_PRICE,
    CONF_ECONOMICS_TARIFF_TYPE,
    CONF_PRICE_SENSOR,
    CONF_PV_FORECAST_SENSOR,
    DATA_COORDINATOR,
    DOMAIN,
    PRICE_STRATEGY_ABSOLUTE,
    REG_SUN_IC_CONTROL_MODE,
    REG_SUN_IC_POWER_SETPOINT_PCT,
    SUN_IC_CONTROL_MODE_SETPOINT,
    SUN_IC_CONTROL_MODE_SMARTMETER,
)
from custom_components.sax_power.coordinator import SaxPowerCoordinator
from tests.ha import MockConfigEntry, MockUser

from .test_dashboard_tariff_response import _control_clock
from .test_month_switch_response import coordinator as coordinator


@pytest.fixture
def charging_service(
    hass: HomeAssistant,
    device_registry: dr.DeviceRegistry,
    entity_registry: er.EntityRegistry,
    coordinator: SaxPowerCoordinator,
) -> tuple[str, dict[str, er.RegistryEntry]]:
    """Exercise HA's real service registry with its actual coordinator."""
    entry = MockConfigEntry(domain=DOMAIN, data={}, entry_id="month_response")
    entry.add_to_hass(hass)
    device = device_registry.async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, "battery")},
    )
    hass.data[DOMAIN] = {entry.entry_id: {DATA_COORDINATOR: coordinator}}
    entities = {
        key: entity_registry.async_get_or_create(
            "number",
            DOMAIN,
            f"{entry.entry_id}_{key}",
            config_entry=entry,
            device_id=device.id,
            suggested_object_id=f"renamed_battery_{key}",
        )
        for key in CHARGING_SETTING_KEYS
    }
    _async_register_services(hass)
    return device.id, entities


@pytest.mark.parametrize(
    "values",
    [
        {"timed_charge_min_soc": 80, "timed_charge_max_soc": 85, "max_soc": 90},
        {"timed_charge_min_soc": 10, "timed_charge_max_soc": 15, "max_soc": 20},
        {"timed_charge_min_soc": 0, "timed_charge_max_soc": 0, "max_soc": 0},
    ],
)
async def test_batch_soc_validates_final_pair_and_not_intermediate_values(
    coordinator: SaxPowerCoordinator, values: dict[str, int]
) -> None:
    """REQ-TIMED-SOC-CHARGE: Both limits may cross their previously saved partner."""
    coordinator._timed_charge_min_soc = 20
    coordinator._timed_charge_max_soc = 60
    async with coordinator._charge_control_lock:
        with (
            patch.object(coordinator, "async_update_listeners") as notify,
            patch.object(
                coordinator,
                "_async_schedule_control_save",
                wraps=coordinator._async_schedule_control_save,
            ) as save,
            patch.object(
                coordinator.price_planner,
                "evaluate",
                wraps=coordinator.price_planner.evaluate,
            ) as evaluate,
        ):
            await asyncio.wait_for(coordinator.async_set_charging_settings(values), 0.2)
            assert coordinator.timed_charge_min_soc == values["timed_charge_min_soc"]
            assert coordinator.timed_charge_max_soc == values["timed_charge_max_soc"]
            assert coordinator.max_soc == values["max_soc"]
            for key, value in values.items():
                assert coordinator._control_store._pending[key] == value
            notify.assert_called_once()
            save.assert_called_once()
            evaluate.assert_called_once()
            coordinator.client.write_register.assert_not_awaited()
    await coordinator._month_control_task


@pytest.mark.parametrize("maximum", [0, 10, 100])
async def test_global_only_batch_preserves_saved_start_and_target(
    coordinator: SaxPowerCoordinator, maximum: int
) -> None:
    """REQ-CONTROL-CONFIG-BOOTSTRAP: An independent cap never rewrites the pair."""
    coordinator._timed_charge_min_soc = 20
    async with coordinator._charge_control_lock:
        await coordinator.async_set_charging_settings({"max_soc": maximum})
        assert coordinator.control_config().timed_charge_min_soc == 20
        assert coordinator.control_config().timed_charge_max_soc == 90
        assert coordinator.timed_charge_max_soc == min(90, maximum)
    await coordinator._month_control_task


@pytest.mark.parametrize(
    "key,value",
    [
        ("max_soc", True),
        ("max_soc", "80"),
        ("max_soc", None),
        ("max_soc", float("nan")),
        ("max_soc", float("inf")),
        ("max_soc", -1),
        ("max_soc", 101),
        ("max_soc", 80.5),
        ("timed_charge_min_soc", 10.5),
        ("timed_charge_min_soc", -1),
        ("timed_charge_max_soc", 90.5),
        ("timed_charge_max_soc", 101),
        ("price_charge_hours", 0),
        ("price_charge_hours", 25),
        ("price_charge_hours", 2.5),
        ("price_charge_max_price", -100.1),
        ("price_charge_max_price", 200.1),
        ("price_charge_max_price", 12.35),
        ("price_charge_neutral_price", 12.35),
        ("price_charge_neutral_price", False),
        ("unexpected", 1),
    ],
)
async def test_invalid_batch_value_changes_nothing(
    coordinator: SaxPowerCoordinator, key: str, value: Any
) -> None:
    """All draft fields pass strict type, range and step checks before any mutation."""
    before = coordinator.control_config()
    async with coordinator._charge_control_lock:
        with pytest.raises(ServiceValidationError) as error:
            await asyncio.wait_for(
                coordinator.async_set_charging_settings(
                    {"price_charge_hours": 4, key: value}
                ),
                0.2,
            )
        assert error.value.translation_key == "invalid_charging_setting"
        assert error.value.translation_placeholders["field"] == key
        assert coordinator.control_config() == before
        assert coordinator._control_store._pending is None
        assert coordinator._month_control_task is None
        coordinator.client.write_register.assert_not_awaited()


@pytest.mark.parametrize(
    "values,code",
    [
        ({}, "charging_settings_required"),
        (
            {"timed_charge_min_soc": 80, "timed_charge_max_soc": 70, "max_soc": 90},
            "timed_charge_soc_order",
        ),
        (
            {"timed_charge_min_soc": 50, "max_soc": 40},
            "timed_charge_soc_order",
        ),
        (
            {"timed_charge_max_soc": 80, "max_soc": 70},
            "invalid_charging_setting",
        ),
    ],
)
async def test_invalid_batch_pair_changes_nothing(
    coordinator: SaxPowerCoordinator, values: dict[str, int], code: str
) -> None:
    """REQ-TIMED-SOC-CHARGE: The final global cap participates in pair validation."""
    before = coordinator.control_config()
    async with coordinator._charge_control_lock:
        with pytest.raises(ServiceValidationError) as error:
            await asyncio.wait_for(coordinator.async_set_charging_settings(values), 0.2)
        assert error.value.translation_key == code
        assert coordinator.control_config() == before
        assert coordinator._control_store._pending is None
        assert coordinator._month_control_task is None


@pytest.mark.parametrize(
    ("price", "euros"), [(-100, -1), (0, 0), (12.3, 0.123), (200, 2)]
)
async def test_price_batch_uses_number_entity_cent_units(
    coordinator: SaxPowerCoordinator, price: float, euros: float
) -> None:
    """REQ-DYNAMIC-PRICE-CHARGE: The dashboard and batch service both use ct/kWh."""
    async with coordinator._charge_control_lock:
        await coordinator.async_set_charging_settings(
            {
                "price_charge_max_price": price,
                "price_charge_neutral_price": price,
                "price_charge_hours": 4,
            }
        )
        assert coordinator.price_charge_max_price == euros
        assert coordinator.price_charge_neutral_price == euros
        assert coordinator.price_charge_hours == 4
    await coordinator._month_control_task


async def test_batch_service_checks_only_and_all_submitted_entity_rights(
    hass: HomeAssistant,
    charging_service: tuple[str, dict[str, er.RegistryEntry]],
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-VUE-ENTITY-BINDING: Partial rights cannot authorize a complete batch."""
    device_id, entities = charging_service
    user = MockUser().add_to_hass(hass)
    allowed = ["max_soc", "timed_charge_min_soc", "timed_charge_max_soc"]
    values = {"max_soc": 90, "timed_charge_min_soc": 30, "timed_charge_max_soc": 80}
    before = coordinator.control_config()
    for missing in allowed:
        user.mock_policy(
            {
                "entities": {
                    "entity_ids": {
                        entities[key].entity_id: {"read": True, "control": True}
                        for key in allowed
                        if key != missing
                    }
                }
            }
        )
        with pytest.raises(Unauthorized):
            await hass.services.async_call(
                DOMAIN,
                "set_charging_settings",
                {"device_id": device_id, **values},
                blocking=True,
                context=Context(user_id=user.id),
            )
        assert coordinator.control_config() == before
    user.mock_policy(
        {
            "entities": {
                "entity_ids": {
                    entities[key].entity_id: {"read": True, "control": True}
                    for key in allowed
                }
            }
        }
    )
    async with coordinator._charge_control_lock:
        await asyncio.wait_for(
            hass.services.async_call(
                DOMAIN,
                "set_charging_settings",
                {"device_id": device_id, **values},
                blocking=True,
                context=Context(user_id=user.id),
            ),
            0.2,
        )
        assert coordinator.max_soc == 90
        assert coordinator.timed_charge_min_soc == 30
        assert coordinator.timed_charge_max_soc == 80
        coordinator.client.write_register.assert_not_awaited()
    await coordinator._month_control_task


@pytest.mark.parametrize("problem", ["inactive", "unknown", "disabled", "device"])
async def test_batch_service_rejects_invalid_registry_association_or_user(
    hass: HomeAssistant,
    entity_registry: er.EntityRegistry,
    charging_service: tuple[str, dict[str, er.RegistryEntry]],
    coordinator: SaxPowerCoordinator,
    problem: str,
) -> None:
    """Device association and an active user are required even with global rights."""
    device_id, entities = charging_service
    user = MockUser(is_active=problem != "inactive")
    user.mock_policy({"entities": True})
    if problem != "unknown":
        user.add_to_hass(hass)
    target = entities["max_soc"].entity_id
    if problem == "disabled":
        entity_registry.async_update_entity(
            target, disabled_by=er.RegistryEntryDisabler.USER
        )
    elif problem == "device":
        entity_registry.async_update_entity(target, device_id=None)
    before = coordinator.control_config()
    with pytest.raises(UnknownUser if problem == "unknown" else Unauthorized):
        await hass.services.async_call(
            DOMAIN,
            "set_charging_settings",
            {"device_id": device_id, "max_soc": 80},
            blocking=True,
            context=Context(user_id=user.id),
        )
    assert coordinator.control_config() == before


async def test_unknown_batch_service_field_fails_schema_before_mutation(
    hass: HomeAssistant,
    charging_service: tuple[str, dict[str, er.RegistryEntry]],
    coordinator: SaxPowerCoordinator,
) -> None:
    """The service exposes only the supported numeric charging fields."""
    device_id, _ = charging_service
    before = coordinator.control_config()
    with pytest.raises(vol.Invalid):
        await hass.services.async_call(
            DOMAIN,
            "set_charging_settings",
            {"device_id": device_id, "max_soc": 80, "timed_charge_enabled": True},
            blocking=True,
        )
    assert coordinator.control_config() == before


@pytest.mark.parametrize("method", ["legacy", "tariff", "fixed_time"])
@pytest.mark.parametrize("max_soc", [40, 70])
@pytest.mark.parametrize(
    "held_register", [REG_SUN_IC_CONTROL_MODE, REG_SUN_IC_POWER_SETPOINT_PCT]
)
async def test_later_batch_during_device_ack_is_applied_by_same_worker(
    hass: HomeAssistant,
    charging_service: tuple[str, dict[str, er.RegistryEntry]],
    coordinator: SaxPowerCoordinator,
    method: str,
    max_soc: int,
    held_register: int,
) -> None:
    """REQ-VUE-ENTITY-BINDING: Device acknowledgement cannot delay the next draft."""
    device_id, _ = charging_service
    coordinator._timed_charge_enabled = True
    coordinator._timed_charge_start = dt_time(0)
    coordinator._timed_charge_end = dt_time(6)
    coordinator._timed_charge_min_soc = 80
    coordinator._timed_charge_armed = True
    if method != "legacy":
        coordinator.options = {
            "economics_tariff_type": "time_of_use",
            "economics_tou_base_price_eur_kwh": 0.3,
            "economics_feed_in_price_eur_kwh": 0.08,
            "fixed_time_charge_enabled": method == "fixed_time",
            "fixed_time_charge_start": "00:00:00",
        }
    started = asyncio.Event()
    finish = asyncio.Event()
    success = coordinator.client.write_register.return_value

    async def write(*, address: int, value: int, device_id: int) -> Any:
        if address == held_register and not started.is_set():
            started.set()
            await finish.wait()
        return success

    coordinator.client.write_register.side_effect = write
    with patch(
        "custom_components.sax_power.coordinator.dt_util.now",
        return_value=datetime(2024, 1, 1, 2, tzinfo=UTC),
    ):
        await hass.services.async_call(
            DOMAIN,
            "set_charging_settings",
            {"device_id": device_id, "max_soc": 95},
            blocking=True,
        )
        worker = coordinator._month_control_task
        try:
            await asyncio.wait_for(started.wait(), 1)
            await asyncio.wait_for(
                hass.services.async_call(
                    DOMAIN,
                    "set_charging_settings",
                    {
                        "device_id": device_id,
                        "max_soc": max_soc,
                        "timed_charge_min_soc": 20,
                        "timed_charge_max_soc": 30,
                    },
                    blocking=True,
                ),
                0.2,
            )
            assert coordinator._month_control_task is worker
            assert coordinator.max_soc == max_soc
            assert coordinator.timed_charge_max_soc == 30
            assert coordinator._timed_charge_active is False
        finally:
            finish.set()
        await worker
    assert coordinator._timed_charge_active is False
    assert coordinator.control_config().timed_charge_max_soc == 30
    writes = [
        (call.kwargs["address"], call.kwargs["value"])
        for call in coordinator.client.write_register.await_args_list
    ]
    rollback = 1 if held_register == REG_SUN_IC_CONTROL_MODE else 2
    assert writes[0] == (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT)
    assert writes[rollback] == (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER)
    assert all(
        value == 0
        for register, value in writes[rollback:]
        if register == REG_SUN_IC_POWER_SETPOINT_PCT
    )


@pytest.mark.parametrize("method", ["manual", "dynamic"])
@pytest.mark.parametrize("phase", ["mode_ack", "reconnect", "setpoint_ack"])
async def test_global_cap_revokes_pending_charge(
    hass: HomeAssistant,
    charging_service: tuple[str, dict[str, er.RegistryEntry]],
    coordinator: SaxPowerCoordinator,
    method: str,
    phase: str,
) -> None:
    """REQ-TIMED-SOC-CHARGE: a confirmed global cap also binds an in-flight write."""
    device_id, _ = charging_service
    started, finish = asyncio.Event(), asyncio.Event()
    success = coordinator.client.write_register.return_value
    coordinator._timed_charge_max_soc = 30  # These methods use the global limit.

    async def reconnect() -> bool:
        started.set()
        await finish.wait()
        coordinator.client.connected = True
        return True

    async def write(*, address: int, value: int, device_id: int) -> Any:
        mode = (
            address == REG_SUN_IC_CONTROL_MODE and value == SUN_IC_CONTROL_MODE_SETPOINT
        )
        setpoint = address == REG_SUN_IC_POWER_SETPOINT_PCT and value != 0
        if not started.is_set():
            if phase == "reconnect" and mode:
                coordinator.client.connected = False
            elif (phase == "mode_ack" and mode) or (
                phase == "setpoint_ack" and setpoint
            ):
                started.set()
                await finish.wait()
        return success

    with _control_clock():
        if method == "manual":
            start = hass.services.async_call(
                DOMAIN,
                "start_grid_charge",
                {"device_id": device_id, "power": -1500},
                blocking=True,
            )
        else:
            now = dt_util.now()
            coordinator.options = {
                CONF_ECONOMICS_TARIFF_TYPE: "dynamic",
                CONF_ECONOMICS_FEED_IN_PRICE: 0.08,
                CONF_PRICE_SENSOR: "sensor.price",
            }
            hass.states.async_set(
                "sensor.price",
                "0.10",
                {
                    "unit_of_measurement": "EUR/kWh",
                    "prices": [
                        {"start": now, "end": now + timedelta(hours=1), "price": 0.10}
                    ],
                },
            )
            await coordinator.async_set_price_charge_strategy(PRICE_STRATEGY_ABSOLUTE)
            await coordinator.async_set_price_charge_max_price(0.20)
            start = coordinator.async_set_price_charge_enabled(True)
        coordinator.client.write_register.reset_mock()
        coordinator.client.write_register.side_effect = write
        coordinator.client.connect.side_effect = reconnect
        task = asyncio.create_task(start)
        try:
            await asyncio.wait_for(started.wait(), 1)
            await asyncio.wait_for(
                hass.services.async_call(
                    DOMAIN,
                    "set_charging_settings",
                    {"device_id": device_id, "max_soc": 40},
                    blocking=True,
                ),
                0.2,
            )
            assert coordinator.effective_max_soc == 40
            worker = coordinator._month_control_task
            assert worker is not None
            assert not task.done()
        finally:
            finish.set()
        with pytest.raises(HomeAssistantError, match="globale SOC-Grenze"):
            await task
        await worker

    writes = [
        (call.kwargs["address"], call.kwargs["value"])
        for call in coordinator.client.write_register.await_args_list
    ]
    rollback = 2 if phase == "setpoint_ack" else 1
    assert writes[rollback] == (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER)
    assert [
        value
        for register, value in writes[rollback:]
        if register == REG_SUN_IC_POWER_SETPOINT_PCT
    ] == [0]
    assert not coordinator.price_charge_active


async def test_bridge_target_ignores_saved_start_threshold(
    hass: HomeAssistant,
    charging_service: tuple[str, dict[str, er.RegistryEntry]],
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-BRIDGE-CHARGE: changing the target preserves the dormant fixed threshold."""
    device_id, _ = charging_service
    coordinator._timed_charge_min_soc = 70
    coordinator.options = {
        CONF_ECONOMICS_TARIFF_TYPE: "time_of_use",
        CONF_BRIDGE_CHARGE_ENABLED: True,
        CONF_PV_FORECAST_SENSOR: "sensor.forecast",
    }
    async with coordinator._charge_control_lock:
        await asyncio.wait_for(
            hass.services.async_call(
                DOMAIN,
                "set_charging_settings",
                {"device_id": device_id, "timed_charge_max_soc": 60},
                blocking=True,
            ),
            0.2,
        )
        assert coordinator.timed_charge_max_soc == 60
        assert coordinator.timed_charge_min_soc == 70
    await coordinator._month_control_task


async def test_failed_device_write_preserves_accepted_batch(
    coordinator: SaxPowerCoordinator,
) -> None:
    """Accepted settings survive a device failure; activity requires a device ACK."""
    coordinator._timed_charge_enabled = True
    coordinator._timed_charge_start = dt_time(0)
    coordinator._timed_charge_end = dt_time(6)
    coordinator._timed_charge_armed = True
    coordinator.client.write_register.side_effect = ModbusException("offline")
    with patch(
        "custom_components.sax_power.coordinator.dt_util.now",
        return_value=datetime(2024, 1, 1, 2, tzinfo=UTC),
    ):
        await coordinator.async_set_charging_settings(
            {"max_soc": 95, "timed_charge_min_soc": 70, "timed_charge_max_soc": 85}
        )
        await coordinator._month_control_task
    assert coordinator.max_soc == 95
    assert coordinator.timed_charge_min_soc == 70
    assert coordinator.timed_charge_max_soc == 85
    assert coordinator._timed_charge_active is False
    assert coordinator._control_store._pending["timed_charge_max_soc"] == 85


async def test_shutdown_rejects_batch_before_mutation(
    coordinator: SaxPowerCoordinator,
) -> None:
    """REQ-VUE-ENTITY-BINDING: A late draft never revives an unloaded device."""
    before = coordinator.control_config()
    await coordinator.async_shutdown(reset_device=False)
    with pytest.raises(HomeAssistantError, match="entladen"):
        await coordinator.async_set_charging_settings({"max_soc": 80})
    assert coordinator.control_config() == before
