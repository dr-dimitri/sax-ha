"""REQ-VUE-ELECTRICITY-TARIFF: validate and accept whole charging rules."""

from __future__ import annotations

import asyncio
from typing import Any
from unittest.mock import patch

import pytest
from homeassistant.core import HomeAssistant

from custom_components.sax_power.coordinator import SaxPowerCoordinator
from tests.ha import WebSocketGenerator

from .test_dashboard_tariff_response import _get, _prepare
from .test_fixed_time_dashboard import _configure
from .test_month_switch_response import coordinator as coordinator


@pytest.mark.parametrize("kind", ["time_of_use", "dynamic"])
async def test_rule_accepted_before_device_lock_and_restored(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    coordinator: SaxPowerCoordinator,
    kind: str,
) -> None:
    """A later month patch preserves other switches and replaces the first decision."""
    entry = _prepare(hass, coordinator, kind)
    client = await hass_ws_client(hass)
    tariff = await _get(client, entry)
    coordinator._timed_charge_months = {1, 2, 4}
    pause = coordinator.grid_serving_months
    method = (
        {"charging_method": "all_low_tariffs"}
        if kind == "time_of_use"
        else {"fixed_time_charging": {"enabled": True, "start": "00:00"}}
    )
    decisions = []

    async def enforce_last(*args: Any, **kwargs: Any) -> None:
        decisions.append(coordinator.control_config())

    with (
        patch.object(
            coordinator, "_async_enforce_grid_charge_locked", side_effect=enforce_last
        ),
        patch.object(coordinator, "async_update_listeners") as notify,
    ):
        async with coordinator._charge_control_lock:
            result = await asyncio.wait_for(
                _configure(
                    client,
                    entry,
                    tariff,
                    **method,
                    charging_months={"1": False, "3": True},
                    automation_enabled=True,
                    charging_settings={"timed_charge_max_soc": 70, "max_soc": 95},
                ),
                0.3,
            )
            assert result["success"], result
            assert coordinator.timed_charge_months == {2, 3, 4}
            assert coordinator.timed_charge_max_soc == 70
            assert result["result"]["automation_enabled"] is True
            assert notify.called
            task = coordinator._month_control_task
            assert task is not None
            result = await _configure(
                client,
                entry,
                result["result"],
                charging_months={"4": False},
                charging_settings={"timed_charge_max_soc": 75},
            )
            assert result["success"], result
            assert task is coordinator._month_control_task
            assert coordinator.grid_serving_months == pause
            assert coordinator.timed_charge_months == {2, 3}
            assert coordinator._control_store._pending["timed_charge_months"] == [2, 3]
            assert not decisions
            coordinator.client.write_register.assert_not_awaited()
        await task
    assert decisions == [coordinator.control_config()]
    await coordinator.async_shutdown(reset_device=False)
    restored = SaxPowerCoordinator(
        hass,
        coordinator.client,
        slave_id=64,
        slave_id_extended=100,
        scan_interval=10,
        entry_id=entry.entry_id,
    )
    restored.options = dict(entry.options)
    try:
        await restored.async_load_control_state()
        assert restored.timed_charge_months == {2, 3}
        assert restored.timed_charge_max_soc == 75
        assert restored.max_soc == 95
        assert restored.timed_charge_enabled is (kind == "time_of_use")
        assert restored.price_charge_enabled is (kind == "dynamic")
    finally:
        await restored.async_shutdown(reset_device=False)


@pytest.mark.parametrize(
    ("method", "values"),
    [
        ("absolute", {"price_charge_max_price": -4.5}),
        ("smart", {"price_charge_hours": 5}),
        ("relative", {"price_charge_hours": 3}),
    ],
)
async def test_dynamic_strategy_and_new_fields_are_one_decision(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    coordinator: SaxPowerCoordinator,
    method: str,
    values: dict[str, float],
) -> None:
    entry = _prepare(hass, coordinator, "dynamic")
    client = await hass_ws_client(hass)
    original = await _get(client, entry)
    async with coordinator._charge_control_lock:
        result = await asyncio.wait_for(
            _configure(
                client,
                entry,
                original,
                charging_method=method,
                charging_settings={
                    **values,
                    "max_soc": 85,
                    "price_charge_neutral_price": 13.5,
                },
                automation_enabled=True,
            ),
            0.3,
        )
        assert result["success"], result
        assert coordinator.price_charge_enabled
        assert coordinator.price_charge_strategy == method
        assert coordinator.price_charge_neutral_price == pytest.approx(0.135)
        assert coordinator.max_soc == 85
        if method == "absolute":
            assert coordinator.price_charge_max_price == pytest.approx(-0.045)
        else:
            assert coordinator.price_charge_hours == values["price_charge_hours"]
        coordinator.client.write_register.assert_not_awaited()
    if coordinator._month_control_task:
        await coordinator._month_control_task


@pytest.mark.parametrize(
    ("kind", "method", "changes"),
    [
        ("time_of_use", "fixed", {"charging_months": value})
        for value in (
            None,
            [],
            {},
            {"0": True},
            {"1": True, "13": False},
            {"02": True},
            {"2": 1},
            {"3": "on"},
        )
    ]
    + [
        (
            "time_of_use",
            "fixed",
            {
                "charging_settings": {
                    "timed_charge_min_soc": 90,
                    "timed_charge_max_soc": 70,
                },
                "charging_months": {"2": False},
            },
        ),
        (
            "time_of_use",
            "fixed",
            {"charging_settings": {"bridge_charge_soc_buffer": 5}},
        ),
        (
            "time_of_use",
            "all_low_tariffs",
            {"charging_settings": {"timed_charge_min_soc": 10}},
        ),
        ("dynamic", "smart", {"charging_months": {"2": False}}),
        ("dynamic", "off", {"charging_settings": {"max_soc": 85}}),
        ("dynamic", "smart", {"charging_settings": {"price_charge_max_price": 11}}),
        ("dynamic", "relative", {"charging_settings": {"price_charge_hours": 0}}),
        ("dynamic", "absolute", {"charging_settings": {"price_charge_hours": 2}}),
        ("dynamic", "absolute", {"charging_settings": {"timed_charge_max_soc": 75}}),
    ],
)
async def test_invalid_rule_has_no_side_effects(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    coordinator: SaxPowerCoordinator,
    kind: str,
    method: str,
    changes: dict[str, Any],
) -> None:
    entry = _prepare(hass, coordinator, kind)
    client = await hass_ws_client(hass)
    original = await _get(client, entry)
    before = coordinator.control_config()
    response = await _configure(
        client,
        entry,
        original,
        charging_method=method,
        automation_enabled=True,
        **changes,
    )
    assert response["error"]["code"] == "invalid_tariff"
    assert coordinator.control_config() == before
    assert await _get(client, entry) == original
    assert coordinator._month_control_task is None
    assert coordinator._control_store._pending is None
    coordinator.client.write_register.assert_not_awaited()


async def test_shutdown_rejects_complete_rule(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    coordinator: SaxPowerCoordinator,
) -> None:
    entry = _prepare(hass, coordinator, "time_of_use")
    client = await hass_ws_client(hass)
    original = await _get(client, entry)
    before = coordinator.control_config()
    await coordinator.async_shutdown(reset_device=False)
    response = await _configure(
        client,
        entry,
        original,
        charging_method="fixed",
        charging_settings={"max_soc": 85},
        charging_months={"1": False},
        automation_enabled=True,
    )
    assert not response["success"]
    assert coordinator.control_config() == before
    assert await _get(client, entry) == original
    assert coordinator._month_control_task is None
    coordinator.client.write_register.assert_not_awaited()


@pytest.mark.parametrize("kind", ["time_of_use", "dynamic"])
async def test_solar_source_and_rule_change_validate_before_any_mutation(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    coordinator: SaxPowerCoordinator,
    kind: str,
) -> None:
    """A missing source or stale profile rejects even valid months and targets."""
    entry = _prepare(hass, coordinator, kind)
    client = await hass_ws_client(hass)
    original = await _get(client, entry)
    before = coordinator.control_config()
    profile = {**original["profiles"][kind], "pv_sensor": "sensor.pv_forecast"}
    if kind == "dynamic":
        profile["pv_factor"] = 80
    changes = (
        dict(
            charging_method="bridge",
            charging_months={"1": False},
            charging_settings={
                "bridge_charge_soc_buffer": 12,
                "timed_charge_max_soc": 70,
            },
        )
        if kind == "time_of_use"
        else dict(charging_method="smart", charging_settings={"price_charge_hours": 5})
    )
    failed = await _configure(
        client, entry, original, profile=profile, automation_enabled=True, **changes
    )
    assert failed["error"]["code"] == "pv_sensor_missing"
    assert coordinator.control_config() == before
    assert await _get(client, entry) == original
    hass.states.async_set("sensor.pv_forecast", "14", {"unit_of_measurement": "kWh"})
    async with coordinator._charge_control_lock:
        saved = await asyncio.wait_for(
            _configure(
                client,
                entry,
                original,
                profile=profile,
                automation_enabled=True,
                **changes,
            ),
            0.3,
        )
        assert saved["success"], saved
        assert saved["result"]["profiles"][kind]["pv_sensor"] == "sensor.pv_forecast"
        assert saved["result"]["automation_enabled"] is True
        if kind == "time_of_use":
            assert coordinator.bridge_charge_enabled
            assert coordinator.bridge_charge_soc_buffer == 12
            assert coordinator.timed_charge_max_soc == 70
            assert 1 not in coordinator.timed_charge_months
        else:
            assert saved["result"]["profiles"][kind]["pv_factor"] == 80
            assert coordinator.price_charge_strategy == "smart"
            assert coordinator.price_charge_hours == 5
        after = coordinator.control_config()
        conflict = await _configure(client, entry, original, automation_enabled=False)
        assert conflict["error"]["code"] == "conflict"
        assert coordinator.control_config() == after
        coordinator.client.write_register.assert_not_awaited()
    if coordinator._month_control_task:
        await coordinator._month_control_task
