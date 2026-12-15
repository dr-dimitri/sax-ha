"""REQ-PV-FORECAST: optional Open-Meteo adapter for the SAX coordinator."""

from __future__ import annotations

import asyncio
import logging
from collections.abc import Callable, Mapping
from datetime import UTC, datetime, timedelta
from typing import Any

from aiohttp import ClientError, ClientTimeout
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_call_later
from homeassistant.util import dt as dt_util

from ..domain.pv_forecast import (
    HOUR,
    Forecast,
    Geometry,
    Intervals,
    Plant,
    Weather,
    day_bounds,
    number,
    weather_hours,
)

_LOGGER = logging.getLogger(__name__)
_URL = "https://api.open-meteo.com/v1/forecast"
_INTERVAL = timedelta(minutes=30)


def _weather(payload: Any, hours: tuple[datetime, ...]) -> Weather:
    if not isinstance(payload, dict) or payload.get("error"):
        raise ValueError("Invalid forecast response")
    hourly = payload.get("hourly")
    if not isinstance(hourly, dict):
        raise ValueError("Missing hourly weather")
    times = hourly.get("time")
    gti = hourly.get("global_tilted_irradiance")
    temperatures = hourly.get("temperature_2m")
    if (
        not isinstance(times, list)
        or times != [end.timestamp() for end in hours]
        or not isinstance(gti, list)
        or not isinstance(temperatures, list)
        or len(gti) != len(hours)
        or len(temperatures) != len(hours)
    ):
        raise ValueError("Incomplete weather series")
    points: list[tuple[float, float] | None] = []
    for raw_gti, raw_temp in zip(gti, temperatures, strict=True):
        try:
            irradiance, temperature = number(raw_gti), number(raw_temp)
        except ValueError, OverflowError:
            points.append(None)
        else:
            points.append((irradiance, temperature) if irradiance >= 0 else None)
    return tuple(points)


async def async_fetch_forecast(hass: HomeAssistant, plant: Plant) -> Forecast:
    """One bounded request per distinct tilt and azimuth, outside Modbus locks."""
    zone = await dt_util.async_get_time_zone(hass.config.time_zone)
    if zone is None:
        raise ValueError("Unknown time zone")
    hours = weather_hours(dt_util.utcnow(), zone)
    session = async_get_clientsession(hass)
    slots = asyncio.Semaphore(4)
    results: dict[Geometry, Weather] = {}

    async def fetch(geometry: Geometry) -> None:
        tilt, azimuth = geometry
        params = {
            "latitude": hass.config.latitude,
            "longitude": hass.config.longitude,
            "hourly": "global_tilted_irradiance,temperature_2m",
            "timezone": "UTC",
            "start_hour": hours[0].strftime("%Y-%m-%dT%H:%M"),
            "end_hour": hours[-1].strftime("%Y-%m-%dT%H:%M"),
            "timeformat": "unixtime",
            "tilt": tilt,
            "azimuth": azimuth,
        }
        async with (
            slots,
            session.get(
                _URL,
                params=params,
                timeout=ClientTimeout(total=20),
                allow_redirects=False,
            ) as response,
        ):
            response.raise_for_status()
            results[geometry] = _weather(await response.json(), hours)

    try:
        async with asyncio.TaskGroup() as group:
            for geometry in dict.fromkeys(roof.geometry for roof in plant.roofs):
                group.create_task(fetch(geometry))
    except* (ClientError, TimeoutError, ValueError, OSError) as exc:
        # Never log the request URL containing the household location.
        raise ValueError("Weather unavailable") from exc
    return Forecast.calculate(plant, hours[0] - HOUR, zone, results)


class InternalPvForecast:
    """Own only weather I/O. The existing charge worker owns all device actions."""

    def __init__(self, hass: HomeAssistant, notify: Callable[[], None]) -> None:
        self._hass = hass
        self._notify = notify
        self._plant: Plant | None = None
        self._revision = 0
        self._timer: Callable[[], None] | None = None
        self._tasks: set[asyncio.Task[None]] = set()
        self._forecast: Forecast | None = None
        self.fetched_at: datetime | None = None
        self._failed = False

    @callback
    def async_setup(self, config: Mapping[str, Any] | None) -> None:
        plant = Plant.parse(config) if config is not None else None
        if self._plant == plant:
            return
        self._revision += 1
        self._plant = plant
        self._forecast = self.fetched_at = None
        self._failed = False
        if self._timer:
            self._timer()
            self._timer = None
        for task in self._tasks:
            task.cancel()
        if plant:
            self._start()

    @callback
    def _start(self, _now: datetime | None = None) -> None:
        self._timer = None
        if self._plant is None:
            return
        task = self._hass.async_create_background_task(
            self._refresh(self._plant, self._revision),
            "sax_power PV forecast",
            eager_start=False,
        )
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)

    async def _refresh(self, plant: Plant, revision: int) -> None:
        started = dt_util.utcnow()
        try:
            forecast = await async_fetch_forecast(self._hass, plant)
        except ValueError, OverflowError, TimeoutError, OSError, ClientError:
            forecast = None
        if revision != self._revision:
            return
        if forecast is None and not self._failed:
            _LOGGER.warning("PV-Prognose nicht verfügbar. Neuer Abruf in 30 Minuten")
        self._failed = forecast is None
        self._forecast = forecast
        finished = dt_util.utcnow()
        self.fetched_at = finished if forecast else None
        delay = _INTERVAL
        if forecast:
            # REQ-PV-FORECAST: the two-day horizon needs a new tomorrow at
            # local midnight, even if an earlier HTTP request crossed it.
            midnight = day_bounds(started, forecast.zone)[1]
            delay = min(delay, max(timedelta(seconds=1), midnight - finished))
        self._timer = async_call_later(self._hass, delay, self._start)
        self._notify()

    def current(self, now: datetime) -> Forecast | None:
        if self.fetched_at and timedelta(0) <= now - self.fetched_at <= HOUR:
            return self._forecast
        return None

    @property
    def status(self) -> str:
        if self.current(dt_util.utcnow()):
            return "available"
        return "error" if self._failed or self.fetched_at else "waiting"

    def energy(self, *, remaining: bool) -> float | None:
        now = dt_util.utcnow()
        if (forecast := self.current(now)) is None:
            return None
        _, tomorrow, end = day_bounds(now, forecast.zone)
        if remaining:
            return forecast.energy(now, tomorrow)
        return forecast.energy(tomorrow, end)

    @property
    def tomorrow_status(self) -> str:
        if self.status == "available" and self.energy(remaining=False) is None:
            return "error"
        return self.status

    def intervals(self, now: datetime) -> Intervals:
        if (forecast := self.current(now)) is None:
            return ()
        return forecast.quarters(now.astimezone(UTC))

    async def async_shutdown(self) -> None:
        self.async_setup(None)
        await asyncio.gather(*self._tasks, return_exceptions=True)
