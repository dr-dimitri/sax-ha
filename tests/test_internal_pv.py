"""REQ-PV-FORECAST: local horizons, Open-Meteo conventions and source changes."""

from __future__ import annotations

import asyncio
from datetime import UTC, datetime, timedelta
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch
from zoneinfo import ZoneInfo

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.sax_power.application.tariff_profiles import (
    bridge_configuration_error,
    options_for_tariff,
)
from custom_components.sax_power.const import (
    CONF_BRIDGE_CHARGE_ENABLED,
    CONF_INTERNAL_PV_FORECAST,
    CONF_PV_FORECAST_SENSOR,
    CONF_PV_PLANT,
    DOMAIN,
)
from custom_components.sax_power.coordinator import SaxPowerCoordinator
from custom_components.sax_power.dashboard_pv import GET, SAVE
from custom_components.sax_power.domain.pv_forecast import (
    HOUR,
    Forecast,
    Plant,
    day_bounds,
    weather_hours,
)
from custom_components.sax_power.infrastructure.internal_pv import (
    InternalPvForecast,
    async_fetch_forecast,
)
from custom_components.sax_power.sensor import (
    SENSOR_DESCRIPTIONS,
    SaxPowerChargingForecastSensor,
)
from tests.ha import MockConfigEntry, WebSocketGenerator, async_fire_time_changed

from .test_dashboard_tariff_response import _prepare
from .test_month_switch_response import coordinator as coordinator

MODULE = "custom_components.sax_power.infrastructure.internal_pv"
ROOF = {"name": "Süd", "kwp": 5, "azimuth": 180, "tilt": 32, "efficiency": 90}
PLANT = {"roofs": [ROOF], "inverter_kw": None}
START = datetime(2026, 9, 14, tzinfo=UTC)
SOURCES = {"tomorrow": "sensor.pv", "remaining": "sensor.rest", "bridge": None}


@pytest.mark.parametrize(("day", "hours"), [("2026-03-29", 23), ("2026-10-25", 25)])
def test_local_days_and_complete_future_quarters(day: str, hours: int) -> None:
    zone = ZoneInfo("Europe/Berlin")
    now = datetime.fromisoformat(day).replace(tzinfo=UTC)
    start, tomorrow, end = day_bounds(now, zone)
    times = weather_hours(now, zone)
    assert len(times) == hours + 24 and times[-1] == end
    forecast = Forecast(start, (1.0,) * len(times), zone)
    assert forecast.energy(start, tomorrow) == hours
    assert forecast.energy(tomorrow, end) == 24
    assert forecast.energy(start, end + HOUR) is None
    rows = forecast.quarters(now + timedelta(minutes=3))
    assert rows[0] == (now + HOUR / 4, now + HOUR / 2, 1000)
    assert rows[-1][1] == now + 26 * HOUR


def test_partial_local_hour_and_missing_values_are_not_zero() -> None:
    zone = ZoneInfo("Asia/Kathmandu")
    hours = weather_hours(START, zone)
    assert len(hours) == 49
    start, tomorrow, end = day_bounds(START, zone)
    data = Forecast(hours[0] - HOUR, (None,) + (0.0,) * 47 + (4.0,), zone)
    assert data.energy(start, tomorrow) is None
    assert data.energy(START, tomorrow) == 0
    assert data.energy(tomorrow, end) == 1
    assert data.summary(tomorrow)["tomorrow"] is None
    assert data.quarters(tomorrow) == ()


@pytest.mark.parametrize(
    "bad",
    [
        {"kwp": 0},
        {"kwp": True},
        {"tilt": 91},
        {"azimuth": -1},
        {"name": " "},
        {"efficiency": 101},
        {"kwp": float("inf")},
        {"tilt": float("nan")},
    ],
)
def test_bad_roof_rejected(bad: dict[str, Any]) -> None:
    with pytest.raises(ValueError):
        Plant.parse({**PLANT, "roofs": [{**ROOF, **bad}]})


async def test_open_meteo_weather_is_shared_and_clipped(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to(START)
    await hass.config.async_set_time_zone("UTC")
    plant = Plant.parse(
        {
            "roofs": [
                ROOF,
                {**ROOF, "name": "Garage", "kwp": 1},
                {**ROOF, "name": "Ost", "azimuth": 90, "kwp": 2},
            ],
            "inverter_kw": 5,
        }
    )
    session = MagicMock()
    response = session.get.return_value.__aenter__.return_value
    payload = {
        "hourly": {
            "time": [(START + i * HOUR).timestamp() for i in range(1, 49)],
            "global_tilted_irradiance": [500, 1000, 0, None] + [0] * 44,
            "temperature_2m": [15] * 48,
        }
    }
    response.raise_for_status = MagicMock()
    response.json = AsyncMock(return_value=payload)
    with patch(f"{MODULE}.async_get_clientsession", return_value=session):
        forecast = await async_fetch_forecast(hass, plant)
        assert session.get.call_count == 2
        params = [call.kwargs["params"] for call in session.get.call_args_list]
        assert [p["azimuth"] for p in params] == [0, -90]
        assert params[0]["start_hour"] == "2026-09-14T01:00"
        assert params[0]["end_hour"] == "2026-09-16T00:00"
        assert forecast.power[0] == pytest.approx(8 * 0.5 * 1.035 * 0.9)
        assert forecast.power[1:4] == (5, 0, None)
        assert forecast.quarters(START) == ()
        assert forecast.energy(START + 4 * HOUR, START + 48 * HOUR) == 0
        payload["hourly"]["time"].pop()
        with pytest.raises(ValueError):
            await async_fetch_forecast(hass, plant)


async def test_failures_expire_data_and_retry_and_shutdown_stops_refresh(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    freezer.move_to(START)
    forecast = Forecast(START, (1.0,) * 48, UTC)
    source = InternalPvForecast(hass, MagicMock())
    with patch(
        f"{MODULE}.async_fetch_forecast", side_effect=[forecast, TimeoutError, forecast]
    ) as fetch:
        source.async_setup(PLANT)
        await hass.async_block_till_done(wait_background_tasks=True)
        assert source.energy(remaining=True) == 24
        assert source.current(START - HOUR) is None
        assert source.current(START + HOUR + timedelta(seconds=1)) is None
        source.async_setup(PLANT)
        for minutes, status in [(29, "available"), (30, "error"), (60, "available")]:
            freezer.move_to(START + timedelta(minutes=minutes))
            async_fire_time_changed(hass, dt_util.utcnow())
            await hass.async_block_till_done(wait_background_tasks=True)
            assert source.status == status
            assert source.energy(remaining=False) == (None if minutes == 30 else 24)
        await source.async_shutdown()
        freezer.move_to(START + 2 * HOUR)
        async_fire_time_changed(hass, dt_util.utcnow())
        await hass.async_block_till_done(wait_background_tasks=True)
        assert fetch.await_count == 3


async def test_local_midnight_refreshes_tomorrow_before_next_regular_update(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    zone = ZoneInfo("Europe/Berlin")
    midnight = datetime(2026, 3, 28, 23, tzinfo=UTC)
    freezer.move_to(midnight - timedelta(minutes=5))
    source = InternalPvForecast(hass, MagicMock())
    with patch(
        f"{MODULE}.async_fetch_forecast",
        side_effect=[
            Forecast(midnight - 24 * HOUR, (1.0,) * 47, zone),
            Forecast(midnight, (1.0,) * 23 + (2.0,) * 24, zone),
        ],
    ) as fetch:
        source.async_setup(PLANT)
        await hass.async_block_till_done(wait_background_tasks=True)
        assert source.energy(remaining=False) == 23
        freezer.move_to(midnight)
        async_fire_time_changed(hass, midnight)
        await hass.async_block_till_done(wait_background_tasks=True)
        assert fetch.await_count == 2
        assert source.energy(remaining=True) == 23
        assert source.energy(remaining=False) == 48
        assert source.intervals(midnight)
        await source.async_shutdown()


async def _request(
    client: Any, entry: MockConfigEntry, **values: Any
) -> dict[str, Any]:
    await client.send_json_auto_id(
        {"type": SAVE if values else GET, "entry_id": entry.entry_id, **values}
    )
    return await client.receive_json()


async def test_atomic_switch_uses_one_forecast_for_both_tariffs_and_pause(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    coordinator: SaxPowerCoordinator,
    freezer: FrozenDateTimeFactory,
) -> None:
    entry = _prepare(hass, coordinator, "dynamic")
    client = await hass_ws_client(hass)
    freezer.move_to(START + 12.5 * HOUR)
    hass.states.async_set("sensor.pv", "12000", {"unit_of_measurement": "Wh"})
    hass.states.async_set("sensor.rest", "5", {"unit_of_measurement": "kWh"})
    planner = coordinator.price_planner
    forecast = Forecast(START, (2.0,) * 24 + (1.0,) * 24, UTC)
    with (
        patch(f"{MODULE}.async_fetch_forecast", return_value=forecast) as fetch,
        patch.object(coordinator, "_async_enforce_grid_charge_locked") as worker,
    ):
        first = (await _request(client, entry))["result"]
        external = (
            await _request(
                client,
                entry,
                revision=first["revision"],
                internal=False,
                external=SOURCES,
            )
        )["result"]
        assert external["forecast"] == {"tomorrow": 12, "remaining": 5}
        hass.states.async_set("sensor.pv", "-1", {"unit_of_measurement": "kWh"})
        assert (await _request(client, entry))["result"]["forecast"]["tomorrow"] is None
        hass.states.async_set("sensor.pv", "12", {"unit_of_measurement": "kWh"})
        fetch.assert_not_awaited()
        await hass.async_block_till_done(wait_background_tasks=True)
        worker.reset_mock()
        async with coordinator._charge_control_lock:
            result = await asyncio.wait_for(
                _request(
                    client,
                    entry,
                    revision=external["revision"],
                    internal=True,
                    plant=PLANT,
                ),
                0.3,
            )
            assert result["success"], result
            assert result["result"]["status"] == "waiting"
            await asyncio.gather(*coordinator.internal_pv._tasks)
            assert planner.forecast_kwh() == 24
            assert planner.grid_serving_forecast_kwh() == 23
            assert planner.pv_forecast_entity_id is None
            assert coordinator.pv_forecast_reading.source_entity_id is None
            assert (
                coordinator._pv_bridge_forecast.pv_start(dt_util.utcnow(), 1800)
                == dt_util.utcnow()
            )
            assert (
                coordinator._pv_bridge_forecast.pv_start(dt_util.utcnow(), 2100) is None
            )
            assert coordinator._grid_serving_forecast_kwh == 23
            sensor = SaxPowerChargingForecastSensor(
                coordinator,
                entry.entry_id,
                next(d for d in SENSOR_DESCRIPTIONS if d.key == "charging_pv_forecast"),
            )
            assert sensor.native_value == 24
            assert sensor.extra_state_attributes["internal_pv"]
            current = (await _request(client, entry))["result"]
            assert current["forecast"]["remaining"] == 23
            assert current["forecast"]["tomorrow"] == 24
            assert current["external"] == SOURCES
            assert "latitude" not in str(current)
            stale = await _request(
                client,
                entry,
                revision=external["revision"],
                internal=False,
                external=SOURCES,
            )
            assert stale["error"]["code"] == "conflict"
            assert entry.options[CONF_INTERNAL_PV_FORECAST]
            saved = dict(entry.options)
            back = await _request(
                client,
                entry,
                revision=current["revision"],
                internal=False,
                external=current["external"],
            )
            assert back["success"]
            assert back["result"]["plant"] == PLANT
            assert planner.forecast_kwh() == 12
            assert planner.grid_serving_forecast_kwh() == 5
            assert not coordinator._pv_bridge_forecast.intervals(dt_util.utcnow())
            worker.assert_not_awaited()
        await hass.async_block_till_done(wait_background_tasks=True)
        worker.assert_awaited_once()
        fetch.assert_awaited_once()
        assert saved[CONF_PV_PLANT] == PLANT
        coordinator.options = options_for_tariff(saved, "time_of_use")
        coordinator.async_setup_pv()
        await hass.async_block_till_done(wait_background_tasks=True)
        assert fetch.await_count == 2
        assert coordinator.price_planner.internal_pv_enabled
        assert (
            bridge_configuration_error(
                {**coordinator.options, CONF_BRIDGE_CHARGE_ENABLED: True}
            )
            is None
        )


async def test_invalid_source_shutdown_and_read_only_are_atomic(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    coordinator: SaxPowerCoordinator,
    entity_registry: er.EntityRegistry,
    hass_read_only_access_token: str,
) -> None:
    entry = _prepare(hass, coordinator, "time_of_use")
    client = await hass_ws_client(hass)
    reader = await hass_ws_client(hass, access_token=hass_read_only_access_token)
    assert (await _request(reader, entry))["error"]["code"] == "forbidden"
    for key in ("charging_pv_forecast", "grid_serving_forecast"):
        entity_registry.async_get_or_create(
            "sensor", DOMAIN, f"{entry.entry_id}_{key}", config_entry=entry
        )
    readonly = (await _request(reader, entry))["result"]
    assert not readonly["can_edit"] and "plant" not in readonly
    revision = readonly["revision"]
    assert (
        await _request(reader, entry, revision=revision, internal=True, plant=PLANT)
    )["error"]["code"] == "forbidden"
    hass.states.async_set("sensor.w", "42", {"unit_of_measurement": "W"})
    hass.states.async_set("sensor.pv", "12", {"unit_of_measurement": "kWh"})
    before = dict(entry.options)
    for payload, code in [
        ({"internal": True, "plant": {**PLANT, "roofs": []}}, "invalid_plant"),
        ({"internal": True, "plant": PLANT, "external": SOURCES}, "invalid_source"),
        (
            {"internal": False, "external": {**SOURCES, "remaining": "sensor.w"}},
            "invalid_unit",
        ),
        (
            {
                "internal": False,
                "external": {**SOURCES, "remaining": None, "bridge": "sensor.pv"},
            },
            "invalid_bridge",
        ),
    ]:
        response = await _request(client, entry, revision=revision, **payload)
        assert response["error"]["code"] == code
        assert dict(entry.options) == before == coordinator.options
    coordinator._shutdown_started = True
    result = await _request(
        client, entry, revision=revision, internal=True, plant=PLANT
    )
    assert result["error"]["code"] == "unavailable"
    assert dict(entry.options) == before == coordinator.options
    assert not coordinator.internal_pv._tasks


async def test_bridge_requires_time_series_when_returning_to_external(
    hass: HomeAssistant,
    hass_ws_client: WebSocketGenerator,
    coordinator: SaxPowerCoordinator,
    entity_registry: er.EntityRegistry,
) -> None:
    entry = _prepare(hass, coordinator, "time_of_use")
    options = {
        **entry.options,
        CONF_BRIDGE_CHARGE_ENABLED: True,
        CONF_INTERNAL_PV_FORECAST: True,
        CONF_PV_PLANT: PLANT,
    }
    hass.config_entries.async_update_entry(entry, options=options)
    coordinator.options = options
    client = await hass_ws_client(hass)
    revision = (await _request(client, entry))["result"]["revision"]
    sources = dict.fromkeys(SOURCES)
    result = await _request(
        client, entry, revision=revision, internal=False, external=sources
    )
    assert result["error"]["code"] == "bridge_pv_start_required"
    assert entry.options == options
    pv = MockConfigEntry(domain="pv_forecast")
    pv.add_to_hass(hass)
    entity = entity_registry.async_get_or_create(
        "sensor",
        "pv_forecast",
        "pv_tomorrow",
        config_entry=pv,
        unit_of_measurement="kWh",
    )
    sources["bridge"] = entity.entity_id
    result = await _request(
        client, entry, revision=revision, internal=False, external=sources
    )
    assert result["success"], result
    assert entry.options[CONF_PV_FORECAST_SENSOR] == entity.entity_id
    assert options_for_tariff(entry.options, "dynamic")[CONF_PV_FORECAST_SENSOR] is None


async def test_options_preserve_both_inactive_sources_and_allow_internal_bridge(
    hass: HomeAssistant,
) -> None:
    options = {
        CONF_INTERNAL_PV_FORECAST: True,
        CONF_PV_PLANT: PLANT,
        "economics_tariff_type": "time_of_use",
        CONF_PV_FORECAST_SENSOR: "sensor.start",
        "grid_serving_pv_forecast_sensor": "sensor.remaining",
    }
    entry = MockConfigEntry(domain=DOMAIN, options=options)
    entry.add_to_hass(hass)
    form = await hass.config_entries.options.async_init(entry.entry_id)
    assert CONF_PV_FORECAST_SENSOR not in form["data_schema"].schema
    assert "grid_serving_pv_forecast_sensor" not in form["data_schema"].schema
    await hass.config_entries.options.async_configure(
        form["flow_id"],
        {
            "economics_tariff_type": "time_of_use",
            CONF_BRIDGE_CHARGE_ENABLED: True,
        },
    )
    for key, value in options.items():
        assert entry.options[key] == value
    assert entry.options[CONF_BRIDGE_CHARGE_ENABLED]
    assert not options_for_tariff(entry.options, "dynamic").get(CONF_PV_FORECAST_SENSOR)


async def test_late_weather_result_cannot_replace_new_roof_or_restart_timer(
    hass: HomeAssistant,
) -> None:
    entered = asyncio.Event()
    release = asyncio.Event()

    async def weather(_hass: HomeAssistant, plant: Plant) -> Forecast:
        if plant.roofs[0].kwp == 5:
            entered.set()
            try:
                await release.wait()
            except asyncio.CancelledError:
                await release.wait()
        return Forecast(START, (plant.roofs[0].kwp,) * 48, UTC)

    updates = MagicMock()
    source = InternalPvForecast(hass, updates)
    with patch(f"{MODULE}.async_fetch_forecast", side_effect=weather):
        source.async_setup(PLANT)
        await entered.wait()
        source.async_setup({**PLANT, "roofs": [{**ROOF, "kwp": 9}]})
        release.set()
        await hass.async_block_till_done(wait_background_tasks=True)
        updates.assert_called_once()
        assert source.current(dt_util.utcnow()).power[0] == 9
        await source.async_shutdown()
        assert source._timer is None
