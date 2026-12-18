"""Bounded execution and retained observations for REQ-BRIDGE-CHARGE."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta
from typing import Any

import pytest

from custom_components.sax_power.application.bridge_session import BridgeChargeSession
from custom_components.sax_power.domain.bridge_charge import ChargeWindow
from custom_components.sax_power.domain.consumption import LoadProfile

NOW = datetime(2026, 9, 13, tzinfo=UTC)
PV_START = NOW + timedelta(hours=8)
BATTERY = {
    "battery_soc": 10,
    "battery_soc_min": 10,
    "battery_capacity": 10000,
    "ic_max_power_reference": 2000,
}


def _observation(now: datetime = NOW, **values: Any) -> dict[str, Any]:
    return {
        "observed_at": now.isoformat(),
        "average_discharge_w": 500,
        "observation_minutes": 15,
    } | values


def _prepare(
    session: BridgeChargeSession,
    *,
    now: datetime = NOW,
    observation: dict[str, Any] | None = None,
    data: dict[str, Any] | None = None,
    **values: Any,
) -> bool:
    return session.prepare(
        **(
            {
                "now": now,
                "pv_start": PV_START,
                "observation": (
                    _observation(now) if observation is None else observation
                ),
                "data": BATTERY | (data or {}),
                "max_soc": 80,
                "windows": [ChargeWindow(NOW, NOW + timedelta(hours=6))],
                "fingerprint": "unchanged_configuration",
            }
            | values
        )
    )


def _started(**values: Any) -> BridgeChargeSession:
    session = BridgeChargeSession()
    assert _prepare(session, **values)
    session.mark_started()
    return session


def test_due_plan_does_not_claim_charging_before_command_acknowledgment() -> None:
    session = BridgeChargeSession()
    assert _prepare(session)
    assert session.status == "planned"
    assert not session.started
    assert session.plan is not None
    assert session.attributes["charge_start"] == NOW.isoformat()
    assert session.attributes["charge_end"] == (NOW + timedelta(hours=1.6)).isoformat()
    assert session.attributes["pv_start"] == PV_START.isoformat()
    assert session.attributes["target_soc"] == 42
    assert session.attributes["shortfall_kwh"] == 0
    session.mark_started()
    assert session.status == "charging" and session.started


def test_future_plan_becomes_due_without_moving_start_with_each_poll() -> None:
    session = BridgeChargeSession()
    assert not _prepare(session, data={"battery_soc": 25})
    assert session.status == "planned"
    assert session.plan is not None
    start, end = session.plan.start, session.plan.end
    assert start == NOW + timedelta(hours=2, minutes=50)
    assert not _prepare(session, now=NOW + timedelta(hours=1), data={"battery_soc": 20})
    assert session.plan is not None
    assert (session.plan.start, session.plan.end) == (start, end)
    assert _prepare(session, now=start, data={"battery_soc": 10 + 5 / 6})
    assert session.plan is not None and session.plan.end == end
    assert session.attributes["discharge_at"] == (NOW + timedelta(hours=3)).isoformat()
    assert session.attributes["charge_start"] == start.isoformat()
    assert session.attributes["pv_start"] == PV_START.isoformat()


def test_confirmed_hold_shortens_only_the_frozen_charge() -> None:
    """REQ-BRIDGE-CHARGE: from 06:00 to 08:00 only 1 kWh is needed."""
    start = NOW + timedelta(hours=2, minutes=50)
    session = _started(now=start, data={"battery_soc": 10 + 5 / 6})
    original = session.plan
    assert original is not None and original.end == start + timedelta(hours=1)
    session.discharge_hold_until = NOW + timedelta(hours=6)
    assert _prepare(
        session,
        now=start + timedelta(seconds=4),
        pv_start=NOW + timedelta(hours=10),
        observation={},
        data={"battery_soc": 11},
    )
    plan = session.plan
    assert plan is not None and plan.start == start
    assert plan.end == start + timedelta(minutes=30)
    assert plan.latest_end == original.latest_end
    assert plan.minimum_target_soc == original.minimum_target_soc
    assert plan.charge_energy_wh == pytest.approx(1000)
    assert plan.target_soc == pytest.approx(20 + 5 / 6)
    assert session.attributes["charge_end"] == plan.end.isoformat()
    assert session.attributes["target_soc"] == plan.target_soc
    assert session.attributes["charge_energy_kwh"] == pytest.approx(1)
    assert _prepare(session, now=plan.end, data={"battery_soc": 20})
    assert session.deadline_at(plan.end, BATTERY) == original.latest_end
    assert not _prepare(
        session, now=plan.end + timedelta(seconds=5), data={"battery_soc": 21}
    )
    assert session.status == "complete"
    assert session.attributes["shortfall_kwh"] == 0


def test_hold_integrates_only_remaining_profile_and_preserves_reserve() -> None:
    profile = LoadProfile(int(NOW.timestamp()), (500,) * 24 + (1000,) * 4 + (0,) * 4)
    session = _started(profile=profile, soc_buffer=15, minimum_charge_energy_wh=0)
    session.discharge_hold_until = NOW + timedelta(hours=6, minutes=7, seconds=30)
    assert _prepare(session, now=NOW + timedelta(seconds=4), observation={})
    # 875 Wh after the hold plus 500 Wh to restore the frozen SOC buffer.
    plan = session.plan
    assert plan is not None and plan.end == NOW + timedelta(minutes=41.25)
    assert plan.target_soc == pytest.approx(23.75)
    assert plan.charge_energy_wh == pytest.approx(1375)
    session.wait_for_data(plan.end, "measurements_missing")
    assert session.status == "waiting_for_data"
    session.wait_for_data(
        plan.end + timedelta(seconds=10),
        "pv_start_missing",
        data=BATTERY | {"battery_soc": 22.75},
    )
    assert session.status == "insufficient"
    assert session.attributes["shortfall_kwh"] == pytest.approx(0.1)


def test_hold_past_solar_start_can_end_charge_without_minimum() -> None:
    session = _started(minimum_charge_energy_wh=0)
    session.discharge_hold_until = PV_START + timedelta(hours=1)
    confirmed_at = NOW + timedelta(seconds=4)
    assert not _prepare(session, now=confirmed_at)
    assert session.status == "complete"
    assert session.attributes["charge_end"] == confirmed_at.isoformat()
    assert session.attributes["shortfall_kwh"] == 0


def test_hold_within_planned_charge_does_not_count_twice() -> None:
    session = _started()
    original = session.plan
    session.discharge_hold_until = NOW + timedelta(hours=1)
    assert _prepare(session, now=NOW + timedelta(seconds=4))
    assert session.plan == original


def test_confirmed_hold_preserves_shortfall_at_capacity_limit() -> None:
    session = _started(max_soc=20, data={"soc": 0})
    session.discharge_hold_until = NOW + timedelta(hours=5)
    assert _prepare(session, now=NOW + timedelta(seconds=4), observation={})
    assert session.plan is not None
    assert session.plan.target_soc == pytest.approx(20)
    assert session.plan.end == NOW + timedelta(minutes=30)
    assert session.attributes["shortfall_kwh"] == pytest.approx(0.5)
    assert session.attributes["reason"] == "window_or_capacity_insufficient"
    assert not _prepare(session, now=session.plan.end, data={"battery_soc": 20})
    assert session.status == "insufficient"
    assert session.attributes["shortfall_kwh"] == pytest.approx(0.5)


def test_confirmed_hold_preserves_the_measured_charge_curve() -> None:
    session = _started(
        data={"battery_soc": 90, "ic_max_power_reference": 5000},
        soc_buffer=90,
        max_soc=100,
        minimum_charge_energy_wh=0,
    )
    session.discharge_hold_until = NOW + timedelta(hours=7)
    assert _prepare(
        session,
        now=NOW + timedelta(seconds=4),
        data={"battery_soc": 90, "ic_max_power_reference": 5000},
        observation={},
    )
    assert session.plan is not None
    assert session.plan.target_soc == pytest.approx(95)
    assert session.plan.end == NOW + timedelta(minutes=23)


def test_active_charge_preserves_plan_across_forecast_reset() -> None:
    session = _started()
    plan = session.plan
    attributes = dict(session.attributes)
    assert _prepare(
        session,
        now=NOW + timedelta(minutes=2),
        observation={},
        data={"battery_soc": 11},
    )
    assert session.plan is plan
    assert session.attributes == attributes
    assert session.status == "charging"


def test_active_charge_does_not_replace_its_measured_demand_mid_charge() -> None:
    session = _started()
    plan = session.plan
    assert _prepare(
        session,
        now=NOW + timedelta(minutes=1),
        observation=_observation(NOW + timedelta(minutes=1), average_discharge_w=9000),
    )
    assert session.plan is plan
    assert session.attributes["average_discharge_w"] == 500


def test_exact_deadline_stops_without_a_new_discharge_observation() -> None:
    session = _started()
    assert session.plan is not None and session.plan.end is not None
    deadline = session.plan.end
    assert not _prepare(session, now=deadline, observation={}, data={"battery_soc": 42})
    assert session.status == "complete"
    assert not session.started and session.completed_at == deadline
    assert session.attributes["shortfall_kwh"] == 0


def test_precise_target_soc_stops_before_deadline() -> None:
    session = _started()
    now = NOW + timedelta(hours=1)
    assert not _prepare(session, now=now, data={"battery_soc": 42})
    assert not session.started and session.completed_at == now
    # Reaching the planned SOC early leaves more discharge time until PV.
    assert session.status == "insufficient"
    assert session.attributes["shortfall_kwh"] == pytest.approx(0.3)


def test_fractional_soc_below_target_keeps_charging() -> None:
    session = _started()
    assert _prepare(
        session,
        now=NOW + timedelta(hours=1),
        observation={},
        data={"battery_soc": 41.99},
    )
    assert session.started and session.status == "charging"


def test_actual_energy_shortfall_is_reported_when_deadline_expires() -> None:
    session = _started()
    assert session.plan is not None and session.plan.end is not None
    assert not _prepare(
        session,
        now=session.plan.end,
        observation={},
        data={"battery_soc": 30},
    )
    assert session.status == "insufficient"
    assert session.attributes["reason"] == "charge_shortfall"
    assert session.attributes["shortfall_kwh"] == pytest.approx(1.2)


def test_zero_minimum_stops_on_time_and_assesses_the_frozen_buffer() -> None:
    session = _started(soc_buffer=20, minimum_charge_energy_wh=0)
    assert session.plan is not None and session.plan.end is not None
    assert session.plan.end == NOW + timedelta(hours=2)
    assert session.attributes["charge_energy_kwh"] == 4
    # At 40% the battery could cover the remaining 3 kWh down to its 10%
    # physical floor, but only 2 kWh are available above the desired 20%.
    session.wait_for_data(session.plan.end, "pv_start_missing", data=None)
    assert not session.started
    assert session.attributes["shortfall_kwh"] is None
    session.wait_for_data(session.plan.end, None, data=BATTERY | {"battery_soc": 40})
    assert session.status == "insufficient"
    assert session.attributes["shortfall_kwh"] == pytest.approx(1)


def test_zero_minimum_never_extends_a_charge_after_soc_drops() -> None:
    session = _started(
        data={"battery_soc": 14}, soc_buffer=20, minimum_charge_energy_wh=0
    )
    assert session.plan is not None and session.plan.end is not None
    assert session.plan.end < session.plan.latest_end
    assert session.deadline_at(session.plan.end, BATTERY) == session.plan.end
    assert not _prepare(session, now=session.plan.end, observation={}, data=BATTERY)
    assert session.completed_at == session.plan.end


@pytest.mark.parametrize(
    ("minimum_wh", "minimum_soc"), [(None, 20), (500, 15), (1500, 25)]
)
def test_slow_charge_continues_past_estimated_end_until_minimum_soc(
    minimum_wh: int | None, minimum_soc: int
) -> None:
    settings = {} if minimum_wh is None else {"minimum_charge_energy_wh": minimum_wh}
    session = _started(**settings)
    assert session.plan is not None and session.plan.end is not None
    nominal_end = session.plan.end
    assert _prepare(
        session,
        now=nominal_end,
        observation={},
        data={"battery_soc": minimum_soc - 0.1},
        **settings,
    )
    assert session.target_soc_at(nominal_end) == minimum_soc
    finished = nominal_end + timedelta(minutes=1)
    assert not _prepare(
        session,
        now=finished,
        observation={},
        data={"battery_soc": minimum_soc},
        **settings,
    )
    assert session.completed_at == finished


@pytest.mark.parametrize("limit", ["tariff", "pv"])
def test_slow_charge_still_stops_at_hard_deadline(limit: str) -> None:
    session = BridgeChargeSession()
    hard_end = NOW + timedelta(minutes=45)
    settings = (
        {
            "pv_start": NOW + timedelta(hours=1),
            "windows": [ChargeWindow(NOW, hard_end)],
        }
        if limit == "tariff"
        else {"pv_start": hard_end}
    )
    assert _prepare(session, **settings)
    session.mark_started()
    assert session.plan is not None
    assert session.plan.end == NOW + timedelta(minutes=30)
    almost_done = hard_end - timedelta(seconds=1)
    assert _prepare(
        session, now=almost_done, observation={}, data={"battery_soc": 19}, **settings
    )
    assert not _prepare(
        session, now=hard_end, observation={}, data={"battery_soc": 19}, **settings
    )
    assert session.completed_at == hard_end


def test_configuration_change_invalidates_frozen_plan_without_fresh_demand() -> None:
    session = _started()
    assert not _prepare(
        session,
        now=NOW + timedelta(minutes=2),
        observation={},
        fingerprint="changed_configuration",
    )
    assert session.plan is None and not session.started
    assert session.status == "waiting_for_data"
    assert session.attributes == {"reason": "consumption_missing"}


def test_configuration_change_replans_when_new_observation_is_available() -> None:
    session = _started()
    original = session.plan
    assert _prepare(
        session,
        now=NOW + timedelta(minutes=1),
        max_soc=19,
        fingerprint="lower_ceiling",
        windows=[ChargeWindow(NOW, NOW + timedelta(minutes=30))],
    )
    assert session.plan is not original
    assert session.status == "insufficient" and not session.started
    assert session.plan is not None and session.plan.target_soc == pytest.approx(19)


def test_pause_can_resume_same_frozen_plan_without_extending_deadline() -> None:
    session = _started()
    plan = session.plan
    session.pause("pv_surplus")
    assert session.status == "paused"
    assert session.attributes["reason"] == "pv_surplus"
    assert _prepare(
        session,
        now=NOW + timedelta(minutes=2),
        observation={},
        data={"battery_soc": 11},
    )
    assert session.plan is plan
    assert session.status == "charging" and session.started
    assert session.attributes["reason"] is None


def test_pause_does_not_extend_expired_plan() -> None:
    session = _started()
    session.pause("manual_charge")
    assert session.plan is not None and session.plan.end is not None
    assert not _prepare(
        session,
        now=session.plan.end + timedelta(seconds=1),
        observation={},
        data={"battery_soc": 42},
    )
    assert not session.started and session.status == "complete"


def test_unstarted_paused_plan_needs_current_observations_to_resume() -> None:
    session = BridgeChargeSession()
    assert _prepare(session)
    session.pause("pv_surplus")
    assert not _prepare(session, now=NOW + timedelta(seconds=10), observation={})
    assert session.status == "waiting_for_data"
    assert session.plan is None


def test_short_charge_cannot_immediately_reuse_its_precharge_history() -> None:
    session = BridgeChargeSession()
    settings = {"pv_start": NOW + timedelta(minutes=2), "max_soc": 10.1}
    assert _prepare(session, **settings)
    session.mark_started()
    assert session.plan is not None and session.plan.end is not None
    deadline = session.plan.end
    assert deadline == NOW + timedelta(seconds=18)
    assert not _prepare(session, now=deadline, data={"battery_soc": 10.1}, **settings)
    completed = session.plan
    assert not _prepare(
        session,
        now=deadline + timedelta(seconds=59),
        **settings,
    )
    assert session.plan is completed
    assert _prepare(
        session,
        now=deadline + timedelta(seconds=60),
        **settings,
    )
    assert session.plan is not completed
    assert session.completed_at is None and not session.started


def test_completed_plan_stays_visible_while_new_observations_are_missing() -> None:
    session = _started()
    assert session.plan is not None and session.plan.end is not None
    deadline = session.plan.end
    assert not _prepare(session, now=deadline, observation={}, data={"battery_soc": 42})
    assert not _prepare(
        session,
        now=deadline + timedelta(minutes=2),
        observation={},
        data={"battery_soc": 41},
    )
    assert session.status == "complete"
    assert session.completed_at == deadline


def test_sufficient_existing_energy_reports_no_charge_with_observation() -> None:
    session = BridgeChargeSession()
    assert not _prepare(session, data={"battery_soc": 60})
    assert session.status == "not_needed"
    assert session.attributes["observation_minutes"] == 15
    assert session.attributes["average_discharge_w"] == 500
    assert session.attributes["charge_start"] is None
    assert session.attributes["charge_end"] is None
    assert session.attributes["shortfall_kwh"] == 0


def test_partial_plan_retains_shortfall_when_charge_starts() -> None:
    session = BridgeChargeSession()
    assert _prepare(session, windows=[ChargeWindow(NOW, NOW + timedelta(minutes=30))])
    assert session.status == "insufficient"
    assert session.attributes["shortfall_kwh"] == pytest.approx(2.75)
    session.mark_started()
    assert session.status == "charging"
    assert session.attributes["shortfall_kwh"] == pytest.approx(2.75)


def test_no_usable_window_has_shortfall_and_no_charge_times() -> None:
    session = BridgeChargeSession()
    assert not _prepare(session, windows=[])
    assert session.status == "insufficient"
    assert session.attributes["shortfall_kwh"] == 4
    assert session.attributes["charge_start"] is None


def test_invalid_battery_plan_reports_waiting_instead_of_charging() -> None:
    session = BridgeChargeSession()
    assert not _prepare(session, data={"battery_capacity": 0})
    assert session.status == "waiting_for_data"
    assert session.attributes["reason"] == "invalid_battery_state"
    assert session.attributes["shortfall_kwh"] is None


@pytest.mark.parametrize(
    "observation",
    [
        {},
        _observation(observed_at=None),
        _observation(observed_at="unavailable"),
        _observation(observed_at=NOW.replace(tzinfo=None).isoformat()),
        _observation(NOW - timedelta(seconds=5.01)),
        _observation(NOW + timedelta(microseconds=1)),
        _observation(average_discharge_w=0),
        _observation(average_discharge_w=-1),
        _observation(observation_minutes=0.99),
        _observation(observation_minutes=15.01),
    ],
)
def test_missing_invalid_or_stale_observation_rejects_new_plan(
    observation: dict[str, Any],
) -> None:
    session = BridgeChargeSession()
    assert not _prepare(session, observation=observation)
    assert session.plan is None
    assert session.status == "waiting_for_data"
    assert session.attributes == {"reason": "consumption_missing"}


@pytest.mark.parametrize("key", ["average_discharge_w", "observation_minutes"])
@pytest.mark.parametrize("invalid", [None, True, "10", float("inf"), float("nan")])
def test_invalid_observation_numbers_are_rejected(key: str, invalid: Any) -> None:
    session = BridgeChargeSession()
    assert not _prepare(session, observation=_observation(**{key: invalid}))
    assert session.status == "waiting_for_data" and session.plan is None


@pytest.mark.parametrize("minutes", [1, 15])
def test_five_second_freshness_and_observation_duration_boundaries_are_valid(
    minutes: float,
) -> None:
    session = BridgeChargeSession()
    assert _prepare(
        session,
        observation=_observation(
            NOW - timedelta(seconds=5), observation_minutes=minutes
        ),
    )
    assert session.status == "planned"
    assert session.attributes["observation_minutes"] == minutes


def test_missing_fresh_observation_removes_previously_scheduled_plan() -> None:
    session = BridgeChargeSession()
    assert not _prepare(session, data={"battery_soc": 25})
    assert session.plan is not None
    assert not _prepare(session, now=NOW + timedelta(seconds=10), observation={})
    assert session.plan is None
    assert session.status == "waiting_for_data"


def test_reset_clears_execution_and_explanation() -> None:
    session = _started()
    session.reset("off", "disabled")
    assert session.status == "off"
    assert session.plan is None and not session.started
    assert session.completed_at is None
    assert session.attributes == {"reason": "disabled"}


@pytest.mark.parametrize("path", ["regular", "data_gap"])
@pytest.mark.parametrize("soc,shortfall", [(30, 1.2), (42, 0)])
def test_completion_uses_frozen_pv_horizon_and_measured_energy(
    path: str, soc: float, shortfall: float
) -> None:
    """REQ-BRIDGE-CHARGE: Both completion paths assess the same frozen plan."""
    session = _started()
    assert session.plan is not None and session.plan.end is not None
    deadline = session.plan.end
    if path == "regular":
        assert not _prepare(
            session,
            now=deadline,
            pv_start=PV_START + timedelta(hours=5),
            observation={},
            data={"battery_soc": soc},
        )
    else:
        session.wait_for_data(
            deadline, "pv_start_missing", data=BATTERY | {"battery_soc": soc}
        )
        assert session.attributes["data_gap_reason"] == "pv_start_missing"
    assert session.status == ("insufficient" if shortfall else "complete")
    assert session.attributes["shortfall_kwh"] == pytest.approx(shortfall)
    assert session.attributes["completed_at"] == deadline.isoformat()
    assert session.attributes["completion_evaluated_at"] == deadline.isoformat()
    assert session.attributes["pv_start"] == PV_START.isoformat()
    assert not session.started


@pytest.mark.parametrize("key", ["battery_soc", "battery_soc_min", "battery_capacity"])
@pytest.mark.parametrize("invalid", [None, True, "10", float("inf"), float("nan")])
def test_completion_waits_for_valid_measurements_then_assesses_once(
    key: str, invalid: Any
) -> None:
    """REQ-BRIDGE-CHARGE: Deferred energy is unknown, with a dated recovery verdict."""
    session = _started()
    assert session.plan is not None and session.plan.end is not None
    deadline = session.plan.end
    session.wait_for_data(
        deadline, "measurements_missing", data=BATTERY | {key: invalid}
    )
    assert session.status == "waiting_for_data"
    assert session.attributes["reason"] == "measurements_missing"
    assert session.attributes["shortfall_kwh"] is None
    assert session.attributes["completed_at"] == deadline.isoformat()
    assert session.attributes["completion_evaluated_at"] is None
    recovered = deadline + timedelta(minutes=2)
    assert not _prepare(
        session, now=recovered, observation={}, data={"battery_soc": 30}
    )
    assert session.status == "insufficient"
    assert session.attributes["shortfall_kwh"] == pytest.approx(1.2 - 1 / 60)
    assert session.attributes["completion_evaluated_at"] == recovered.isoformat()
    assert session.completed_at == deadline
    attributes = dict(session.attributes)
    session.wait_for_data(recovered + timedelta(minutes=1), "pv_start_missing")
    assert session.attributes == attributes


def test_deferred_completion_keeps_cooldown_when_pv_recovers() -> None:
    """REQ-BRIDGE-CHARGE: Completing a gap must not reuse precharge history."""
    session = BridgeChargeSession()
    assert _prepare(session, pv_start=NOW + timedelta(minutes=2), max_soc=10.1)
    session.mark_started()
    assert session.plan is not None and session.plan.end is not None
    plan = session.plan
    deadline = plan.end
    session.wait_for_data(deadline, "measurements_missing")
    assert session.attributes["shortfall_kwh"] is None
    assert not _prepare(session, now=deadline + timedelta(seconds=59))
    assert session.plan is plan
    assert session.attributes["shortfall_kwh"] is not None
    assert session.completed_at == deadline
    assert _prepare(session, now=deadline + timedelta(seconds=60))
    assert session.plan is not plan
    assert session.completed_at is None
    assert "data_gap_reason" not in session.attributes
    assert "completed_at" not in session.attributes


def test_configuration_change_discards_deferred_completion() -> None:
    """REQ-BRIDGE-CHARGE: Revocation invalidates both execution and later verdicts."""
    session = _started()
    assert session.plan is not None and session.plan.end is not None
    deadline = session.plan.end
    session.wait_for_data(deadline, "measurements_missing")
    session.sync_configuration("changed_configuration")
    assert not _prepare(session, now=deadline + timedelta(seconds=1), observation={})
    assert session.plan is None and session.completed_at is None
    assert session.attributes == {"reason": "consumption_missing"}


def test_finished_verdict_does_not_acquire_later_unrelated_data_gap() -> None:
    """REQ-BRIDGE-CHARGE: A later outage cannot rewrite the finished charge."""
    session = _started()
    assert session.plan is not None and session.plan.end is not None
    deadline = session.plan.end
    assert not _prepare(session, now=deadline, observation={}, data={"battery_soc": 42})
    attributes = dict(session.attributes)
    assert "data_gap_reason" not in attributes
    session.wait_for_data(deadline + timedelta(seconds=1), "pv_start_missing")
    assert session.status == "complete"
    assert session.attributes == attributes
