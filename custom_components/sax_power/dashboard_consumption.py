"""Device-scoped reports and explicit controls for REQ-CONSUMPTION-HISTORY."""

from __future__ import annotations

from datetime import date, datetime, time, timedelta
from typing import Any

import voluptuous as vol
from homeassistant.auth.permissions.const import POLICY_CONTROL, POLICY_READ
from homeassistant.components import websocket_api
from homeassistant.components.websocket_api.messages import message_to_json_bytes
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from .const import DATA_COORDINATOR, DOMAIN
from .coordinator import SaxPowerCoordinator
from .domain.consumption import QUARTER, Interval, quarter, retention_start

GET_COMMAND = "sax_power/dashboard/consumption/get"
CHANGE_COMMAND = "sax_power/dashboard/consumption/change"
_ENTRY = vol.All(str, vol.Length(min=1, max=128))
_DATE = vol.All(str, vol.Match(r"\A\d{4}-\d{2}-\d{2}\Z"))


@callback
def async_register_consumption(hass: HomeAssistant) -> None:
    for name, handler in (
        (GET_COMMAND, websocket_get_consumption),
        (CHANGE_COMMAND, websocket_change_consumption),
    ):
        if name not in hass.data.get(websocket_api.DOMAIN, {}):
            websocket_api.async_register_command(hass, handler)


def _access(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, entry_id: str
) -> tuple[SaxPowerCoordinator, bool] | None:
    entry = hass.config_entries.async_get_entry(entry_id)
    coordinator = hass.data.get(DOMAIN, {}).get(entry_id, {}).get(DATA_COORDINATOR)
    user = connection.user
    if (
        not user.is_active
        or entry is None
        or entry.domain != DOMAIN
        or coordinator is None
    ):
        return None
    registry = er.async_get(hass)

    def permitted(domain: str, key: str, policy: str) -> bool:
        entity_id = registry.async_get_entity_id(domain, DOMAIN, f"{entry_id}_{key}")
        entity = registry.async_get(entity_id) if entity_id else None
        return bool(
            entity
            and not entity.disabled
            and entity.config_entry_id == entry_id
            and user.permissions.check_entity(entity.entity_id, policy)
        )

    if not all(
        permitted("sensor", key, POLICY_READ)
        for key in (
            "smartmeter_power",
            "charge_power",
            "discharge_power",
            "soc",
            "battery_capacity",
            "bridge_charge_plan",
        )
    ):
        return None
    return coordinator, all(
        permitted("switch", "bridge_charge_enabled", policy)
        for policy in (POLICY_READ, POLICY_CONTROL)
    )


def _date_limits(now: datetime) -> tuple[date, date]:
    latest = now.date() + timedelta(days=int(now.hour >= 12))
    first = datetime.fromtimestamp(retention_start(now), now.tzinfo).date()
    return first, latest


def _periods(now: datetime, msg: dict[str, Any]) -> list[dict[str, Any]]:
    """Noon to noon keeps one night together, also on 23/25-hour days."""
    first, current = _date_limits(now)
    if "start_date" in msg or "end_date" in msg:
        if "days" in msg or "start_date" not in msg or "end_date" not in msg:
            raise ValueError
        start = date.fromisoformat(msg["start_date"])
        end = date.fromisoformat(msg["end_date"])
    else:
        end = current
        days = msg.get("days", 1)
        if type(days) is not int:
            raise ValueError
        start = end - timedelta(days=days - 1)
    if not first <= start <= end <= current:
        raise ValueError
    periods = []
    left = datetime.combine(start - timedelta(days=1), time(12), now.tzinfo)
    while start <= end:
        right = datetime.combine(start, time(12), now.tzinfo)
        periods.append(
            {
                "date": start.isoformat(),
                "start": int(left.timestamp()),
                "end": int(right.timestamp()),
            }
        )
        left = right
        start += timedelta(days=1)
    return periods


def _encode_report(
    msg_id: int,
    payload: dict[str, Any],
    rows: dict[int, Interval],
    start: int,
    end: int,
) -> bytes:
    # REQ-CONSUMPTION-HISTORY: encode up to two years of immutable intervals
    # outside the event loop. Missing ticks stay implicit on the wire.
    payload["rows"] = [
        (r.start, r.seconds, r.wh, r.source, r.issued, r.short_w, r.seasonal_w, r.solar)
        for key in range(start, end, QUARTER)
        if (r := rows.get(key)) is not None
    ]
    return message_to_json_bytes(websocket_api.result_message(msg_id, payload))


@websocket_api.websocket_command(
    {
        vol.Required("type"): GET_COMMAND,
        vol.Required("entry_id"): _ENTRY,
        vol.Optional("start_date"): _DATE,
        vol.Optional("end_date"): _DATE,
        vol.Optional("days"): vol.In((1, 7, 30)),
        vol.Optional("preview_only"): bool,
    }
)
@websocket_api.async_response
async def websocket_get_consumption(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Keep the time, data and access rights of one report together."""
    access = _access(hass, connection, msg["entry_id"])
    if access is None:
        connection.send_error(msg["id"], websocket_api.ERR_UNAUTHORIZED, "Unauthorized")
        return
    coordinator, can_edit = access
    now = dt_util.now()
    if msg.get("preview_only"):
        # REQ-VUE-GENERAL: keep the overview independent of history size.
        if {"days", "start_date", "end_date"}.intersection(msg):
            connection.send_error(msg["id"], "invalid_format", "Unexpected period")
            return
        preview = coordinator.consumption_preview(now)
        connection.send_result(
            msg["id"],
            {
                "zone": str(now.tzinfo),
                "need": preview["need"],
                "solar": preview["solar"],
            },
        )
        return
    try:
        nights = _periods(now, msg)
    except ValueError, OverflowError:
        connection.send_error(msg["id"], "invalid_format", "Invalid dates")
        return
    store = coordinator.consumption
    history = store.history
    instant = now.timestamp()
    tick = quarter(instant) + QUARTER
    comparison = history.comparison(tick, instant)
    excluded: dict[str, list[str]] = {}
    for day, reason in comparison.excluded.items():
        excluded.setdefault(reason, []).append(day.isoformat())
    start = max(nights[0]["start"], retention_start(now))
    end = min(nights[-1]["end"], tick + QUARTER)
    first, last = _date_limits(now)
    payload = {
        "bounds": {"min": first.isoformat(), "max": last.isoformat()},
        "now": instant,
        "zone": str(now.tzinfo),
        "recording": store.recording,
        "planning": store.planning,
        "revision": store.revision,
        "error": store.error,
        "can_edit": can_edit,
        "has_history": bool(history.rows),
        "preview": coordinator.consumption_preview(now),
        "comparison": {
            "start": tick,
            "watts": comparison.watts,
            "used": [day.isoformat() for day in comparison.used],
            "excluded": excluded,
        },
        "nights": nights,
    }
    # For the usual one-night selection copy only the requested rows.
    snapshot = (
        {t: history.rows[t] for t in range(start, end, QUARTER) if t in history.rows}
        if len(nights) <= 30
        else history.rows.copy()
    )
    response = await hass.async_add_executor_job(
        _encode_report, msg["id"], payload, snapshot, start, end
    )
    if (
        _access(hass, connection, msg["entry_id"]) != access
        or store.revision != payload["revision"]
    ):
        connection.send_error(
            msg["id"], websocket_api.ERR_UNAUTHORIZED, "History changed"
        )
        return
    connection.send_message(response)


@websocket_api.websocket_command(
    {
        vol.Required("type"): CHANGE_COMMAND,
        vol.Required("entry_id"): _ENTRY,
        vol.Required("revision"): _ENTRY,
        vol.Required("action"): vol.In(("recording", "planning", "clear")),
        vol.Optional("enabled"): bool,
        vol.Optional("confirmed"): bool,
    }
)
@websocket_api.async_response
async def websocket_change_consumption(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    entry_id = msg["entry_id"]
    access = _access(hass, connection, entry_id)
    if access is None or not access[1]:
        connection.send_error(msg["id"], websocket_api.ERR_UNAUTHORIZED, "Unauthorized")
        return
    clear = msg["action"] == "clear"
    if clear != ("confirmed" in msg) or clear == ("enabled" in msg):
        connection.send_error(msg["id"], "invalid_format", "Invalid action")
        return
    try:
        await access[0].async_change_consumption(
            msg["revision"],
            msg["action"],
            msg.get("enabled", False),
            msg.get("confirmed", False),
        )
    except HomeAssistantError:
        connection.send_error(msg["id"], "failed", "Could not change history")
        return
    if _access(hass, connection, entry_id) != access:
        connection.send_error(msg["id"], websocket_api.ERR_UNAUTHORIZED, "Unauthorized")
        return
    connection.send_result(msg["id"])
