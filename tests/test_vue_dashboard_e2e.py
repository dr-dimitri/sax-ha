"""Gemeinsame HA-Sitzungen mit echtem Modbus-Simulator (REQ-VUE-PARITY)."""

from __future__ import annotations

import asyncio
from datetime import datetime, time, timedelta
from pathlib import Path
from typing import Any
from unittest.mock import MagicMock, patch

import pytest
from homeassistant.components import frontend
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from pymodbus.client import AsyncModbusTcpClient

from custom_components.sax_power.const import (
    CHARGING_SETTING_KEYS,
    CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH,
    CONF_BRIDGE_CHARGE_SOC_BUFFER,
    CONF_VUE_DASHBOARD_ENABLED,
    CONF_VUE_DASHBOARD_VERSION,
    DATA_COORDINATOR,
    DOMAIN,
)
from custom_components.sax_power.dashboard_pv import GET, SAVE
from custom_components.sax_power.domain.pv_forecast import HOUR, Forecast
from custom_components.sax_power.vue_dashboard import VUE_DASHBOARD_URL_PATH
from tests.ha import (
    MockConfigEntry,
    MockHAClientWebSocket,
    MockUser,
    WebSocketGenerator,
)

from .test_integration_live import (
    _build_basic_registers,
    _build_extended_registers,
    _modbus_server,
)


async def _result(client: MockHAClientWebSocket, request_id: int) -> dict[str, Any]:
    async with asyncio.timeout(5):
        while True:
            message = await client.receive_json()
            if message.get("id") == request_id and message["type"] == "result":
                assert message["success"], message
                return message["result"]


async def _state_event(
    client: MockHAClientWebSocket, entity_id: str, state: str
) -> None:
    async with asyncio.timeout(5):
        while True:
            message = await client.receive_json()
            if message["type"] != "event":
                continue
            event = message["event"]
            if event.get("event_type") != "state_changed":
                continue
            data = event["data"]
            if data["entity_id"] == entity_id and data["new_state"]["state"] == state:
                return


async def test_charging_settings_batch_ws_confirms_latest_valid_draft_atomically(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
    hass_read_only_user: MockUser,
    unused_tcp_port: int,
) -> None:
    """REQ-VUE-ENTITY-BINDING: One real WS batch confirms before blocked device work."""
    server = _modbus_server(
        unused_tcp_port, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)
    entry = MockConfigEntry(
        domain=DOMAIN,
        # A regular 2-second SunSpec poll also runs the control policy.
        # Count only evaluations triggered by this batch, even on a busy host.
        pref_disable_polling=True,
        data={
            "host": "127.0.0.1",
            "port": unused_tcp_port,
            "slave_id_basic": 64,
            "slave_id_extended": 100,
            "scan_interval": 3600,
        },
    )
    entry.add_to_hass(hass)
    try:
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
        registry = er.async_get(hass)
        entity_ids = {}
        device_id = None
        for key in CHARGING_SETTING_KEYS:
            entity_id = registry.async_get_entity_id(
                "number", DOMAIN, f"{entry.entry_id}_{key}"
            )
            assert entity_id
            device_id = registry.async_get(entity_id).device_id
            renamed = f"number.my_battery_{key}"
            registry.async_update_entity(entity_id, new_entity_id=renamed)
            entity_ids[key] = renamed
        await hass.async_block_till_done()
        assert device_id
        minimum_entity_id = entity_ids[CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH]
        assert float(hass.states.get(minimum_entity_id).state) == 1
        hass_read_only_user.mock_policy(
            {
                "entities": {
                    "entity_ids": {
                        entity_id: {"read": True, "control": True}
                        for entity_id in entity_ids.values()
                    }
                }
            }
        )
        sender = await hass_ws_client(hass, access_token=hass_read_only_access_token)
        applied = []

        async def record_apply(data: dict[str, Any]) -> None:
            applied.append(
                (
                    coordinator.control_config(),
                    coordinator.bridge_charge_min_energy_kwh,
                    coordinator.bridge_charge_soc_buffer,
                )
            )

        with (
            patch.object(
                coordinator, "_async_enforce_grid_charge_locked", record_apply
            ),
            patch.object(
                coordinator.client,
                "write_register",
                wraps=coordinator.client.write_register,
            ) as write,
        ):
            async with coordinator._charge_control_lock:
                worker = None
                for request_id, values in enumerate(
                    [
                        {
                            "timed_charge_min_soc": 10,
                            "timed_charge_max_soc": 15,
                            "max_soc": 20,
                            CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH: 0,
                            CONF_BRIDGE_CHARGE_SOC_BUFFER: 10,
                        },
                        {
                            "timed_charge_min_soc": 80,
                            "timed_charge_max_soc": 85,
                            "max_soc": 90,
                            "price_charge_max_price": 12.3,
                            "price_charge_neutral_price": 20.6,
                            "price_charge_hours": 4,
                            CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH: 1.6,
                            CONF_BRIDGE_CHARGE_SOC_BUFFER: 20,
                        },
                    ],
                    1,
                ):
                    await sender.send_json(
                        {
                            "id": request_id,
                            "type": "call_service",
                            "domain": DOMAIN,
                            "service": "set_charging_settings",
                            "service_data": {"device_id": device_id, **values},
                        }
                    )
                    await asyncio.wait_for(_result(sender, request_id), 0.5)
                    for key, value in values.items():
                        assert float(hass.states.get(entity_ids[key]).state) == value
                    assert (
                        entry.options[CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH]
                        == values[CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH]
                    )
                    worker = worker or coordinator._month_control_task
                    assert (
                        entry.options[CONF_BRIDGE_CHARGE_SOC_BUFFER]
                        == values[CONF_BRIDGE_CHARGE_SOC_BUFFER]
                    )
                    assert coordinator._month_control_task is worker
                    assert not applied
                    write.assert_not_called()
                before = coordinator.control_config()
                for request_id, values, code in (
                    (
                        3,
                        {"timed_charge_min_soc": 95, "price_charge_hours": 5},
                        "timed_charge_soc_order",
                    ),
                    (
                        4,
                        {"max_soc": 95, "price_charge_max_price": 12.35},
                        "invalid_charging_setting",
                    ),
                    (5, {}, "charging_settings_required"),
                    (
                        6,
                        {"max_soc": 95, CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH: 1.65},
                        "invalid_charging_setting",
                    ),
                    (
                        7,
                        {
                            CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH: 0,
                            CONF_BRIDGE_CHARGE_SOC_BUFFER: 10.5,
                        },
                        "invalid_charging_setting",
                    ),
                ):
                    await sender.send_json(
                        {
                            "id": request_id,
                            "type": "call_service",
                            "domain": DOMAIN,
                            "service": "set_charging_settings",
                            "service_data": {"device_id": device_id, **values},
                        }
                    )
                    response = await asyncio.wait_for(sender.receive_json(), 0.5)
                    assert response["id"] == request_id
                    assert not response["success"]
                    assert response["error"]["translation_key"] == code
                    assert coordinator.control_config() == before
                    assert entry.options[CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH] == 1.6
                    assert entry.options[CONF_BRIDGE_CHARGE_SOC_BUFFER] == 20
                    assert coordinator._month_control_task is worker
                    write.assert_not_called()
                hass_read_only_user.mock_policy(
                    {
                        "entities": {
                            "entity_ids": {
                                entity_ids["max_soc"]: {"read": True, "control": True}
                            }
                        }
                    }
                )
                await sender.send_json(
                    {
                        "id": 8,
                        "type": "call_service",
                        "domain": DOMAIN,
                        "service": "set_charging_settings",
                        "service_data": {
                            "device_id": device_id,
                            "max_soc": 95,
                            CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH: 2.0,
                        },
                    }
                )
                response = await asyncio.wait_for(sender.receive_json(), 0.5)
                assert response["id"] == 8
                assert not response["success"]
                assert response["error"]["code"] == "home_assistant_error"
                assert response["error"]["message"] == "Unauthorized"
                assert coordinator.control_config() == before
                assert entry.options[CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH] == 1.6
                write.assert_not_called()
            await worker
            assert applied == [(before, 1.6, 20)]
        await sender.close()
    finally:
        await hass.config_entries.async_unload(entry.entry_id)
        await server.shutdown()


async def test_consumption_from_existing_polls_survives_reload(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    unused_tcp_port: int,
    tmp_path: Path,
) -> None:
    """REQ-CONSUMPTION-HISTORY: exercise actual entities, WS and Modbus reads."""
    server = _modbus_server(
        unused_tcp_port, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            "host": "127.0.0.1",
            "port": unused_tcp_port,
            "slave_id_basic": 64,
            "slave_id_extended": 100,
            "scan_interval": 3600,
        },
    )
    entry.add_to_hass(hass)
    file = tmp_path / "device.sqlite"
    client: MockHAClientWebSocket | None = None
    now = datetime(2026, 11, 15, 6, 30, tzinfo=dt_util.DEFAULT_TIME_ZONE)

    async def request(request_id: int, **params: Any) -> dict[str, Any]:
        assert client is not None
        action = "change" if params else "get"
        await client.send_json(
            {
                "id": request_id,
                "type": f"sax_power/dashboard/consumption/{action}",
                "entry_id": entry.entry_id,
                **params,
            }
        )
        return await _result(client, request_id)

    try:
        with (
            patch(
                "custom_components.sax_power.infrastructure.consumption_store.archive_path",
                return_value=file,
            ),
            patch("custom_components.sax_power.archive_path", return_value=file),
            patch.object(dt_util, "now", return_value=now) as clock,
        ):
            assert await hass.config_entries.async_setup(entry.entry_id)
            await hass.async_block_till_done()
            # REQ-CONSUMPTION-HISTORY: Der Testclient kann den HTTP-Router
            # sperren. Zuerst muss HA die Dashboard-Routen registrieren.
            client = await hass_ws_client(hass)
            coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
            assert not coordinator._timed_charge_enabled
            with (
                patch.object(coordinator.client, "write_register") as write,
                patch.object(
                    coordinator.client,
                    "read_holding_registers",
                    wraps=coordinator.client.read_holding_registers,
                ) as read,
            ):
                initial = await request(1)
                assert initial["can_edit"] and not initial["recording"]
                await request(
                    2, action="recording", enabled=True, revision=initial["revision"]
                )
                read.assert_not_called()
                for elapsed in (0, 2, 4):
                    clock.return_value = now + timedelta(seconds=elapsed)
                    coordinator._high_last_read = None
                    await coordinator.async_refresh()
                count = read.call_count
                report = await request(3)
                assert report["rows"][0][:4] == [
                    int(now.timestamp()),
                    4,
                    pytest.approx(1200 * 4 / 3600),
                    "battery",
                ]
                await request(
                    4, action="recording", enabled=False, revision=report["revision"]
                )
                assert read.call_count == count
                write.assert_not_called()
            assert await hass.config_entries.async_reload(entry.entry_id)
            await hass.async_block_till_done()
            restored = await request(5)
            assert not restored["recording"] and restored["rows"] == report["rows"]
            await hass.config_entries.async_remove(entry.entry_id)
            await hass.async_block_till_done()
            assert not file.exists()
    finally:
        if client is not None:
            await client.close()
        if hass.config_entries.async_get_entry(entry.entry_id):
            await hass.config_entries.async_unload(entry.entry_id)
        await server.shutdown()


async def test_dashboard_clients_share_services_states_and_one_modbus_client(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    unused_tcp_port: int,
) -> None:
    """Beide HA-Clients sehen dieselben Änderungen; Öffnen erzeugt keine Geräte-I/O."""
    server = _modbus_server(
        unused_tcp_port, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)
    clients: list[AsyncModbusTcpClient] = []

    def create_client(*args: Any, **kwargs: Any) -> AsyncModbusTcpClient:
        client = AsyncModbusTcpClient(*args, **kwargs)
        client.read_holding_registers = MagicMock(wraps=client.read_holding_registers)
        client.write_register = MagicMock(wraps=client.write_register)
        clients.append(client)
        return client

    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            "host": "127.0.0.1",
            "port": unused_tcp_port,
            "slave_id_basic": 64,
            "slave_id_extended": 100,
            "scan_interval": 3600,
            CONF_VUE_DASHBOARD_ENABLED: True,
            CONF_VUE_DASHBOARD_VERSION: "",
        },
    )
    entry.add_to_hass(hass)
    try:
        assert await async_setup_component(hass, "frontend", {})
        with patch("custom_components.sax_power.AsyncModbusTcpClient", create_client):
            assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        assert len(clients) == 1
        modbus = clients[0]
        registry = er.async_get(hass)
        switch_id = registry.async_get_entity_id(
            "switch", DOMAIN, f"{entry.entry_id}_storage_switch"
        )
        limit_id = registry.async_get_entity_id(
            "number", DOMAIN, f"{entry.entry_id}_max_soc"
        )
        assert switch_id and limit_id
        panel = hass.data[frontend.DATA_PANELS][VUE_DASHBOARD_URL_PATH]
        reads = modbus.read_holding_registers.call_count
        writes = modbus.write_register.call_count

        first = await hass_ws_client(hass)
        second = await hass_ws_client(hass)
        for client in (first, second):
            await client.send_json(
                {
                    "id": 1,
                    "type": "sax_power/dashboard/subscribe",
                    "entry_id": entry.entry_id,
                    "language": "de",
                }
            )
            await _result(client, 1)
            entities = (await client.receive_json())["event"]["entities"]
            assert (
                next(item for item in entities if item["key"] == "max_soc")["entity_id"]
                == limit_id
            )
        for client in (first, second):
            await client.send_json(
                {"id": 2, "type": "subscribe_events", "event_type": "state_changed"}
            )
            await _result(client, 2)
        await hass.async_block_till_done()
        assert modbus.read_holding_registers.call_count == reads
        assert modbus.write_register.call_count == writes

        for sender, observer, action, state in (
            (first, second, "turn_off", "off"),
            (second, first, "turn_on", "on"),
        ):
            before = modbus.write_register.call_count
            await sender.send_json(
                {
                    "id": 3 if action == "turn_off" else 4,
                    "type": "call_service",
                    "domain": "switch",
                    "service": action,
                    "target": {"entity_id": switch_id},
                }
            )
            await _state_event(observer, switch_id, state)
            await hass.async_block_till_done()
            assert hass.states.get(switch_id).state == state
            assert modbus.write_register.call_count == before + 1

        await first.send_json(
            {
                "id": 5,
                "type": "call_service",
                "domain": "number",
                "service": "set_value",
                "service_data": {"value": 90},
                "target": {"entity_id": limit_id},
            }
        )
        await _state_event(second, limit_id, "90")
        assert hass.states.get(limit_id).state == "90"

        assert "sax-power" not in hass.data[frontend.DATA_PANELS]
        for service in ("create_dashboard", "reinstall_dashboard"):
            assert not hass.services.has_service(DOMAIN, service)
        assert hass.data[frontend.DATA_PANELS][VUE_DASHBOARD_URL_PATH] is panel
        await first.close()
        await second.close()
        assert len(clients) == 1
    finally:
        await hass.config_entries.async_unload(entry.entry_id)
        await server.shutdown()


async def test_configuration_services_confirm_without_waiting_for_device_control(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    unused_tcp_port: int,
) -> None:
    """REQ-VUE-ENTITY-BINDING: GUI-Konfiguration quittiert vor dem Geräteabgleich."""
    server = _modbus_server(
        unused_tcp_port, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            "host": "127.0.0.1",
            "port": unused_tcp_port,
            "slave_id_basic": 64,
            "slave_id_extended": 100,
            "scan_interval": 3600,
        },
    )
    entry.add_to_hass(hass)
    try:
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
        registry = er.async_get(hass)
        sender = await hass_ws_client(hass)
        observer = await hass_ws_client(hass)
        await observer.send_json(
            {"id": 1, "type": "subscribe_events", "event_type": "state_changed"}
        )
        await _result(observer, 1)

        def entity_id(domain: str, key: str) -> str:
            resolved = registry.async_get_entity_id(
                domain, DOMAIN, f"{entry.entry_id}_{key}"
            )
            assert resolved
            return resolved

        actions = [
            ("switch", "timed_charge_enabled", "turn_on", {}, "on"),
            ("switch", "timed_charge_enabled", "turn_off", {}, "off"),
            ("switch", "price_charge_enabled", "turn_on", {}, "on"),
            ("switch", "price_charge_enabled", "turn_off", {}, "off"),
            ("switch", "grid_serving_enabled", "turn_on", {}, "on"),
            ("switch", "grid_serving_enabled", "turn_off", {}, "off"),
            ("number", "timed_charge_min_soc", "set_value", {"value": 30}, "30"),
            ("number", "timed_charge_max_soc", "set_value", {"value": 90}, "90"),
            ("number", "max_soc", "set_value", {"value": 85}, "85"),
            ("number", "price_charge_max_price", "set_value", {"value": -0.1}, "-0.1"),
            (
                "number",
                "price_charge_neutral_price",
                "set_value",
                {"value": 0.2},
                "0.2",
            ),
            ("number", "price_charge_hours", "set_value", {"value": 4}, "4"),
            (
                "number",
                "grid_serving_forecast_threshold",
                "set_value",
                {"value": 20},
                "20.0",
            ),
            (
                "select",
                "price_charge_strategy",
                "select_option",
                {"option": "relative"},
                "relative",
            ),
            (
                "time",
                "timed_charge_start",
                "set_value",
                {"time": "01:00:00"},
                "01:00:00",
            ),
            ("time", "timed_charge_end", "set_value", {"time": "05:00:00"}, "05:00:00"),
            (
                "time",
                "grid_serving_start",
                "set_value",
                {"time": "06:00:00"},
                "06:00:00",
            ),
            ("time", "grid_serving_end", "set_value", {"time": "10:00:00"}, "10:00:00"),
        ]
        with patch.object(
            coordinator.client,
            "write_register",
            wraps=coordinator.client.write_register,
        ) as write:
            async with coordinator._charge_control_lock:
                worker = None
                for request_id, (domain, key, service, data, expected) in enumerate(
                    actions, 1
                ):
                    target = entity_id(domain, key)
                    await sender.send_json(
                        {
                            "id": request_id,
                            "type": "call_service",
                            "domain": domain,
                            "service": service,
                            "service_data": data,
                            "target": {"entity_id": target},
                        }
                    )
                    await _result(sender, request_id)
                    await _state_event(observer, target, expected)
                    assert hass.states.get(target).state == expected
                    write.assert_not_called()
                    worker = worker or coordinator._month_control_task
                    assert coordinator._month_control_task is worker

                device_id = registry.async_get(
                    entity_id("switch", "timed_charge_enabled")
                ).device_id
                for request_id, (prefix, start, end) in enumerate(
                    [
                        ("timed_charge", "02:00:00", "04:00:00"),
                        ("grid_serving", "07:00:00", "11:00:00"),
                    ],
                    30,
                ):
                    await sender.send_json(
                        {
                            "id": request_id,
                            "type": "call_service",
                            "domain": DOMAIN,
                            "service": f"set_{prefix}_window",
                            "service_data": {
                                "device_id": device_id,
                                "start": start,
                                "end": end,
                            },
                        }
                    )
                    await _result(sender, request_id)
                    await _state_event(
                        observer, entity_id("time", f"{prefix}_start"), start
                    )
                    assert (
                        hass.states.get(entity_id("time", f"{prefix}_end")).state == end
                    )
                    write.assert_not_called()

                await sender.send_json(
                    {
                        "id": 40,
                        "type": "call_service",
                        "domain": "switch",
                        "service": "turn_on",
                        "target": {
                            "entity_id": entity_id("switch", "timed_charge_enabled")
                        },
                    }
                )
                await _result(sender, 40)
                await sender.send_json(
                    {
                        "id": 41,
                        "type": "call_service",
                        "domain": DOMAIN,
                        "service": "set_price_charge_enabled",
                        "service_data": {
                            "device_id": device_id,
                            "enabled": True,
                            "force": True,
                        },
                    }
                )
                await _result(sender, 41)
                assert (
                    hass.states.get(entity_id("switch", "timed_charge_enabled")).state
                    == "off"
                )
                assert (
                    hass.states.get(entity_id("switch", "price_charge_enabled")).state
                    == "on"
                )
                write.assert_not_called()
                assert coordinator._month_control_task is worker
                with patch.object(
                    coordinator.price_planner,
                    "evaluate",
                    wraps=coordinator.price_planner.evaluate,
                ) as evaluate:
                    await sender.send_json(
                        {
                            "id": 42,
                            "type": "call_service",
                            "domain": DOMAIN,
                            "service": "refresh_price_plan",
                            "service_data": {"device_id": device_id},
                        }
                    )
                    await _result(sender, 42)
                    evaluate.assert_called_once()
                write.assert_not_called()
                assert coordinator._month_control_task is worker
                # REQ-TIMED-SOC-CHARGE: backend validation must also reject
                # direct WebSocket writes while the device worker is blocked.
                before = coordinator.control_config()
                for request_id, (key, value) in enumerate(
                    [("timed_charge_max_soc", 29), ("timed_charge_min_soc", 86)],
                    50,
                ):
                    target = entity_id("number", key)
                    previous = hass.states.get(target).state
                    await sender.send_json(
                        {
                            "id": request_id,
                            "type": "call_service",
                            "domain": "number",
                            "service": "set_value",
                            "service_data": {"value": value},
                            "target": {"entity_id": target},
                        }
                    )
                    response = await asyncio.wait_for(sender.receive_json(), 0.5)
                    assert response["id"] == request_id
                    assert not response["success"]
                    assert (
                        response["error"]["translation_key"] == "timed_charge_soc_order"
                    )
                    assert hass.states.get(target).state == previous
                    assert coordinator.control_config() == before
                    assert coordinator._month_control_task is worker
                    write.assert_not_called()
                target = entity_id("number", "timed_charge_min_soc")
                await sender.send_json(
                    {
                        "id": 52,
                        "type": "call_service",
                        "domain": "number",
                        "service": "set_value",
                        "service_data": {"value": 0},
                        "target": {"entity_id": target},
                    }
                )
                await _result(sender, 52)
                await _state_event(observer, target, "0")
                assert coordinator.timed_charge_min_soc == 0
                write.assert_not_called()
            await worker
        await sender.close()
        await observer.close()
    finally:
        await hass.config_entries.async_unload(entry.entry_id)
        await server.shutdown()


@pytest.mark.parametrize("prefix", ["timed_charge", "grid_serving"])
async def test_month_services_confirm_while_device_control_is_busy(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    unused_tcp_port: int,
    prefix: str,
) -> None:
    """REQ-VUE-CHARGING: alle Monate quittieren ohne Warten auf Geräte-I/O."""
    server = _modbus_server(
        unused_tcp_port, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            "host": "127.0.0.1",
            "port": unused_tcp_port,
            "slave_id_basic": 64,
            "slave_id_extended": 100,
            "scan_interval": 3600,
        },
    )
    entry.add_to_hass(hass)
    try:
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
        registry = er.async_get(hass)
        sender = await hass_ws_client(hass)
        observer = await hass_ws_client(hass)
        await observer.send_json(
            {"id": 1, "type": "subscribe_events", "event_type": "state_changed"}
        )
        await _result(observer, 1)
        applied = asyncio.Event()
        enforce = coordinator._async_enforce_grid_charge_locked

        async def record_apply(data: dict[str, Any]) -> None:
            await enforce(data)
            applied.set()

        with (
            patch.object(
                coordinator.client,
                "write_register",
                wraps=coordinator.client.write_register,
            ) as write,
            patch.object(
                coordinator, "_async_enforce_grid_charge_locked", record_apply
            ),
        ):
            # A slow device operation must not postpone configuration acceptance.
            async with coordinator._charge_control_lock:
                for month in range(1, 13):
                    entity_id = registry.async_get_entity_id(
                        "switch", DOMAIN, f"{entry.entry_id}_{prefix}_month_{month}"
                    )
                    assert entity_id
                    assert hass.states.get(entity_id).state == "on"
                    await sender.send_json(
                        {
                            "id": month,
                            "type": "call_service",
                            "domain": "switch",
                            "service": "turn_off",
                            "target": {"entity_id": entity_id},
                        }
                    )
                    await _result(sender, month)
                    await _state_event(observer, entity_id, "off")
                    assert hass.states.get(entity_id).state == "off"
                    write.assert_not_called()
                    assert not applied.is_set()
            async with asyncio.timeout(5):
                await applied.wait()
        await sender.close()
        await observer.close()
    finally:
        await hass.config_entries.async_unload(entry.entry_id)
        await server.shutdown()


@pytest.mark.parametrize(
    "prefix, start, end",
    [
        ("timed_charge", "22:03:17", "06:37:23"),
        ("grid_serving", "10:05:19", "15:47:29"),
    ],
)
async def test_dashboard_window_service_confirms_both_renamed_entities_atomically(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    hass_read_only_access_token: str,
    hass_read_only_user: MockUser,
    unused_tcp_port: int,
    prefix: str,
    start: str,
    end: str,
) -> None:
    """REQ-VUE-CHARGING: Registry-Gerät, WS-Rechte und exaktes Zeitpaar greifen."""
    server = _modbus_server(
        unused_tcp_port, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            "host": "127.0.0.1",
            "port": unused_tcp_port,
            "slave_id_basic": 64,
            "slave_id_extended": 100,
            "scan_interval": 3600,
            CONF_VUE_DASHBOARD_ENABLED: True,
            CONF_VUE_DASHBOARD_VERSION: "",
        },
    )
    entry.add_to_hass(hass)
    try:
        assert await async_setup_component(hass, "frontend", {})
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
        registry = er.async_get(hass)
        expected = {}
        for part, value in (("start", start), ("end", end)):
            entity_id = registry.async_get_entity_id(
                "time", DOMAIN, f"{entry.entry_id}_{prefix}_{part}"
            )
            assert entity_id
            renamed = f"time.my_battery_{part}"
            registry.async_update_entity(entity_id, new_entity_id=renamed)
            expected[renamed] = value
        await hass.async_block_till_done()
        hass_read_only_user.mock_policy(
            {
                "entities": {
                    "entity_ids": {
                        entity_id: {"read": True, "control": True}
                        for entity_id in expected
                    }
                }
            }
        )
        sender = await hass_ws_client(hass, access_token=hass_read_only_access_token)
        observer = await hass_ws_client(hass)
        await sender.send_json(
            {
                "id": 1,
                "type": "sax_power/dashboard/subscribe",
                "entry_id": entry.entry_id,
                "language": "de",
            }
        )
        await _result(sender, 1)
        metadata = (await sender.receive_json())["event"]["entities"]
        assert {item["entity_id"] for item in metadata} == set(expected)
        device_ids = {item["device_id"] for item in metadata}
        assert len(device_ids) == 1 and None not in device_ids
        device_id = device_ids.pop()
        assert all(item["can_control"] for item in metadata)
        await observer.send_json(
            {"id": 1, "type": "subscribe_events", "event_type": "state_changed"}
        )
        await _result(observer, 1)

        with (
            patch.object(
                coordinator,
                f"async_set_{prefix}_window",
                wraps=getattr(coordinator, f"async_set_{prefix}_window"),
            ) as set_window,
            patch.object(coordinator, f"async_set_{prefix}_start") as set_start,
            patch.object(coordinator, f"async_set_{prefix}_end") as set_end,
        ):
            await sender.send_json(
                {
                    "id": 2,
                    "type": "call_service",
                    "domain": DOMAIN,
                    "service": f"set_{prefix}_window",
                    "service_data": {
                        "device_id": device_id,
                        "start": start,
                        "end": end,
                    },
                }
            )
            await _result(sender, 2)
            waiting = dict(expected)
            async with asyncio.timeout(5):
                while waiting:
                    message = await observer.receive_json()
                    if message["type"] != "event":
                        continue
                    event = message["event"]
                    if event.get("event_type") != "state_changed":
                        continue
                    data = event["data"]
                    if data["entity_id"] in waiting:
                        assert data["new_state"]["state"] == waiting.pop(
                            data["entity_id"]
                        )
            assert {
                entity_id: hass.states.get(entity_id).state for entity_id in expected
            } == expected
            set_window.assert_awaited_once_with(
                time.fromisoformat(start),
                time.fromisoformat(end),
                defer_device_update=True,
            )
            set_start.assert_not_awaited()
            set_end.assert_not_awaited()

            hass_read_only_user.mock_policy(
                {
                    "entities": {
                        "entity_ids": {
                            "time.my_battery_start": {"read": True, "control": True}
                        }
                    }
                }
            )
            await sender.send_json(
                {
                    "id": 3,
                    "type": "call_service",
                    "domain": DOMAIN,
                    "service": f"set_{prefix}_window",
                    "service_data": {
                        "device_id": device_id,
                        "start": "01:00",
                        "end": "02:00",
                    },
                }
            )
            denied = await sender.receive_json()
            assert denied["id"] == 3
            assert denied["success"] is False
            assert denied["error"]["code"] == "home_assistant_error"
            assert denied["error"]["message"] == "Unauthorized"
            set_window.assert_awaited_once()
        await sender.close()
        await observer.close()
    finally:
        await hass.config_entries.async_unload(entry.entry_id)
        await server.shutdown()


async def test_internal_pv_survives_reload_without_extra_device_reads(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, unused_tcp_port: int
) -> None:
    """REQ-PV-FORECAST: a real HA reload reuses both the mode and plant."""

    server = _modbus_server(
        unused_tcp_port, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)
    entry = MockConfigEntry(
        domain=DOMAIN,
        # Isolate device reads caused by the PV editor from scheduled polls.
        pref_disable_polling=True,
        data={
            "host": "127.0.0.1",
            "port": unused_tcp_port,
            "slave_id_basic": 64,
            "slave_id_extended": 100,
            "scan_interval": 3600,
        },
    )
    entry.add_to_hass(hass)
    plant = {
        "roofs": [
            {"name": "West", "kwp": 5, "tilt": 35, "azimuth": 270, "efficiency": 90}
        ],
        "inverter_kw": 4,
    }
    today = dt_util.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    forecast = Forecast(today - HOUR * 24, (1.0,) * 96, today.tzinfo)
    try:
        with patch(
            "custom_components.sax_power.infrastructure.internal_pv.async_fetch_forecast",
            return_value=forecast,
        ) as fetch:
            assert await hass.config_entries.async_setup(entry.entry_id)
            await hass.async_block_till_done()
            sender = await hass_ws_client(hass)
            coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
            with patch.object(coordinator.client, "read_holding_registers") as reads:
                await sender.send_json(
                    {"id": 1, "type": GET, "entry_id": entry.entry_id}
                )
                current = await _result(sender, 1)
                assert not current["internal"]
                fetch.assert_not_awaited()
                async with coordinator._charge_control_lock:
                    await sender.send_json(
                        {
                            "id": 2,
                            "type": SAVE,
                            "entry_id": entry.entry_id,
                            "revision": current["revision"],
                            "internal": True,
                            "plant": plant,
                        }
                    )
                    result = await asyncio.wait_for(_result(sender, 2), 0.5)
                    assert result["internal"] and result["plant"] == plant
                await hass.async_block_till_done(wait_background_tasks=True)
                reads.assert_not_called()
            fetch.assert_awaited_once()
            assert await hass.config_entries.async_reload(entry.entry_id)
            await hass.async_block_till_done(wait_background_tasks=True)
            assert fetch.await_count == 2
            assert not coordinator.internal_pv._timer
            await sender.send_json({"id": 3, "type": GET, "entry_id": entry.entry_id})
            current = await _result(sender, 3)
            assert current["internal"] and current["plant"] == plant
            entity = er.async_get(hass).async_get_entity_id(
                "sensor", DOMAIN, f"{entry.entry_id}_charging_pv_forecast"
            )
            state = hass.states.get(entity)
            assert float(state.state) == current["forecast"]["tomorrow"]
            assert state.attributes["internal_pv"]
            await sender.close()
    finally:
        await hass.config_entries.async_unload(entry.entry_id)
        await server.shutdown()
