"""Messquellen und Dashboard-Ersteinrichtung (REQ-VUE-ENERGY-FLOW)."""

from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from custom_components.sax_power.const import (
    CONF_ENERGY_FLOW,
    CONF_SETUP_PENDING,
    DOMAIN,
)
from custom_components.sax_power.dashboard_api import (
    SUBSCRIBE_COMMAND,
    async_register_dashboard_api,
)
from custom_components.sax_power.dashboard_energy_flow import SAVE_COMMAND
from tests.ha import (
    MockConfigEntry,
    MockHAClientWebSocket,
    MockUser,
    WebSocketGenerator,
)

SOURCES = {
    "pv_mode": "inverters",
    "pv": ["sensor.east", "sensor.west"],
    "wallboxes": [
        {"entity_id": "sensor.ev", "bidirectional": True, "invert": False},
        {"entity_id": "sensor.carport", "bidirectional": False, "invert": True},
    ],
}


@pytest.fixture
def entry(hass: HomeAssistant, entity_registry: er.EntityRegistry) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={CONF_SETUP_PENDING: True},
        options={"price_sensor": "sensor.tariff"},
    )
    entry.add_to_hass(hass)
    entity_registry.async_get_or_create(
        "sensor",
        DOMAIN,
        f"{entry.entry_id}_smartmeter_power",
        config_entry=entry,
        suggested_object_id="sax_grid",
    )
    for name, unit in (
        ("sax_grid", "W"),
        ("east", "W"),
        ("west", "kW"),
        ("ev", "W"),
        ("carport", "MW"),
        ("forecast", "kWh"),
    ):
        hass.states.async_set(f"sensor.{name}", "123", {"unit_of_measurement": unit})
    async_register_dashboard_api(hass)
    return entry


async def subscribe(
    client: MockHAClientWebSocket, entry: MockConfigEntry
) -> dict[str, Any]:
    await client.send_json_auto_id(
        {"type": SUBSCRIBE_COMMAND, "entry_id": entry.entry_id, "language": "de"}
    )
    assert (await client.receive_json())["success"]
    return (await client.receive_json())["event"]


async def save(
    client: MockHAClientWebSocket,
    entry: MockConfigEntry,
    sources: dict[str, Any] | None,
    revision: int = 0,
) -> dict[str, Any]:
    await client.send_json_auto_id(
        {
            "type": SAVE_COMMAND,
            "entry_id": entry.entry_id,
            "sources": sources,
            "revision": revision,
        }
    )
    return await client.receive_json()


async def test_sources_and_setup_are_shared_without_touching_charging(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, entry: MockConfigEntry
) -> None:
    first = await hass_ws_client(hass)
    second = await hass_ws_client(hass)
    initial = (await subscribe(second, entry))["energy_flow"]
    assert initial["setup_pending"] and initial["can_edit"]
    response = await save(first, entry, SOURCES)
    assert response["success"]
    updated = (await second.receive_json())["event"]["energy_flow"]
    assert updated == response["result"]
    assert updated["sources"] == SOURCES
    assert updated["revision"] == 1
    assert (await save(first, entry, None))["error"]["code"] == "conflict"
    assert entry.data[CONF_SETUP_PENDING]
    assert (await save(first, entry, None, 1))["success"]
    assert not (await second.receive_json())["event"]["energy_flow"]["setup_pending"]
    assert CONF_SETUP_PENDING not in entry.data
    assert entry.data[CONF_ENERGY_FLOW]["sources"] == SOURCES
    assert entry.options == {"price_sensor": "sensor.tariff"}
    meter = {"pv_mode": "meter", "pv": ["sensor.east"], "wallboxes": []}
    assert (await save(first, entry, meter, 1))["result"]["sources"] == meter
    assert (await save(first, entry, SOURCES, 1))["error"]["code"] == "conflict"
    assert entry.data[CONF_ENERGY_FLOW]["sources"] == meter


@pytest.mark.parametrize(
    ("mode", "sensors"),
    [
        ("meter", []),
        ("meter", ["east", "west"]),
        ("none", ["east"]),
        ("inverters", []),
        ("inverters", ["east", "east"]),
        ("inverters", ["ev"]),
        ("meter", ["sax_grid"]),
        ("meter", ["forecast"]),
        ("meter", ["missing"]),
    ],
)
async def test_invalid_selection_rejected_as_a_whole(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    entry: MockConfigEntry,
    mode: str,
    sensors: list[str],
) -> None:
    client = await hass_ws_client(hass)
    result = await save(
        client,
        entry,
        {**SOURCES, "pv_mode": mode, "pv": [f"sensor.{name}" for name in sensors]},
    )
    assert result["error"]["code"] == "invalid_sensor"
    assert entry.data == {CONF_SETUP_PENDING: True}


async def test_device_visibility_and_wizard_follow_permissions(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    entry: MockConfigEntry,
    hass_read_only_access_token: str,
    hass_read_only_user: MockUser,
) -> None:
    admin = await hass_ws_client(hass)
    client = await hass_ws_client(hass, access_token=hass_read_only_access_token)
    assert (await save(admin, entry, SOURCES))["success"]
    metadata = (await subscribe(client, entry))["energy_flow"]
    assert metadata["sources"] == SOURCES
    assert not metadata["setup_pending"] and not metadata["can_edit"]
    assert (await save(client, entry, None, 1))["error"]["code"] == "forbidden"
    hass_read_only_user.mock_policy(
        {"entities": {"entity_ids": {"sensor.sax_grid": {"read": True}}}}
    )
    event = await subscribe(client, entry)
    assert event["entities"]
    assert event["energy_flow"] is None
    assert "sensor.ev" not in str(event)
