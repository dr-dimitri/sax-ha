"""REQ-PV-FORECAST: two local days using the pv-forecast-ha production model."""

from __future__ import annotations

import math
from collections.abc import Mapping
from dataclasses import dataclass
from datetime import UTC, datetime, time, timedelta, tzinfo
from typing import Any

HOUR = timedelta(hours=1)
QUARTER = HOUR / 4
type Geometry = tuple[float, float]
type Weather = tuple[tuple[float, float] | None, ...]
type Intervals = tuple[tuple[datetime, datetime, float], ...]


def number(value: object) -> float:
    if isinstance(value, bool) or not isinstance(value, int | float):
        raise ValueError("Expected number")
    if not math.isfinite(value):
        raise ValueError("Expected finite number")
    return float(value)


@dataclass(frozen=True, slots=True)
class Roof:
    name: str
    kwp: float
    azimuth: float
    tilt: float
    efficiency: float

    @property
    def geometry(self) -> Geometry:
        # Open-Meteo uses south as zero, the editor uses compass bearings.
        return self.tilt, self.azimuth - 180

    def power(self, irradiance: float, temperature: float) -> float:
        correction = max(0.0, 1 - 0.0035 * (temperature - 25))
        return self.kwp * irradiance / 1000 * correction * self.efficiency / 100


@dataclass(frozen=True, slots=True)
class Plant:
    roofs: tuple[Roof, ...]
    inverter_kw: float | None

    @classmethod
    def parse(cls, raw: Mapping[str, Any]) -> Plant:
        """Validate all surfaces together before activating a source."""
        if set(raw) != {"roofs", "inverter_kw"}:
            raise ValueError("Invalid plant")
        rows = raw["roofs"]
        if not isinstance(rows, list | tuple) or not 1 <= len(rows) <= 16:
            raise ValueError("Expected 1 to 16 roofs")
        roofs: list[Roof] = []
        for row in rows:
            if not isinstance(row, Mapping) or set(row) != {
                "name",
                "kwp",
                "azimuth",
                "tilt",
                "efficiency",
            }:
                raise ValueError("Invalid roof")
            name = row["name"]
            if not isinstance(name, str) or not 1 <= len(name.strip()) <= 64:
                raise ValueError("Invalid name")
            kwp, azimuth, tilt, efficiency = (
                number(row[key]) for key in ("kwp", "azimuth", "tilt", "efficiency")
            )
            if (
                not 0.001 <= kwp <= 10000
                or not 0 <= azimuth <= 360
                or not 0 <= tilt <= 90
                or not 0.001 <= efficiency <= 100
                or any(
                    roof.name.casefold() == name.strip().casefold() for roof in roofs
                )
            ):
                raise ValueError("Invalid roof parameters")
            roofs.append(Roof(name.strip(), kwp, azimuth % 360, tilt, efficiency))
        limit = raw["inverter_kw"]
        if limit is not None and not 0.001 <= number(limit) <= 160000:
            raise ValueError("Invalid AC limit")
        return cls(tuple(roofs), limit)


def day_bounds(now: datetime, zone: tzinfo) -> tuple[datetime, datetime, datetime]:
    today = now.astimezone(zone).date()
    start = datetime.combine(today, time.min, zone)
    return (
        start.astimezone(UTC),
        (start + timedelta(days=1)).astimezone(UTC),
        (start + timedelta(days=2)).astimezone(UTC),
    )


def weather_hours(now: datetime, zone: tzinfo) -> tuple[datetime, ...]:
    """GTI timestamps denote the END of each preceding UTC hour."""
    start, _, end = day_bounds(now, zone)
    cursor = start.replace(minute=0, second=0, microsecond=0)
    hours: list[datetime] = []
    while cursor < end:
        cursor += HOUR
        hours.append(cursor)
    return tuple(hours)


@dataclass(frozen=True, slots=True)
class Forecast:
    """Hourly mean AC power in kW. A gap must never become zero production."""

    start: datetime
    power: tuple[float | None, ...]
    zone: tzinfo

    @classmethod
    def calculate(
        cls,
        plant: Plant,
        start: datetime,
        zone: tzinfo,
        weather: Mapping[Geometry, Weather],
    ) -> Forecast:
        power: list[float | None] = []
        for values in zip(*(weather[r.geometry] for r in plant.roofs), strict=True):
            if None in values:
                power.append(None)
                continue
            total = math.fsum(
                roof.power(*point)
                for roof, point in zip(plant.roofs, values, strict=True)
                if point is not None
            )
            if not math.isfinite(total) or total < 0:
                raise ValueError("Invalid forecast")
            power.append(
                min(total, plant.inverter_kw)
                if plant.inverter_kw is not None
                else total
            )
        return cls(start, tuple(power), zone)

    def energy(self, start: datetime, end: datetime) -> float | None:
        """Clip boundary hours in UTC, including fractional offsets and DST days."""
        if (
            start < self.start
            or end > self.start + len(self.power) * HOUR
            or end <= start
        ):
            return None
        total = 0.0
        while start < end:
            index = (start - self.start) // HOUR
            kw = self.power[index]
            if kw is None:
                return None
            right = min(end, self.start + (index + 1) * HOUR)
            total += kw * ((right - start) / HOUR)
            start = right
        return total

    def quarters(self, now: datetime) -> Intervals:
        """REQ-BRIDGE-CHARGE: only a complete future window may authorize a plan."""
        _, _, end = day_bounds(now, self.zone)
        left = now.replace(minute=now.minute // 15 * 15, second=0, microsecond=0)
        if left < now:
            left += QUARTER
        end = min(end, now + 26 * HOUR)
        rows: list[tuple[datetime, datetime, float]] = []
        while left + QUARTER <= end:
            value = self.energy(left, left + QUARTER)
            if value is None:
                return ()
            rows.append((left, left + QUARTER, value * 4000))
            left += QUARTER
        return tuple(rows)

    def summary(self, now: datetime) -> dict[str, Any]:
        start, tomorrow, end = day_bounds(now, self.zone)
        index = (now - self.start) // HOUR
        return {
            "today": self.energy(start, tomorrow),
            "remaining": self.energy(now, tomorrow),
            "tomorrow": self.energy(tomorrow, end),
            "now_kw": self.power[index] if 0 <= index < len(self.power) else None,
            "next_hour": self.energy(now, now + HOUR),
            "days": [start.isoformat(), tomorrow.isoformat(), end.isoformat()],
            "hours": [
                {"start": (self.start + i * HOUR).isoformat(), "kw": kw}
                for i, kw in enumerate(self.power)
            ],
        }
