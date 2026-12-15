"""Private, device-scoped consumption data over the actual HA socket."""

from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator
from datetime import datetime
from pathlib import Path
from typing import Any
from unittest.mock import MagicMock, patch
from zoneinfo import ZoneInfo

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from custom_components.sax_power.const import DATA_COORDINATOR, DOMAIN
from custom_components.sax_power.coordinator import SaxPowerCoordinator
from custom_components.sax_power.dashboard_api import async_register_dashboard_api
from custom_components.sax_power.dashboard_consumption import (
    CHANGE_COMMAND,
    GET_COMMAND,
    _periods,
)
from tests.ha import (
    MockConfigEntry,
    MockHAClientWebSocket,
    MockUser,
    WebSocketGenerator,
)


@pytest.fixture
async def meter(
    hass: HomeAssistant, tmp_path: Path
) -> AsyncIterator[SaxPowerCoordinator]:
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    coordinator = SaxPowerCoordinator(hass, MagicMock(), 64, 100, 10, entry.entry_id)
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = {DATA_COORDINATOR: coordinator}
    async_register_dashboard_api(hass)
    for key in (
        "smartmeter_power",
        "charge_power",
        "discharge_power",
        "soc",
        "battery_capacity",
        "bridge_charge_plan",
        "bridge_charge_enabled",
    ):
        er.async_get(hass).async_get_or_create(
            "switch" if key.endswith("enabled") else "sensor",
            DOMAIN,
            f"{entry.entry_id}_{key}",
            config_entry=entry,
            suggested_object_id=f"renamed_{key}",
        )
    with patch(
        "custom_components.sax_power.infrastructure.consumption_store.archive_path",
        return_value=tmp_path / "store",
    ):
        await coordinator.consumption.async_load()
        yield coordinator
        await coordinator.async_shutdown(reset_device=False)


async def _call(
    client: MockHAClientWebSocket, meter: SaxPowerCoordinator, **params: Any
) -> dict[str, Any]:
    await client.send_json_auto_id(
        {
            "type": CHANGE_COMMAND if "action" in params else GET_COMMAND,
            "entry_id": meter.entry_id,
            **params,
        }
    )
    return await client.receive_json()


async def test_history_does_not_wait_for_device(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, meter: SaxPowerCoordinator
) -> None:
    client = await hass_ws_client(hass)
    async with meter._charge_control_lock, asyncio.timeout(3):
        data = (await _call(client, meter, days=7))["result"]
        assert len(data["nights"]) == 7 and not data["recording"]
        assert data["can_edit"] and not data["rows"]
        revision = data["revision"]
        assert (
            await _call(
                client, meter, action="recording", enabled=True, revision=revision
            )
        )["success"]
        assert not (
            await _call(
                client, meter, action="planning", enabled=True, revision=revision
            )
        )["success"]
        revision = (await _call(client, meter))["result"]["revision"]
        assert (
            await _call(
                client, meter, action="planning", enabled=True, revision=revision
            )
        )["success"]
        assert not (
            await _call(
                client,
                meter,
                action="clear",
                confirmed=False,
                revision=meter.consumption.revision,
            )
        )["success"]
        assert (
            await _call(
                client,
                meter,
                action="clear",
                confirmed=True,
                revision=meter.consumption.revision,
            )
        )["success"]
        assert not (await _call(client, meter, start_date="2026-03-01"))["success"]
        assert not (await _call(client, meter, entry_id="different"))["success"]
        assert not meter.client.mock_calls


async def test_overview_reads_only_the_consumption_forecast(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, meter: SaxPowerCoordinator
) -> None:
    client = await hass_ws_client(hass)
    with patch.object(
        meter, "consumption_preview", return_value={"need": 2.49, "solar": 1794723300}
    ) as preview:
        async with meter._charge_control_lock, asyncio.timeout(3):
            data = (await _call(client, meter, preview_only=True))["result"]
        assert data == {
            "zone": str(preview.call_args.args[0].tzinfo),
            "need": 2.49,
            "solar": 1794723300,
        }
        for period in ({"days": 1}, {"start_date": "2026-03-01"}):
            reply = await _call(client, meter, preview_only=True, **period)
            assert reply["error"]["code"] == "invalid_format"
        preview.assert_called_once()
    assert not meter.client.mock_calls


async def test_history_requires_source_permissions(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    meter: SaxPowerCoordinator,
    hass_read_only_user: MockUser,
    hass_read_only_access_token: str,
) -> None:
    client = await hass_ws_client(hass, access_token=hass_read_only_access_token)
    data = (await _call(client, meter))["result"]
    assert not data["can_edit"]
    assert not (
        await _call(
            client, meter, action="recording", enabled=True, revision=data["revision"]
        )
    )["success"]
    hass_read_only_user.mock_policy({"entities": {}})
    assert (await _call(client, meter))["error"]["code"] == "unauthorized"
    denied = await _call(client, meter, preview_only=True)
    assert denied["error"]["code"] == "unauthorized"
    assert not meter.consumption.recording


@pytest.mark.parametrize(("day", "hours"), [("2026-03-29", 23), ("2026-10-25", 25)])
def test_reporting_days_are_real_local_nights(day: str, hours: int) -> None:
    now = datetime(2026, 12, 1, tzinfo=ZoneInfo("Europe/Berlin"))
    period = _periods(now, {"start_date": day, "end_date": day})[0]
    assert period["end"] - period["start"] == hours * 3600
