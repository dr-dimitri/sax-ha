"""Messquellen der Übersicht und Ersteinrichtung (REQ-VUE-ENERGY-FLOW)."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.auth.permissions.const import POLICY_READ
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_send

from .const import CONF_ENERGY_FLOW, CONF_SETUP_PENDING, DOMAIN

SAVE_COMMAND = "sax_power/dashboard/energy_flow/save"
SIGNAL = "sax_power_dashboard_energy_flow_"
_SENSOR = vol.All(str, vol.Match(r"\Asensor\.[a-z0-9_]+\Z"))
_SOURCES = {
    vol.Required("pv_mode"): vol.In(("none", "unmetered", "inverters", "meter")),
    vol.Required("pv"): [_SENSOR],
    vol.Required("wallboxes"): [
        {
            vol.Required("entity_id"): _SENSOR,
            vol.Required("bidirectional"): bool,
            vol.Required("invert"): bool,
        }
    ],
}


def _sensors(sources: dict[str, Any]) -> list[str]:
    return [*sources["pv"], *(box["entity_id"] for box in sources["wallboxes"])]


def energy_metadata(
    entry: ConfigEntry, connection: websocket_api.ActiveConnection
) -> dict[str, Any] | None:
    """Keine Teilsumme bilden oder gesperrte Sensor-IDs im Browser offenlegen."""
    config = entry.data.get(CONF_ENERGY_FLOW, {})
    sources = config.get("sources", {"pv_mode": "none", "pv": [], "wallboxes": []})
    user = connection.user
    if not user.is_active or not all(
        user.permissions.check_entity(sensor, POLICY_READ)
        for sensor in _sensors(sources)
    ):
        return None
    return {
        "sources": sources,
        "revision": config.get("revision", 0),
        "can_edit": user.is_admin,
        "setup_pending": user.is_admin and entry.data.get(CONF_SETUP_PENDING, False),
    }


def _valid_sources(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    sources: dict[str, Any],
) -> bool:
    mode = sources["pv_mode"]
    count = len(sources["pv"])
    if (
        (mode == "meter" and count != 1)
        or (mode == "inverters" and count == 0)
        or (mode in ("none", "unmetered") and count != 0)
    ):
        return False

    sensors = _sensors(sources)
    if len(set(sensors)) != len(sensors):
        return False
    registry = er.async_get(hass)
    for sensor in sensors:
        if not connection.user.permissions.check_entity(sensor, POLICY_READ):
            return False
        registered = registry.async_get(sensor)
        if registered and (registered.disabled or registered.platform == DOMAIN):
            return False
        state = hass.states.get(sensor)
        if (
            state is None
            or state.attributes.get("unit_of_measurement") not in ("W", "kW", "MW")
            or state.attributes.get("device_class") not in (None, "power")
        ):
            return False
    return True


@websocket_api.websocket_command(
    {
        vol.Required("type"): SAVE_COMMAND,
        vol.Required("entry_id"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("revision"): vol.All(int, vol.Range(min=0)),
        vol.Required("sources"): vol.Any(None, _SOURCES),
    }
)
@callback
def websocket_save_energy_flow(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Speichere alle Messquellen gemeinsam oder schließe nur den Assistenten."""
    entry = hass.config_entries.async_get_entry(msg["entry_id"])
    if entry is None or entry.domain != DOMAIN:
        connection.send_error(msg["id"], "not_found", "Entry not found")
        return
    current = energy_metadata(entry, connection)
    if not current or not current["can_edit"]:
        connection.send_error(msg["id"], "forbidden", "Administrator access required")
        return
    if current["revision"] != msg["revision"]:
        connection.send_error(msg["id"], "conflict", "Energy sources have changed")
        return
    data = dict(entry.data)
    sources = msg["sources"]
    if sources is None:
        data.pop(CONF_SETUP_PENDING, None)
    elif not _valid_sources(hass, connection, sources):
        connection.send_error(msg["id"], "invalid_sensor", "Invalid power sources")
        return
    elif sources != current["sources"]:
        data[CONF_ENERGY_FLOW] = {
            "revision": current["revision"] + 1,
            "sources": sources,
        }

    # REQ-VUE-ENERGY-FLOW: Kein await zwischen Versionsprüfung und Übernahme.
    # Die Messquellen sind reine Anzeigedaten und bleiben außerhalb der Ladeoptionen.
    changed = hass.config_entries.async_update_entry(entry, data=data)
    connection.send_result(msg["id"], energy_metadata(entry, connection))
    if changed:
        async_dispatcher_send(hass, SIGNAL + entry.entry_id)
