"""REQ-PV-FORECAST: one source choice for all three PV planning horizons."""

from __future__ import annotations

import hashlib
import json
from dataclasses import asdict
from typing import Any

import voluptuous as vol
from homeassistant.auth.permissions.const import POLICY_READ
from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from .application.tariff_profiles import (
    bridge_charge_selected,
    tariff_profiles_from_options,
)
from .const import (
    CONF_DASHBOARD_TARIFF_PROFILES,
    CONF_ECONOMICS_TARIFF_TYPE,
    CONF_GRID_SERVING_PV_FORECAST_SENSOR,
    CONF_INTERNAL_PV_FORECAST,
    CONF_PV_FORECAST_SENSOR,
    CONF_PV_PLANT,
    DATA_COORDINATOR,
    DOMAIN,
)
from .coordinator import SaxPowerCoordinator
from .dashboard_grid_serving import forecast_sensor_error
from .domain.pv_forecast import Plant
from .domain.tariff import TariffType

GET = "sax_power/dashboard/pv_forecast/get"
SAVE = "sax_power/dashboard/pv_forecast/save"
_ENTRY = vol.All(str, vol.Length(min=1, max=128))
_SENSOR = vol.Any(None, vol.All(str, vol.Length(min=1, max=255)))


@callback
def async_register_pv(hass: HomeAssistant) -> None:
    for name, command in ((GET, websocket_get_pv), (SAVE, websocket_save_pv)):
        if name not in hass.data.get(websocket_api.DOMAIN, {}):
            websocket_api.async_register_command(hass, command)


def _sources(entry: ConfigEntry) -> dict[str, str | None]:
    profiles = tariff_profiles_from_options(entry.options)
    return {
        "remaining": entry.options.get(CONF_GRID_SERVING_PV_FORECAST_SENSOR) or None,
        "tomorrow": profiles[TariffType.DYNAMIC].get(CONF_PV_FORECAST_SENSOR) or None,
        "bridge": profiles[TariffType.TIME_OF_USE].get(CONF_PV_FORECAST_SENSOR) or None,
    }


def _revision(entry: ConfigEntry) -> str:
    snapshot = [
        entry.options.get(CONF_INTERNAL_PV_FORECAST),
        entry.options.get(CONF_PV_PLANT),
        _sources(entry),
        entry.options.get(CONF_ECONOMICS_TARIFF_TYPE),
        bridge_charge_selected(entry.options),
    ]
    return hashlib.sha256(json.dumps(snapshot, sort_keys=True).encode()).hexdigest()


def _bridge_sources(hass: HomeAssistant) -> list[str]:
    registry = er.async_get(hass)
    return [
        item.entity_id
        for entry in hass.config_entries.async_entries("pv_forecast")
        for item in er.async_entries_for_config_entry(registry, entry.entry_id)
        if item.domain == "sensor"
        and item.platform == "pv_forecast"
        and not forecast_sensor_error(hass, item.entity_id)
    ]


def _entry(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> tuple[ConfigEntry, SaxPowerCoordinator] | None:
    entry = hass.config_entries.async_get_entry(msg["entry_id"])
    if entry is None or entry.domain != DOMAIN:
        connection.send_error(msg["id"], "not_found", "Entry not found")
        return None
    user = connection.user
    allowed = user.is_active
    if allowed and not user.is_admin:
        registry = er.async_get(hass)
        for key in ("charging_pv_forecast", "grid_serving_forecast"):
            entity_id = registry.async_get_entity_id(
                "sensor", DOMAIN, f"{entry.entry_id}_{key}"
            )
            entity = registry.async_get(entity_id) if entity_id else None
            if (
                not entity
                or entity.config_entry_id != entry.entry_id
                or entity.disabled
                or not user.permissions.check_entity(entity.entity_id, POLICY_READ)
            ):
                allowed = False
        if entry.options.get(CONF_INTERNAL_PV_FORECAST) is not True:
            allowed = allowed and all(
                user.permissions.check_entity(sensor, POLICY_READ)
                for sensor in _sources(entry).values()
                if sensor
            )
    if not allowed or msg["type"] == SAVE and not user.is_admin:
        connection.send_error(msg["id"], "forbidden", "Forecast access denied")
        return None
    coordinator = (
        hass.data.get(DOMAIN, {}).get(entry.entry_id, {}).get(DATA_COORDINATOR)
    )
    if coordinator is None:
        connection.send_error(msg["id"], "unavailable", "Entry not loaded")
        return None
    return entry, coordinator


def _result(
    hass: HomeAssistant,
    entry: ConfigEntry,
    coordinator: SaxPowerCoordinator,
    admin: bool,
) -> dict[str, Any]:
    internal = entry.options.get(CONF_INTERNAL_PV_FORECAST) is True
    result: dict[str, Any] = {
        "internal": internal,
        "can_edit": admin,
        "revision": _revision(entry),
        "time_zone": hass.config.time_zone,
    }
    if admin:
        result.update(
            plant=entry.options.get(CONF_PV_PLANT),
            external=_sources(entry),
            bridge_sources=_bridge_sources(hass),
            bridge_required=bridge_charge_selected(entry.options),
        )
    if internal:
        pv = coordinator.internal_pv
        now = dt_util.utcnow()
        result.update(status=pv.status, fetched_at=pv.fetched_at)
        if forecast := pv.current(now):
            result["forecast"] = forecast.summary(now)
    else:
        result["forecast"] = {
            key: coordinator.price_planner.forecast_sensor_kwh(source)
            for key, source in _sources(entry).items()
            if key != "bridge"
        }
    return result


@websocket_api.websocket_command(
    {vol.Required("type"): GET, vol.Required("entry_id"): _ENTRY}
)
@callback
def websocket_get_pv(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Read the coordinator cache only. Opening a page never causes weather I/O."""
    if (context := _entry(hass, connection, msg)) is not None:
        connection.send_result(
            msg["id"], _result(hass, *context, connection.user.is_admin)
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): SAVE,
        vol.Required("entry_id"): _ENTRY,
        vol.Required("revision"): _ENTRY,
        vol.Required("internal"): bool,
        vol.Optional("plant"): dict,
        vol.Optional("external"): {
            vol.Required("tomorrow"): _SENSOR,
            vol.Required("remaining"): _SENSOR,
            vol.Required("bridge"): _SENSOR,
        },
    }
)
@callback
def websocket_save_pv(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Validate and commit only the active editor, keeping the other preset."""
    context = _entry(hass, connection, msg)
    if not context:
        return
    entry, coordinator = context
    if msg["revision"] != _revision(entry):
        connection.send_error(msg["id"], "conflict", "Source changed")
        return
    internal = msg["internal"]
    options = {**entry.options, CONF_INTERNAL_PV_FORECAST: internal}
    if internal != ("plant" in msg) or internal == ("external" in msg):
        connection.send_error(msg["id"], "invalid_source", "Submit one source")
        return
    if internal:
        try:
            plant = Plant.parse(msg["plant"])
            options[CONF_PV_PLANT] = {
                "roofs": [asdict(roof) for roof in plant.roofs],
                "inverter_kw": plant.inverter_kw,
            }
        except ValueError, OverflowError:
            connection.send_error(msg["id"], "invalid_plant", "Invalid plant")
            return
    else:
        sources = msg["external"]
        for source in sources.values():
            if source and (error := forecast_sensor_error(hass, source)):
                connection.send_error(msg["id"], error, "Invalid energy sensor")
                return
        if sources["bridge"] and sources["bridge"] not in _bridge_sources(hass):
            connection.send_error(msg["id"], "invalid_bridge", "Select pv_forecast")
            return
        profiles = tariff_profiles_from_options(entry.options)
        profiles[TariffType.DYNAMIC][CONF_PV_FORECAST_SENSOR] = sources["tomorrow"]
        profiles[TariffType.TIME_OF_USE][CONF_PV_FORECAST_SENSOR] = sources["bridge"]
        options[CONF_DASHBOARD_TARIFF_PROFILES] = profiles
        tou = options.get(CONF_ECONOMICS_TARIFF_TYPE) == TariffType.TIME_OF_USE
        options[CONF_PV_FORECAST_SENSOR] = sources["bridge" if tou else "tomorrow"]
        options[CONF_GRID_SERVING_PV_FORECAST_SENSOR] = sources["remaining"]
    try:
        coordinator.async_set_pv_options(options)
    except ServiceValidationError as err:
        connection.send_error(
            msg["id"], err.translation_key or "invalid_source", "Invalid source"
        )
        return
    except HomeAssistantError:
        connection.send_error(msg["id"], "unavailable", "Entry not ready")
        return
    connection.send_result(msg["id"], _result(hass, entry, coordinator, True))
