"""Seasonal forecasts and their evidence (REQ-CONSUMPTION-HISTORY)."""

from __future__ import annotations

from dataclasses import replace
from datetime import UTC, datetime, timedelta
from pathlib import Path
from unittest.mock import patch
from zoneinfo import ZoneInfo

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError

from custom_components.sax_power.application.bridge_inputs import residual_demand
from custom_components.sax_power.domain.bridge_charge import (
    ChargeWindow,
    plan_bridge_charge,
)
from custom_components.sax_power.domain.consumption import (
    History,
    Interval,
    LoadProfile,
    compare,
    retention_start,
)
from custom_components.sax_power.infrastructure.consumption_store import (
    ConsumptionStore,
)

ZONE = ZoneInfo("Europe/Berlin")
NOW = datetime(2026, 11, 15, 6, 30, tzinfo=ZONE)
TICK = int(NOW.timestamp())
STORE = "custom_components.sax_power.infrastructure.consumption_store"


def _row(at: datetime, watts: float = 600, seconds: int = 900) -> Interval:
    return Interval(int(at.timestamp()), seconds, watts * seconds / 3600, "battery")


def test_only_same_season_clock_and_week_part_count() -> None:
    rows = [_row(NOW.replace(day=d)) for d in (1, 7, 8, 14)]
    rows.append(_row(NOW.replace(year=2025)))
    rows.extend(_row(NOW.replace(month=9, day=d), 200) for d in range(1, 30))
    peak = _row(NOW.replace(day=13), 4900)
    rows.extend(
        [peak, _row(NOW - timedelta(minutes=15)), _row(NOW), _row(NOW.replace(day=21))]
    )
    result = compare(rows, NOW, TICK)
    assert len(result.used) == 5
    assert result.watts == 600
    assert result.watts / 4000 == pytest.approx(0.15)
    assert result.excluded[NOW.replace(day=13).date()] == "weekday"
    assert result.excluded[NOW.replace(month=9).date()] == "season"
    assert compare(rows[5:], NOW, TICK).watts is None
    assert compare([replace(row, wh=0) for row in rows], NOW, TICK).watts == 0
    assert (
        compare([*rows[:4], _row(NOW.replace(year=2025), 5000)], NOW, TICK).watts == 600
    )


def test_year_boundary_leap_and_minimum_coverage() -> None:
    target = datetime(2027, 1, 4, 5, tzinfo=ZONE)
    dates = [target - timedelta(days=d) for d in (7, 14, 21, 22)]
    rows = [_row(day, 400, 720) for day in dates]
    assert compare(rows, target, target.timestamp()).watts == pytest.approx(400)
    assert (
        compare(
            [replace(rows[0], seconds=719), *rows[1:]], target, target.timestamp()
        ).watts
        is None
    )
    leap = datetime(2028, 2, 29, 5, tzinfo=ZONE)
    result = compare(
        [_row(leap.replace(year=2027, day=d)) for d in (23, 24, 25)],
        leap,
        leap.timestamp(),
    )
    assert result.watts == 600
    assert (
        datetime.fromtimestamp(retention_start(leap), ZONE).date().isoformat()
        == "2026-02-28"
    )


def test_repeated_hour_is_one_day_and_no_future_values() -> None:
    fall = datetime(2026, 10, 25, 2, 15, tzinfo=ZONE)
    target = fall + timedelta(days=7)
    rows = [
        _row(fall, 200),
        _row(fall.replace(fold=1), 1000),
        _row(fall - timedelta(days=1)),
    ]
    assert compare(rows, target, target.timestamp()).watts is None
    rows.append(_row(fall + timedelta(days=6)))
    result = compare(rows, target, target.timestamp())
    assert len(result.used) == 3 and result.watts == 600
    assert compare(rows, target, rows[-1].start + 899).watts is None


def test_gaps_and_frozen_forecasts() -> None:
    history = History(ZONE, [])
    history.observe(TICK - 2, 600, "battery", 5)
    history.predict(TICK - 2, 450, None)
    history.predict(TICK - 1, 500, TICK + 900)
    history.observe(TICK + 2, 900, "meter", 5)
    history.predict(TICK + 2, 700, None)
    assert history.rows[TICK - 900].seconds == 2
    assert history.rows[TICK].seconds == 2
    assert history.rows[TICK].short_w == 500
    assert history.rows[TICK].issued == TICK - 1
    assert history.rows[TICK].solar == TICK + 900
    history.observe(TICK + 4, 0, "meter", 5)
    history.observe(TICK + 12, 0, "meter", 5)
    history.interrupt()
    history.observe(TICK + 13, 0, "meter", 5)
    assert history.rows[TICK].seconds == 4
    assert history.rows[TICK].wh == pytest.approx(3000 / 3600)
    assert history.rows[TICK].source == "mixed"


def test_time_reversal_cannot_repeat_an_observation() -> None:
    history = History(ZONE, [])
    for offset in (0, 3, 1, 3, 4):
        history.observe(TICK + offset, 600, "battery", 5)
    assert history.rows[TICK].seconds == 4


@pytest.mark.parametrize(
    ("soc", "storage", "meter", "expected"),
    [
        (0, -600, 900, (300, "meter")),
        (0, 0, -300, (0, "meter")),
        (20, -600, 300, None),
        (20, 0, 500, None),
        (20, 0, 0, (0, "battery")),
        (20, 500, 0, (500, "battery")),
        (20, None, 0, None),
        (20, 500, float("nan"), None),
    ],
)
def test_load_quality(
    soc: int, storage: int | None, meter: float, expected: tuple[int, str] | None
) -> None:
    data = {"soc": soc, "storage_power_active": storage, "smartmeter_power": meter}
    assert residual_demand(data, free=True) == expected
    assert residual_demand(data, free=False) is None


def test_morning_peak_delays_solar_start_and_changes_energy() -> None:
    now = NOW.astimezone(UTC) + timedelta(minutes=5)
    powers = (300, 1200, 1000, 600, 500)
    history = History(
        ZONE,
        [
            _row(NOW.replace(day=day) + timedelta(minutes=i * 15), watts)
            for day in (7, 8, 14)
            for i, watts in enumerate(powers)
        ],
    )
    base = NOW.astimezone(UTC)
    pv = tuple(
        (
            base + timedelta(minutes=i * 15),
            base + timedelta(minutes=(i + 1) * 15),
            700.0,
        )
        for i in range(1, 5)
    )
    profile, solar = history.forecast(now, pv)
    assert profile is not None
    assert solar == base + timedelta(minutes=45)
    assert profile.solar_start(now, pv) == solar
    assert profile.energy(now, solar) == pytest.approx(600)
    assert profile.solar_start(now, ()) is None
    plan = plan_bridge_charge(
        now=now,
        pv_start=solar,
        average_discharge_w=300,
        capacity_wh=10000,
        soc=11,
        min_soc=10,
        max_soc=80,
        charge_power_w=2000,
        windows=[ChargeWindow(now, solar)],
        minimum_charge_energy_wh=0,
        profile=profile,
    )
    assert plan.required_energy_wh == pytest.approx(500)
    assert plan.discharge_until == base + timedelta(minutes=17.5)
    assert plan.start is not None and plan.end is not None
    assert plan.charge_energy_wh + profile.energy(
        plan.start, plan.end
    ) == pytest.approx(500)
    assert plan.end <= solar
    assert plan.missing_energy_wh == 0
    assert History(ZONE, []).forecast(now, pv) == (None, None)
    # Missing history after both qualifying quarters is immaterial.
    delay = timedelta(hours=1)
    shifted = tuple((left + delay, right + delay, w) for left, right, w in pv)
    assert history.forecast(now, pv + shifted) == (profile, solar)
    assert profile.solar_start(now, shifted, 800) is None
    assert profile.solar_start(now, shifted, 300) == shifted[0][0]


def test_short_window_and_headroom_are_solved_together() -> None:
    """Waiting for all of the desired energy would waste part of the window."""
    origin = NOW.astimezone(UTC)
    window = ChargeWindow(origin + timedelta(hours=1), origin + timedelta(hours=2))
    plan = plan_bridge_charge(
        now=origin + timedelta(seconds=123),
        pv_start=origin + timedelta(minutes=330),
        average_discharge_w=400,
        capacity_wh=5000,
        soc=49,
        min_soc=0,
        max_soc=61,
        charge_power_w=1800,
        soc_buffer=10,
        minimum_charge_energy_wh=1000,
        windows=[window],
        profile=LoadProfile(TICK, (1000,) * 21 + (1200,)),
    )
    assert plan.start is not None and window.start < plan.start < window.end
    assert plan.end == window.end
    assert plan.target_soc == pytest.approx(61)
    assert plan.missing_energy_wh == pytest.approx(1000)


async def test_history_switches_restart_delete_and_isolation(
    hass: HomeAssistant, tmp_path: Path
) -> None:
    with (
        patch(f"{STORE}.archive_path", side_effect=lambda _, key: tmp_path / key),
        patch(f"{STORE}.dt_util.now", return_value=NOW),
    ):
        store = ConsumptionStore(hass, "one")
        await store.async_load()
        assert not store.recording and not store.planning
        with pytest.raises(HomeAssistantError):
            await store.async_change(store.revision, "planning", True, False)
        old = store.revision
        await store.async_change(old, "recording", True, False)
        with pytest.raises(HomeAssistantError):
            await store.async_change(old, "planning", True, False)
        await store.async_change(store.revision, "planning", True, False)
        store.history.observe(TICK - 2, 500, "battery", 5)
        store.history.observe(TICK, 500, "battery", 5)
        store.history.predict(TICK - 1, 400, None)
        store.updated(NOW)
        await store.async_shutdown()
        restored = ConsumptionStore(hass, "one")
        await restored.async_load()
        assert restored.recording and restored.planning
        assert restored.history.rows == store.history.rows
        assert restored.history.rows[TICK].short_w == 400
        other = ConsumptionStore(hass, "two")
        await other.async_load()
        assert not other.history.rows and not other.recording
        await restored.async_change(restored.revision, "recording", False, False)
        assert not restored.planning and restored.history.rows
        with pytest.raises(HomeAssistantError):
            await restored.async_change(restored.revision, "clear", False, False)
        with (
            patch(f"{STORE}._save", side_effect=OSError),
            pytest.raises(HomeAssistantError),
        ):
            await restored.async_change(restored.revision, "clear", False, True)
        assert restored.history.rows and restored.error
        await restored.async_change(restored.revision, "clear", False, True)
        assert not restored.history.rows
        again = ConsumptionStore(hass, "one")
        await again.async_load()
        assert not again.recording and not again.history.rows
        await again.async_shutdown()
        await restored.async_shutdown()
        await other.async_shutdown()


async def test_retention_and_invalid_saved_observation(
    hass: HomeAssistant, tmp_path: Path
) -> None:
    with (
        patch(f"{STORE}.archive_path", return_value=tmp_path / "history"),
        patch(f"{STORE}.dt_util.now", return_value=NOW) as clock,
    ):
        store = ConsumptionStore(hass, "one")
        await store.async_load()
        await store.async_change(store.revision, "recording", True, False)
        store.history.put(_row(NOW))
        store.updated(NOW)
        await store.async_change(store.revision, "recording", False, False)
        clock.return_value = NOW.replace(year=2028) + timedelta(days=1)
        store.updated(clock.return_value)
        await store.async_shutdown()
        restored = ConsumptionStore(hass, "one")
        await restored.async_load()
        assert not restored.error and not restored.history.rows
        clock.return_value = NOW
        await restored.async_change(restored.revision, "recording", True, False)
        restored.history.put(Interval(TICK, issued=TICK, short_w=100))
        restored.updated(NOW)
        await restored.async_shutdown()
        invalid = ConsumptionStore(hass, "one")
        await invalid.async_load()
        assert invalid.error and not invalid.recording and not invalid.history.rows
        with pytest.raises(HomeAssistantError):
            await invalid.async_change(invalid.revision, "recording", True, False)
