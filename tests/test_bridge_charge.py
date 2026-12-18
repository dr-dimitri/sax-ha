"""Consumption-driven, tariff-neutral bridge planning (REQ-BRIDGE-CHARGE)."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
from typing import Any
from zoneinfo import ZoneInfo

import pytest

from custom_components.sax_power.domain.bridge_charge import (
    BridgeChargePlan,
    BridgeChargeStatus,
    ChargeWindow,
    plan_bridge_charge,
)
from custom_components.sax_power.domain.charge_curve import GridChargeCurve
from custom_components.sax_power.domain.consumption import LoadProfile

NOW = datetime(2026, 9, 13, tzinfo=UTC)


def _at(hours: float, minutes: int = 0) -> datetime:
    return NOW + timedelta(hours=hours, minutes=minutes)


def _window(start: float, end: float, price: float | None = None) -> ChargeWindow:
    return ChargeWindow(_at(start), _at(end), price)


def _plan(**values: Any) -> BridgeChargePlan:
    return plan_bridge_charge(
        **(
            {
                "now": NOW,
                "pv_start": _at(8),
                "average_discharge_w": 500,
                "capacity_wh": 10000,
                "soc": 25,
                "min_soc": 10,
                "max_soc": 80,
                "charge_power_w": 2000,
                "windows": [_window(0, 6)],
            }
            | values
        )
    )


def test_existing_hold_covers_demand_before_tariff_and_during_charge() -> None:
    plan = _plan(
        soc=10,
        discharge_hold_until=_at(6),
        windows=[_window(1, 2)],
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.required_energy_wh == 1000
    assert plan.charge_energy_wh == pytest.approx(1000)
    assert plan.missing_energy_wh == 0
    assert plan.target_soc == pytest.approx(20)
    assert plan.latest_end == _at(2)


def test_active_hold_can_avoid_a_new_charge_but_expired_hold_is_ignored() -> None:
    assert _plan(discharge_hold_until=_at(6)).status == BridgeChargeStatus.NOT_NEEDED
    assert _plan(discharge_hold_until=_at(-1)) == _plan()


def test_existing_hold_splits_load_profile_at_actual_expiry() -> None:
    expiry = _at(6, 7) + timedelta(seconds=30)
    plan = _plan(
        soc=10,
        profile=LoadProfile(int(NOW.timestamp()), (500,) * 24 + (1000,) * 4 + (0,) * 4),
        discharge_hold_until=expiry,
        minimum_charge_energy_wh=0,
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.required_energy_wh == 875
    assert plan.charge_energy_wh == pytest.approx(875)
    assert plan.target_soc == pytest.approx(18.75)
    assert plan.end == NOW + timedelta(minutes=26, seconds=15)


def test_charge_accounts_for_grid_supplied_consumption_during_charging() -> None:
    plan = _plan()
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.discharge_until == _at(3)
    assert plan.start == _at(2, 50)
    assert plan.end == _at(3, 50)
    assert plan.target_soc == pytest.approx(30 + 5 / 6)
    assert plan.required_energy_wh == 2500
    assert plan.charge_energy_wh == 2000
    assert plan.missing_energy_wh == 0
    assert plan.minimum_target_soc == pytest.approx(20 + 5 / 6)
    assert plan.latest_end == _at(6)


@pytest.mark.parametrize(("max_soc", "charge_wh"), [(80, 1000), (15, 500)])
def test_positive_demand_charges_at_least_one_kwh_when_soc_allows(
    max_soc: int, charge_wh: int
) -> None:
    plan = _plan(pv_start=_at(1), soc=10, max_soc=max_soc)
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.required_energy_wh == 500
    assert plan.charge_energy_wh == charge_wh
    assert plan.start == NOW
    assert plan.end == NOW + timedelta(hours=charge_wh / 2000)
    assert plan.target_soc == plan.minimum_target_soc == 10 + charge_wh / 100
    assert plan.latest_end == _at(1)
    assert plan.missing_energy_wh == 0


@pytest.mark.parametrize(
    ("minimum_wh", "max_soc", "charge_wh"),
    [(500, 80, 500), (1500, 80, 1500), (1500, 22, 1200)],
)
def test_configured_minimum_is_limited_by_maximum_soc(
    minimum_wh: int, max_soc: int, charge_wh: int
) -> None:
    plan = _plan(
        pv_start=_at(1), soc=10, max_soc=max_soc, minimum_charge_energy_wh=minimum_wh
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == NOW
    assert plan.end == _at(charge_wh / 2000)
    assert plan.charge_energy_wh == charge_wh
    assert plan.minimum_target_soc == plan.target_soc == 10 + charge_wh / 100


def test_lower_minimum_makes_short_tariff_window_usable() -> None:
    plan = _plan(
        soc=10,
        pv_start=_at(1),
        windows=[_window(0, 0.25)],
        minimum_charge_energy_wh=500,
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == NOW and plan.end == _at(0.25)
    assert plan.charge_energy_wh == 500


def test_zero_minimum_charges_only_the_deficit_in_a_short_window() -> None:
    plan = _plan(
        soc=10, pv_start=_at(1), windows=[_window(0, 0.2)], minimum_charge_energy_wh=0
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert (plan.start, plan.end) == (NOW, _at(0.2))
    assert plan.charge_energy_wh == 400
    assert plan.minimum_target_soc is None
    assert (
        _plan(soc=50, minimum_charge_energy_wh=0).status
        == BridgeChargeStatus.NOT_NEEDED
    )


def test_soc_buffer_starts_before_crossing_and_preserves_ten_percent_at_pv() -> None:
    # Without charging, 16% would drop to 6% before PV.
    inputs = dict(soc=16, min_soc=0, pv_start=_at(2), minimum_charge_energy_wh=0)
    assert _plan(**inputs).status == BridgeChargeStatus.NOT_NEEDED
    plan = _plan(**inputs, soc_buffer=10)
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.required_energy_wh == 400
    assert plan.charge_energy_wh == pytest.approx(320)
    assert plan.start == _at(1.2) - timedelta(minutes=10)
    assert plan.end == plan.start + timedelta(hours=0.16)
    assert plan.target_soc - (
        _at(2) - plan.end
    ).total_seconds() / 3600 * 5 == pytest.approx(10)
    assert plan.discharge_until == _at(3.2)
    assert (
        _plan(**(inputs | {"soc": 20}), soc_buffer=10).status
        == BridgeChargeStatus.NOT_NEEDED
    )


@pytest.mark.parametrize("soc", [6, 10])
def test_battery_at_or_below_buffer_charges_from_measured_soc(soc: int) -> None:
    plan = _plan(
        soc=soc, min_soc=0, soc_buffer=10, pv_start=_at(1), minimum_charge_energy_wh=0
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == NOW
    assert plan.required_energy_wh == 500 + 100 * (10 - soc)
    assert plan.target_soc == pytest.approx(soc + plan.charge_energy_wh / 100)
    assert plan.missing_energy_wh == 0


def test_physical_floor_and_ceiling_bound_the_buffer() -> None:
    assert _plan(soc_buffer=5) == _plan()
    plan = _plan(
        soc=12, soc_buffer=30, max_soc=20, pv_start=_at(1), minimum_charge_energy_wh=0
    )
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.target_soc == 20
    assert plan.missing_energy_wh >= 1000


@pytest.mark.parametrize("minimum_wh", [0, 1000])
def test_tight_ceiling_starts_at_the_buffer_instead_of_waiting_for_empty(
    minimum_wh: int,
) -> None:
    plan = _plan(
        soc=20,
        min_soc=0,
        soc_buffer=20,
        max_soc=25,
        minimum_charge_energy_wh=minimum_wh,
    )
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.start == NOW
    assert plan.charge_energy_wh == 500
    assert plan.target_soc == 25
    assert plan.missing_energy_wh == 3375


def test_late_tariff_recovers_the_buffer_from_actual_remaining_energy() -> None:
    plan = _plan(
        soc=15,
        min_soc=0,
        soc_buffer=10,
        pv_start=_at(4),
        windows=[_window(2, 4)],
        minimum_charge_energy_wh=0,
    )
    assert plan.start == _at(2)
    assert plan.charge_energy_wh == pytest.approx(1200)
    assert plan.target_soc == pytest.approx(17)
    assert plan.missing_energy_wh == 0


@pytest.mark.parametrize(
    ("minimum_wh", "buffer", "start", "energy"),
    [(0, 0, 1, 500), (0, 10, 1, 500), (1000, 0, 3, 2000), (1000, 10, 3, 2800)],
)
def test_empty_battery_uses_first_window_that_can_deliver_the_minimum(
    buffer: int, minimum_wh: int, start: int, energy: int
) -> None:
    plan = _plan(
        soc=0,
        min_soc=0,
        windows=[_window(3, 7), _window(1, 1.25)],
        minimum_charge_energy_wh=minimum_wh,
        soc_buffer=buffer,
    )
    assert plan.start == _at(start)
    assert plan.charge_energy_wh == pytest.approx(energy)
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.missing_energy_wh > 0


def test_empty_battery_starts_a_capacity_limited_charge_in_the_open_tariff() -> None:
    # Basic reports 0 %. The more precise SunSpec SOC still limits headroom.
    plan = _plan(
        soc=0.4,
        min_soc=0,
        max_soc=5,
        reported_soc=0,
        windows=[_window(-1, 6)],
    )
    assert plan.start == NOW
    assert plan.charge_energy_wh == pytest.approx(460)
    assert plan.target_soc == 5
    assert plan.end == NOW + timedelta(seconds=828)


def test_equal_tariff_windows_preserve_the_buffer_when_possible() -> None:
    plan = _plan(
        soc=20,
        min_soc=0,
        soc_buffer=10,
        pv_start=_at(4),
        windows=[_window(0, 1), _window(2.5, 4)],
        minimum_charge_energy_wh=0,
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.end <= _at(1)


@pytest.mark.parametrize("time_limit", ["tariff", "pv"])
def test_no_charge_if_only_time_prevents_the_minimum(time_limit: str) -> None:
    plan = _plan(
        soc=10,
        pv_start=_at(0.25 if time_limit == "pv" else 1),
        windows=[_window(0, 1 if time_limit == "pv" else 0.25)],
    )
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.reason == "no_usable_window"
    assert plan.start is None and plan.end is None
    assert plan.charge_energy_wh == 0
    assert plan.missing_energy_wh == plan.required_energy_wh


def test_charge_below_minimum_is_allowed_when_time_and_soc_limits_coincide() -> None:
    plan = _plan(soc=10, max_soc=15, pv_start=_at(1), windows=[_window(0, 0.25)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.charge_energy_wh == 500
    assert plan.target_soc == plan.minimum_target_soc == 15
    assert plan.end == plan.latest_end == _at(0.25)


@pytest.mark.parametrize("minimum_wh", [500, 1000, 1500])
def test_full_minimum_preferred_over_soc_limited_charge_with_same_coverage(
    minimum_wh: int,
) -> None:
    scale = minimum_wh / 1000
    plan = _plan(
        soc=16,
        max_soc=20,
        pv_start=_at(2),
        windows=[_window(0, 0.25, 0.1), _window(1.1, 2, 0.2)],
        capacity_wh=10000 * scale,
        average_discharge_w=500 * scale,
        charge_power_w=2000 * scale,
        minimum_charge_energy_wh=minimum_wh,
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == _at(1.2)
    assert plan.end == _at(1.7)
    assert plan.charge_energy_wh == minimum_wh


def test_weighted_average_is_used_without_reaveraging_observations() -> None:
    average = (1000 * 10 + 2000 * 50) / 60
    plan = _plan(average_discharge_w=average, max_soc=100)
    expected_hours = (average * 8 - 1500) / (2000 + average)
    assert plan.end is not None and plan.start is not None
    assert (plan.end - plan.start).total_seconds() == pytest.approx(
        expected_hours * 3600
    )
    assert plan.start == NOW + timedelta(hours=1500 / average, minutes=-10)
    assert plan.missing_energy_wh == 0


@pytest.mark.parametrize("soc", [50, 60, 100])
def test_existing_energy_covering_pv_requires_no_charge(soc: float) -> None:
    plan = _plan(soc=soc, windows=[])
    assert plan.status == BridgeChargeStatus.NOT_NEEDED
    assert plan.start is None and plan.end is None and plan.target_soc is None
    assert (
        plan.required_energy_wh == plan.charge_energy_wh == plan.missing_energy_wh == 0
    )


def test_zero_consumption_needs_no_charge_and_has_no_empty_time() -> None:
    plan = _plan(average_discharge_w=0, soc=10)
    assert plan.status == BridgeChargeStatus.NOT_NEEDED
    assert plan.discharge_until is None


def test_window_end_can_require_charging_before_empty_time() -> None:
    plan = _plan(windows=[_window(0, 2)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == _at(0, 50) and plan.end == _at(1, 50)
    assert plan.target_soc == pytest.approx(40 + 5 / 6)


def test_start_buffer_uses_only_time_available_at_the_tariff_price() -> None:
    plan = _plan(windows=[ChargeWindow(_at(2, 55), _at(6))])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert (plan.start, plan.end) == (_at(2, 55), _at(3, 55))
    assert plan.charge_energy_wh == 2000
    assert plan.missing_energy_wh == 0


def test_slow_top_charge_moves_start_before_tariff_deadline() -> None:
    # Above 97%, two percentage points take 25 minutes on the measured curve.
    # A 45-minute tariff leaves 20 minutes, including the ten-minute lead.
    plan = _plan(
        soc=98,
        min_soc=97,
        max_soc=100,
        average_discharge_w=30,
        minimum_charge_energy_wh=200,
        windows=[_window(0, 0.75)],
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert (plan.start, plan.end) == (_at(0, 10), _at(0, 35))
    assert plan.charge_energy_wh == pytest.approx(200)
    assert plan.target_soc == pytest.approx(99.95)


def test_empty_battery_chooses_first_window_long_enough_to_reach_99_percent() -> None:
    plan = _plan(
        soc=0,
        min_soc=0,
        max_soc=99,
        charge_power_w=5000,
        minimum_charge_energy_wh=9900,
        windows=[_window(0, 3.5), _window(4, 8)],
    )
    assert (plan.start, plan.end) == (_at(4), _at(7, 41))
    assert plan.target_soc == 99
    assert plan.charge_energy_wh == pytest.approx(9900)


def test_minimum_fits_after_discharging_into_a_faster_soc_band() -> None:
    # At opening 90–100% would take 70.5 minutes. Six minutes of consumption
    # bring the SOC to 85%, from which the same 1 kWh fits in 35 minutes.
    plan = _plan(
        soc=90,
        min_soc=0,
        max_soc=100,
        charge_power_w=5000,
        average_discharge_w=5000,
        minimum_charge_energy_wh=1000,
        windows=[_window(0, 41 / 60)],
    )
    assert (plan.start, plan.end) == (_at(0, 6), _at(0, 41))
    assert plan.target_soc == pytest.approx(95)
    assert plan.charge_energy_wh == pytest.approx(1000)


def test_time_limited_top_charge_reports_only_reachable_energy() -> None:
    values = dict(
        soc=98,
        min_soc=97,
        max_soc=100,
        average_discharge_w=30,
        pv_start=_at(30),
        windows=[_window(0, 12.5 / 60)],
    )
    assert _plan(**values, minimum_charge_energy_wh=200).start is None
    partial = _plan(**values, minimum_charge_energy_wh=0)
    assert partial.status == BridgeChargeStatus.INSUFFICIENT
    assert (partial.start, partial.end) == (NOW, NOW + timedelta(minutes=12.5))
    assert partial.target_soc == pytest.approx(99)
    assert partial.charge_energy_wh == pytest.approx(100)
    assert partial.missing_energy_wh == pytest.approx(693.75)


def test_start_buffer_waits_for_enough_capacity_to_deliver_the_planned_energy() -> None:
    plan = _plan(max_soc=30.5)
    assert plan.status == BridgeChargeStatus.PLANNED
    assert (plan.start, plan.end) == (_at(2, 54), _at(3, 54))
    assert plan.target_soc == pytest.approx(30.5)
    assert plan.charge_energy_wh == 2000
    assert plan.missing_energy_wh == 0


def test_start_buffer_can_make_an_imminent_charge_due_now() -> None:
    plan = _plan(soc=10.5)
    assert plan.discharge_until == _at(0, 6)
    assert plan.start == NOW
    assert plan.end == _at(1.58)
    assert plan.required_energy_wh == 3950
    assert plan.charge_energy_wh == pytest.approx(3160)
    assert plan.missing_energy_wh == 0


def test_cheapest_sufficient_window_wins_even_when_earlier() -> None:
    plan = _plan(windows=[_window(0, 2, 0.1), _window(2, 6, 0.2)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == _at(0, 50) and plan.end == _at(1, 50)
    assert plan.price == 0.1


@pytest.mark.parametrize("price", [None, 0, -0.05, 0.2])
def test_equally_priced_sufficient_windows_choose_latest(price: float | None) -> None:
    plan = _plan(windows=[_window(0, 2, price), _window(2, 6, price)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == _at(2, 50) and plan.end == _at(3, 50)


def test_known_prices_rank_before_unknown_prices() -> None:
    plan = _plan(windows=[_window(0, 2, 0.2), _window(2, 6)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == _at(0, 50) and plan.price == 0.2


def test_short_cheap_window_cannot_displace_sufficient_expensive_window() -> None:
    plan = _plan(windows=[_window(0, 0.5, 0.1), _window(2, 6, 0.2)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == _at(2, 50) and plan.price == 0.2


def test_capacity_ceiling_limits_partial_charge_and_reports_deficit() -> None:
    plan = _plan(max_soc=20)
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.start == _at(5, 20) and plan.end == _at(5, 50)
    assert plan.target_soc == pytest.approx(20)
    assert plan.charge_energy_wh == 1000
    assert plan.missing_energy_wh == 1250


def test_initial_soc_above_ceiling_waits_for_actual_headroom() -> None:
    plan = _plan(max_soc=25, windows=[_window(0, 1)])
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.start == _at(0.8) and plan.end == _at(1)
    assert plan.target_soc == pytest.approx(25)
    assert plan.charge_energy_wh == pytest.approx(400)


def test_below_current_soc_ceiling_makes_early_window_unusable() -> None:
    plan = _plan(max_soc=15, windows=[_window(0, 1)])
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.start is None and plan.end is None
    assert plan.missing_energy_wh == 2500


def test_short_window_returns_only_executable_partial_energy() -> None:
    plan = _plan(windows=[_window(1, 1.5)])
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.start == _at(1) and plan.end == _at(1.5)
    assert plan.charge_energy_wh == 1000
    assert plan.missing_energy_wh == 1250


def test_gap_before_late_window_is_not_hidden_by_subsequent_charge() -> None:
    plan = _plan(windows=[_window(7, 8)])
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.start == _at(7) and plan.end == _at(7.5)
    assert plan.charge_energy_wh == pytest.approx(1000)
    assert plan.missing_energy_wh == pytest.approx(2000)
    assert plan.target_soc == pytest.approx(20)


def test_partial_plan_maximizes_coverage_before_comparing_prices() -> None:
    plan = _plan(windows=[_window(1, 1.5, 0.1), _window(2, 2.75, 0.2)])
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.start == _at(2) and plan.end == _at(2.75)
    assert plan.price == 0.2


@pytest.mark.parametrize("windows", [[], [_window(-3, -1)], [_window(8, 12)]])
def test_no_window_before_pv_has_no_invented_charge_times(
    windows: list[ChargeWindow],
) -> None:
    plan = _plan(windows=windows)
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.start is None and plan.end is None and plan.target_soc is None
    assert plan.missing_energy_wh == 2500
    assert plan.charge_energy_wh == 0


def test_window_is_clipped_at_now_and_pv_start() -> None:
    plan = _plan(soc=10, windows=[_window(-3, 12)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == NOW
    assert plan.end == _at(1.6)
    assert plan.target_soc == pytest.approx(42)


@pytest.mark.parametrize(
    ("soc", "buffer", "minimum_wh", "missing_wh"),
    [(10, 0, 1000, 4000), (25, 25, 0, 4000), (95, 25, 500, 0)],
)
def test_zero_usable_capacity_never_produces_charge(
    soc: int, buffer: int, minimum_wh: int, missing_wh: int
) -> None:
    """REQ-BRIDGE-CHARGE: identical limits leave no room at any charge power."""
    plan = _plan(
        soc=soc,
        min_soc=10,
        max_soc=10,
        soc_buffer=buffer,
        minimum_charge_energy_wh=minimum_wh,
    )
    assert plan.status == (
        BridgeChargeStatus.INSUFFICIENT if missing_wh else BridgeChargeStatus.NOT_NEEDED
    )
    assert plan.start is None and plan.end is None
    assert plan.charge_energy_wh == 0
    assert plan.missing_energy_wh == missing_wh


def test_adjacent_equal_price_segments_allow_continuous_charge() -> None:
    plan = _plan(windows=[_window(2.5, 3.5, 0.1), _window(3.5, 5, 0.1)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == _at(2, 50) and plan.end == _at(3, 50)


def test_overlapping_equal_prices_merge_even_with_other_price_between() -> None:
    plan = _plan(
        windows=[_window(2.5, 3.5, 0.1), _window(3, 4.1, 0.3), _window(3.5, 5, 0.1)]
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == _at(2, 50) and plan.end == _at(3, 50) and plan.price == 0.1


def test_differently_priced_segments_do_not_create_fictitious_flat_price() -> None:
    plan = _plan(windows=[_window(2.5, 3, 0.1), _window(3, 3.5, 0.2)])
    assert plan.status == BridgeChargeStatus.INSUFFICIENT
    assert plan.start == _at(2.5) and plan.end == _at(3)
    assert plan.missing_energy_wh == 1250


def test_midnight_window_uses_elapsed_time() -> None:
    now = datetime(2026, 9, 13, 21, 5, tzinfo=UTC)
    plan = _plan(
        now=now,
        pv_start=now + timedelta(hours=8),
        windows=[ChargeWindow(now, now + timedelta(hours=6))],
    )
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == datetime(2026, 9, 13, 23, 55, tzinfo=UTC)
    assert plan.end == datetime(2026, 9, 14, 0, 55, tzinfo=UTC)


@pytest.mark.parametrize("month,day,elapsed", [(3, 29, 7), (10, 25, 9)])
def test_dst_horizon_uses_utc_elapsed_hours(month: int, day: int, elapsed: int) -> None:
    zone = ZoneInfo("Europe/Berlin")
    now = datetime(2026, month, day, 0, tzinfo=zone)
    pv_start = datetime(2026, month, day, 8, tzinfo=zone)
    plan = _plan(now=now, pv_start=pv_start, windows=[ChargeWindow(now, pv_start)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == now.astimezone(UTC) + timedelta(hours=2, minutes=50)
    duration = (500 * elapsed - 1500) / 2500
    assert plan.end == plan.start + timedelta(hours=duration)
    assert plan.start.tzinfo is UTC and plan.end.tzinfo is UTC


def test_folded_local_interval_is_valid_even_with_equal_wall_clock_time() -> None:
    zone = ZoneInfo("Europe/Berlin")
    start = datetime(2026, 10, 25, 2, tzinfo=zone, fold=0)
    end = datetime(2026, 10, 25, 2, tzinfo=zone, fold=1)
    plan = _plan(now=start, pv_start=end, soc=10, windows=[ChargeWindow(start, end)])
    assert plan.status == BridgeChargeStatus.PLANNED
    assert plan.start == start.astimezone(UTC)
    assert plan.end == start.astimezone(UTC) + timedelta(minutes=30)


@pytest.mark.parametrize("key", ["now", "pv_start", "discharge_hold_until"])
def test_naive_times_are_unavailable(key: str) -> None:
    plan = _plan(**{key: datetime(2026, 9, 13)})
    assert plan.status == BridgeChargeStatus.UNAVAILABLE
    assert plan.reason == "invalid_time"


@pytest.mark.parametrize("pv_start", [NOW, _at(-1)])
def test_past_or_current_pv_start_is_unavailable(pv_start: datetime) -> None:
    assert _plan(pv_start=pv_start).status == BridgeChargeStatus.UNAVAILABLE


@pytest.mark.parametrize(
    "key",
    [
        "average_discharge_w",
        "capacity_wh",
        "soc",
        "min_soc",
        "max_soc",
        "soc_buffer",
        "charge_power_w",
    ],
)
@pytest.mark.parametrize(
    "invalid", [None, True, "10", float("nan"), float("inf"), 10**1000]
)
def test_non_numeric_inputs_are_unavailable(key: str, invalid: Any) -> None:
    plan = _plan(**{key: invalid})
    assert plan.status == BridgeChargeStatus.UNAVAILABLE
    assert plan.start is None and plan.required_energy_wh is None


@pytest.mark.parametrize(
    "invalid", [None, True, "500", -1, float("nan"), float("inf"), 10**1000]
)
def test_invalid_minimum_charge_energy_is_unavailable(invalid: Any) -> None:
    plan = _plan(minimum_charge_energy_wh=invalid)
    assert plan.status == BridgeChargeStatus.UNAVAILABLE
    assert plan.reason == "invalid_minimum_charge_energy"
    assert plan.start is None and plan.required_energy_wh is None


@pytest.mark.parametrize(
    "values",
    [
        {"soc": 5},
        {"soc": 101},
        {"reported_soc": -1},
        {"reported_soc": True},
        {"min_soc": -1},
        {"min_soc": 90},
        {"max_soc": 101},
        {"soc_buffer": -1},
        {"soc_buffer": 101},
        {"capacity_wh": 0},
        {"capacity_wh": -1},
        {"charge_power_w": 0},
        {"charge_power_w": -1},
        {"average_discharge_w": -1},
        {"average_discharge_w": 1e308},
    ],
)
def test_invalid_ranges_and_overflow_are_unavailable(values: dict[str, float]) -> None:
    assert _plan(**values).status == BridgeChargeStatus.UNAVAILABLE


@pytest.mark.parametrize(
    "windows",
    [
        None,
        [None],
        [ChargeWindow(NOW.replace(tzinfo=None), _at(6))],
        [_window(2, 1)],
        [_window(1, 1)],
        [_window(0, 6, float("nan"))],
        [_window(0, 6, True)],
    ],
)
def test_invalid_window_inputs_are_unavailable(windows: Any) -> None:
    assert _plan(windows=windows).status == BridgeChargeStatus.UNAVAILABLE


@pytest.mark.parametrize("discharge", [100, 500, 3000])
@pytest.mark.parametrize("power", [100, 2000, 7000])
@pytest.mark.parametrize("soc", [10, 25, 95])
@pytest.mark.parametrize("max_soc", [20, 80])
@pytest.mark.parametrize(("soc_buffer", "minimum_wh"), [(0, 1000), (25, 0), (25, 500)])
@pytest.mark.parametrize("held_hours", [0, 4.25])
def test_charge_obeys_physical_energy_balance(
    discharge: float,
    power: float,
    soc: float,
    max_soc: float,
    soc_buffer: int,
    minimum_wh: int,
    held_hours: float,
) -> None:
    """Independently account for both gaps and battery energy after execution."""
    windows = [_window(0, 1, 0.1), _window(2, 6, 0.2), _window(7, 8, 0.3)]
    plan = _plan(
        average_discharge_w=discharge,
        charge_power_w=power,
        soc=soc,
        max_soc=max_soc,
        soc_buffer=soc_buffer,
        minimum_charge_energy_wh=minimum_wh,
        windows=windows,
        discharge_hold_until=_at(held_hours) if held_hours else None,
    )
    if plan.start is None:
        assert plan.end is None and plan.charge_energy_wh == 0
        return
    assert plan.end is not None and plan.target_soc is not None
    assert any(
        window.start <= plan.start < plan.end <= window.end for window in windows
    )
    assert NOW <= plan.start < plan.end <= _at(8)
    assert 10 <= plan.target_soc <= max_soc
    before_hours = max(0.0, (plan.start - _at(held_hours)).total_seconds() / 3600)
    charging_hours = (plan.end - plan.start).total_seconds() / 3600
    after_hours = (_at(8) - max(plan.end, _at(held_hours))).total_seconds() / 3600
    initial_energy = 100 * (soc - 10)
    gap_before = max(discharge * before_hours - initial_energy, 0)
    remaining_before = max(initial_energy - discharge * before_hours, 0)
    energy_after = 100 * (plan.target_soc - 10)
    gain = energy_after - remaining_before
    predicted_hours = GridChargeCurve(10000, power).hours_between(
        10 + remaining_before / 100, plan.target_soc
    )
    reserve = 100 * max(soc_buffer - 10, 0)
    gap_after = max(discharge * after_hours + reserve - energy_after, 0)
    assert charging_hours == pytest.approx(predicted_hours, abs=1e-8)
    assert plan.charge_energy_wh == pytest.approx(gain, abs=1e-5)
    assert gain <= power * charging_hours + 1e-5
    assert plan.missing_energy_wh == pytest.approx(gap_before + gap_after, abs=1e-5)
    if plan.charge_energy_wh > minimum_wh + 1e-5:
        assert energy_after <= discharge * after_hours + reserve + 1e-5
    if plan.charge_energy_wh < minimum_wh - 1e-5:
        assert plan.target_soc == pytest.approx(max_soc)
    if plan.status == BridgeChargeStatus.PLANNED:
        assert gap_before + gap_after <= 1e-5
