"""Tariff-independent charging to bridge consumption until PV production."""

from __future__ import annotations

import math
from collections.abc import Callable, Sequence
from dataclasses import dataclass, replace
from datetime import UTC, datetime, timedelta
from enum import StrEnum

from .charge_curve import GridChargeCurve
from .consumption import QUARTER, LoadProfile, quarter

_ENERGY_EPSILON = 1e-6
_START_BUFFER_HOURS = 10 / 60
DEFAULT_MIN_BRIDGE_CHARGE_ENERGY_WH = 1000


class BridgeChargeStatus(StrEnum):
    """Whether one bounded charge can cover the complete bridge."""

    PLANNED = "planned"
    NOT_NEEDED = "not_needed"
    INSUFFICIENT = "insufficient"
    UNAVAILABLE = "unavailable"


@dataclass(frozen=True, slots=True)
class ChargeWindow:
    """An explicitly permitted interval with an optional comparable price."""

    start: datetime
    end: datetime
    price: float | None = None


@dataclass(frozen=True, slots=True)
class BridgeChargePlan:
    """One charge, or a reason it cannot cover the consumption before PV.

    Times are UTC. ``required_energy_wh`` includes the reserve due at PV start.
    ``charge_energy_wh`` is battery energy added by this charge. Consumption
    supplied directly from the grid during charging also reduces the deficit.
    ``missing_energy_wh`` includes any gap before the charge starts. An
    insufficient plan can therefore contain a useful executable partial charge,
    but does not promise uninterrupted coverage. Unavailable plans have no
    energy estimates. Unknown prices rank after explicitly supplied prices.
    ``latest_end`` is the hard deadline for reaching the minimum SOC gain.
    """

    status: BridgeChargeStatus
    discharge_until: datetime | None = None
    start: datetime | None = None
    end: datetime | None = None
    target_soc: float | None = None
    required_energy_wh: float | None = None
    charge_energy_wh: float | None = None
    missing_energy_wh: float | None = None
    price: float | None = None
    reason: str | None = None
    latest_end: datetime | None = None
    minimum_target_soc: float | None = None

    def limit_to_demand(
        self,
        *,
        now: datetime,
        demand_after_hold_wh: float,
        floor_soc: float,
        curve: GridChargeCurve,
    ) -> BridgeChargePlan:
        """Shorten a started charge protected beyond its end (REQ-BRIDGE-CHARGE).

        The grid supplies the house continuously through the confirmed hold.
        Keep the original start, minimum gain and hard deadline. A later SOC
        measurement must not move the starting point of the charge curve.
        """
        if (
            self.start is None
            or self.end is None
            or self.target_soc is None
            or self.charge_energy_wh is None
        ):
            return self
        wh_per_percent = curve.capacity_wh / 100
        start_soc = self.target_soc - self.charge_energy_wh / wh_per_percent
        needed_soc = floor_soc + demand_after_hold_wh / wh_per_percent
        target = min(
            self.target_soc,
            max(self.minimum_target_soc or start_soc, needed_soc),
        )
        missing = max(0.0, needed_soc - target) * wh_per_percent
        complete = missing <= _ENERGY_EPSILON
        duration = timedelta(seconds=curve.seconds_between(start_soc, target))
        return replace(
            self,
            status=(
                BridgeChargeStatus.PLANNED
                if complete
                else BridgeChargeStatus.INSUFFICIENT
            ),
            end=min(self.end, max(now, self.start + duration)),
            target_soc=target,
            required_energy_wh=max(0.0, needed_soc - start_soc) * wh_per_percent,
            charge_energy_wh=(target - start_soc) * wh_per_percent,
            missing_energy_wh=0.0 if complete else missing,
            reason=None if complete else self.reason,
        )


def _finite(value: object) -> bool:
    if not isinstance(value, int | float) or isinstance(value, bool):
        return False
    try:
        return math.isfinite(value)
    except OverflowError:
        return False


def _aware(value: object) -> bool:
    return isinstance(value, datetime) and value.utcoffset() is not None


def energy_above_buffer_wh(
    capacity_wh: float, soc: float, min_soc: float, soc_buffer: float
) -> float:
    """A negative balance is energy needed to restore the requested reserve."""
    return capacity_wh / 100 * (soc - max(min_soc, soc_buffer))


def _merged_windows(windows: Sequence[ChargeWindow]) -> list[ChargeWindow]:
    """Join artificial boundaries without extending a permitted price interval."""
    by_price: dict[float | None, list[ChargeWindow]] = {}
    for window in windows:
        by_price.setdefault(window.price, []).append(
            ChargeWindow(
                window.start.astimezone(UTC), window.end.astimezone(UTC), window.price
            )
        )
    merged: list[ChargeWindow] = []
    for group in by_price.values():
        current = sorted(group, key=lambda window: window.start)[0]
        for window in sorted(group, key=lambda window: window.start)[1:]:
            if window.start <= current.end:
                current = ChargeWindow(
                    current.start, max(current.end, window.end), current.price
                )
            else:
                merged.append(current)
                current = window
        merged.append(current)
    return merged


@dataclass(frozen=True, slots=True)
class _ChargeBlock:
    start: float
    duration: float
    before_wh: float
    gain_wh: float


def _last_fit(start: float, end: float, fits: Callable[[float], bool]) -> float:
    """Last feasible instant for a monotone duration or charge constraint."""
    for _ in range(44):
        middle = (start + end) / 2
        if fits(middle):
            start = middle
        else:
            end = middle
    return start


@dataclass(frozen=True, slots=True)
class _BridgeDemand:
    discharge_w: float
    available_wh: float
    maximum_wh: float
    reserve_wh: float
    required_wh: float
    minimum_wh: float
    hours_to_buffer: float
    horizon: float
    start_at_open: bool
    origin: float
    profile: LoadProfile | None
    held_hours: float

    def consumed(self, hours: float) -> float:
        # A hold already confirmed before planning can overlap both the wait
        # and the charge. Never credit the overlap twice.
        if self.profile is None:
            return self.discharge_w * max(0.0, hours - self.held_hours)
        return max(
            0.0,
            self.profile.wh_at(self.origin + hours * 3600)
            - self.profile.wh_at(self.origin + self.held_hours * 3600),
        )

    def _profile_block(
        self,
        start: float,
        end: float,
        preferred: float,
        headroom: float,
        useful: float,
        power: float,
    ) -> _ChargeBlock:
        """REQ-BRIDGE-CHARGE: integrate before, during and after the actual block."""
        minimum = min(headroom, self.minimum_wh)

        def covers(at: float) -> bool:
            gain = power * (end - at)
            return (
                gain >= minimum
                and gain + self.consumed(end) - self.consumed(at) >= useful
            )

        latest = min(preferred, end)
        if not covers(latest):
            latest = _last_fit(start, latest, covers)
        begin = max(start, latest - _START_BUFFER_HOURS)

        def desired(at: float) -> float:
            base = self.consumed(at)
            duration = _last_fit(
                0,
                end - at,
                lambda d: power * d + self.consumed(at + d) - base <= useful,
            )
            return min(headroom, power * (end - at), max(minimum, power * duration))

        def needs_room(at: float) -> bool:
            # REQ-BRIDGE-CHARGE: waiting for headroom also shortens the
            # remaining window. Solve both bounds at the same instant.
            used = self.consumed(at)
            room = self.maximum_wh - max(0.0, self.available_wh - used)
            if room >= min(headroom, power * (end - at)):
                return False
            return room < minimum or (
                room + self.consumed(at + room / power) - used < useful
            )

        if needs_room(begin):
            begin = _last_fit(begin, end, needs_room)
        gain = desired(begin)
        before = max(0.0, self.available_wh - self.consumed(begin))
        gain = min(gain, self.maximum_wh - before)
        return _ChargeBlock(begin, gain / power, before, gain)

    def fit_window(
        self,
        start: float,
        end: float,
        min_soc: float,
        max_soc: float,
        curve: GridChargeCurve,
    ) -> _ChargeBlock | None:
        """Fit one continuous charge between tariff opening and deadline."""
        discharge = self.discharge_w
        if self.minimum_wh:
            while start < end:
                at_open_wh = max(0.0, self.available_wh - self.consumed(start))
                boundary = end
                rate = discharge
                if start < self.held_hours:
                    boundary = min(end, self.held_hours)
                    rate = 0.0
                elif self.profile is not None:
                    tick = quarter(self.origin + start * 3600)
                    boundary = min(end, (tick + QUARTER - self.origin) / 3600)
                    rate = self.profile.watts[(tick - self.profile.start) // QUARTER]
                wait = curve.wait_for_minimum(
                    start_soc=min_soc + at_open_wh / curve.capacity_wh * 100,
                    floor_soc=min_soc,
                    max_soc=max_soc,
                    gain_wh=self.minimum_wh,
                    discharge_w=0.0 if self.start_at_open else rate,
                    window_hours=end - start,
                )
                if wait is not None and start + wait <= boundary:
                    start += wait
                    break
                if self.start_at_open or boundary >= end or boundary <= start:
                    return None
                start = boundary
        headroom_limit = self.maximum_wh
        preferred = start if self.start_at_open else max(start, self.hours_to_buffer)
        if self.start_at_open or self.reserve_wh:
            # Waiting for more headroom must not drain the requested reserve.
            before = max(0.0, self.available_wh - self.consumed(preferred))
            headroom = self.maximum_wh - before
            if self.start_at_open or headroom > _ENERGY_EPSILON:
                headroom_limit = headroom
        headroom_by_end = self.maximum_wh - self.available_wh + self.consumed(end)
        if min(headroom_limit, headroom_by_end) <= 0:
            return None
        useful_wh = min(
            self.required_wh,
            self.consumed(self.horizon) - self.consumed(start) + self.reserve_wh,
        )

        def block_at_power(power: float) -> _ChargeBlock:
            if self.profile is not None or self.held_hours:
                return self._profile_block(
                    start, end, preferred, headroom_limit, useful_wh, power
                )
            # The grid also covers the house load while the battery charges.
            combined = power + discharge
            duration = min(
                max(self.minimum_wh / power, useful_wh / combined),
                end - start,
                headroom_limit / power,
                headroom_by_end / combined,
            )
            gain = power * duration
            room_at = (
                (self.available_wh - (self.maximum_wh - gain)) / discharge
                if discharge
                else start
            )
            desired = preferred
            if not self.start_at_open and not self.reserve_wh and discharge:
                # A partial charge can wait until its energy covers the rest.
                desired = max(desired, self.horizon - combined * duration / discharge)
            latest = min(end - duration, max(room_at, desired))
            begin = min(latest, max(start, room_at, latest - _START_BUFFER_HOURS))
            return _ChargeBlock(
                begin, duration, max(self.available_wh - discharge * begin, 0.0), gain
            )

        # Moving the start changes the initial SOC and hence the mean power.
        # Balance both together so the reported energy fits the actual window.
        lower, upper = 0.0, curve.fastest_power_w
        power = upper
        for _ in range(50):
            block = block_at_power(power)
            start_soc = min_soc + block.before_wh / curve.capacity_wh * 100
            target_soc = start_soc + block.gain_wh / curve.capacity_wh * 100
            curve_hours = curve.hours_between(start_soc, target_soc)
            if math.isclose(curve_hours, block.duration, rel_tol=1e-13, abs_tol=1e-14):
                break
            if curve_hours > block.duration:
                upper = power
            else:
                lower = power
            power = lower + (upper - lower) / 2

        if (
            self.profile is not None or self.held_hours
        ) and curve_hours > block.duration + 1e-9:
            return None
        if block.duration <= 0 or (
            block.gain_wh < self.minimum_wh - _ENERGY_EPSILON
            and self.maximum_wh - block.before_wh - block.gain_wh > _ENERGY_EPSILON
        ):
            return None
        return block


def plan_bridge_charge(
    *,
    now: datetime,
    pv_start: datetime,
    average_discharge_w: float,
    capacity_wh: float,
    soc: float,
    min_soc: float,
    max_soc: float,
    charge_power_w: float,
    windows: Sequence[ChargeWindow],
    minimum_charge_energy_wh: float = DEFAULT_MIN_BRIDGE_CHARGE_ENERGY_WH,
    soc_buffer: float = 0,
    reported_soc: float | None = None,
    profile: LoadProfile | None = None,
    discharge_hold_until: datetime | None = None,
) -> BridgeChargePlan:
    """Choose a charge and buffer its latest feasible start.

    Use the seasonal load profile when available, otherwise the measured
    time-weighted average. While charging, the grid supplies house consumption
    and the battery follows its SOC curve up to ``charge_power_w``.
    Aim to retain the absolute ``soc_buffer`` through PV start. Exclude only
    an already confirmed discharge hold, never an anticipated tariff end.

    A charge adds at least ``minimum_charge_energy_wh`` unless the SOC ceiling
    is reached first. A reported SOC of zero selects the earliest executable
    window at its opening. The more precise energy measurement ``soc`` can
    differ from the reported level. Otherwise, at equal coverage, prefer the
    SOC buffer, full minimum, price and latest start. The SOC ceiling, tariff
    interval and PV start bound every charge.
    """
    unavailable = BridgeChargeStatus.UNAVAILABLE
    if (
        not _aware(now)
        or not _aware(pv_start)
        or (discharge_hold_until is not None and not _aware(discharge_hold_until))
    ):
        return BridgeChargePlan(unavailable, reason="invalid_time")
    now = now.astimezone(UTC)
    pv_start = pv_start.astimezone(UTC)
    if pv_start <= now:
        return BridgeChargePlan(unavailable, reason="pv_start_not_future")
    if not _finite(minimum_charge_energy_wh) or minimum_charge_energy_wh < 0:
        return BridgeChargePlan(unavailable, reason="invalid_minimum_charge_energy")
    if reported_soc is None:
        reported_soc = soc
    values = (
        average_discharge_w,
        capacity_wh,
        soc,
        reported_soc,
        min_soc,
        max_soc,
        soc_buffer,
        charge_power_w,
    )
    if not all(_finite(value) for value in values) or not (
        average_discharge_w >= 0
        and capacity_wh > 0
        and charge_power_w > 0
        and 0 <= min_soc <= max_soc <= 100
        and min_soc <= soc <= 100
        and 0 <= reported_soc <= 100
        and 0 <= soc_buffer <= 100
    ):
        return BridgeChargePlan(unavailable, reason="invalid_battery_state")
    if not isinstance(windows, Sequence) or any(
        not isinstance(window, ChargeWindow)
        or not _aware(window.start)
        or not _aware(window.end)
        or window.start.astimezone(UTC) >= window.end.astimezone(UTC)
        or (window.price is not None and not _finite(window.price))
        for window in windows
    ):
        return BridgeChargePlan(unavailable, reason="invalid_window")

    horizon = (pv_start - now).total_seconds() / 3600
    discharge_start = now
    if discharge_hold_until is not None:
        discharge_start = max(now, discharge_hold_until.astimezone(UTC))
    held_hours = (discharge_start - now).total_seconds() / 3600
    if profile is not None and (
        profile.start != quarter(now.timestamp())
        or profile.start + len(profile.watts) * QUARTER < pv_start.timestamp()
    ):
        return BridgeChargePlan(unavailable, reason="invalid_profile")
    if profile is not None and len(set(profile.watts)) == 1:
        # A flat forecast has an exact closed-form solution, including the
        # original tie-breaking between equivalent partial charges.
        average_discharge_w = profile.watts[0]
        profile = None
    available = capacity_wh / 100 * (soc - min_soc)
    above_buffer = energy_above_buffer_wh(capacity_wh, soc, min_soc, soc_buffer)
    reserve = capacity_wh / 100 * max(0.0, soc_buffer - min_soc)
    maximum = capacity_wh / 100 * (max_soc - min_soc)
    discharge = average_discharge_w
    power = charge_power_w
    demand = (
        profile.energy(discharge_start, pv_start)
        if profile
        else discharge * max(0.0, horizon - held_hours)
    )
    required = max(demand - above_buffer, 0.0)
    if not all(
        _finite(value) for value in (required, available, maximum, power + discharge)
    ):
        return BridgeChargePlan(unavailable, reason="invalid_battery_state")
    discharge_until = None
    if profile is not None:
        hours = held_hours + profile.hours_until(discharge_start.timestamp(), available)
        if hours <= horizon:
            discharge_until = now + timedelta(hours=hours)
    elif discharge > 0:
        # The useful forecast can extend beyond PV start; datetime's finite
        # range is not a reason to reject an otherwise valid no-charge result.
        try:
            discharge_until = discharge_start + timedelta(hours=available / discharge)
        except OverflowError:
            pass
    if required <= _ENERGY_EPSILON:
        return BridgeChargePlan(
            BridgeChargeStatus.NOT_NEEDED,
            discharge_until=discharge_until,
            required_energy_wh=0.0,
            charge_energy_wh=0.0,
            missing_energy_wh=0.0,
        )

    start_at_window_open = reported_soc == 0
    hours_to_buffer = max(above_buffer, 0.0) / discharge if discharge else 0.0
    if profile is not None:
        hours_to_buffer = profile.hours_until(discharge_start.timestamp(), above_buffer)
    if above_buffer > 0:
        hours_to_buffer += held_hours
    curve = GridChargeCurve(capacity_wh, power)
    bridge = _BridgeDemand(
        discharge_w=discharge,
        available_wh=available,
        maximum_wh=maximum,
        reserve_wh=reserve,
        required_wh=required,
        minimum_wh=minimum_charge_energy_wh,
        hours_to_buffer=hours_to_buffer,
        horizon=horizon,
        start_at_open=start_at_window_open,
        origin=now.timestamp(),
        profile=profile,
        held_hours=held_hours,
    )
    candidates: list[BridgeChargePlan] = []
    for window in _merged_windows(windows):
        start = max(0.0, (window.start.astimezone(UTC) - now).total_seconds() / 3600)
        end = min(horizon, (window.end.astimezone(UTC) - now).total_seconds() / 3600)
        if start >= end:
            continue
        block = bridge.fit_window(start, end, min_soc, max_soc, curve)
        if block is None:
            continue
        charged = block.gain_wh
        before_charge = block.before_wh
        # Surplus from the minimum charge cannot cover a gap before charging.
        missing = max(
            bridge.consumed(block.start) - available,
            required
            - charged
            - (
                bridge.consumed(block.start + block.duration)
                - bridge.consumed(block.start)
            ),
            0.0,
        )
        complete = missing <= _ENERGY_EPSILON
        target_soc = min(
            max_soc, min_soc + (before_charge + charged) / capacity_wh * 100
        )
        candidates.append(
            BridgeChargePlan(
                (
                    BridgeChargeStatus.PLANNED
                    if complete
                    else BridgeChargeStatus.INSUFFICIENT
                ),
                discharge_until=discharge_until,
                start=now + timedelta(hours=block.start),
                end=now + timedelta(hours=block.start + block.duration),
                target_soc=target_soc,
                required_energy_wh=required,
                charge_energy_wh=charged,
                missing_energy_wh=0.0 if complete else missing,
                price=window.price,
                reason=None if complete else "window_or_capacity_insufficient",
                latest_end=min(pv_start, window.end),
                minimum_target_soc=(
                    min(
                        target_soc,
                        min_soc
                        + (before_charge + minimum_charge_energy_wh)
                        / capacity_wh
                        * 100,
                    )
                    if minimum_charge_energy_wh
                    else None
                ),
            )
        )
    if not candidates:
        return BridgeChargePlan(
            BridgeChargeStatus.INSUFFICIENT,
            discharge_until=discharge_until,
            required_energy_wh=required,
            charge_energy_wh=0.0,
            missing_energy_wh=required,
            reason="no_usable_window",
        )
    return min(
        candidates,
        key=lambda plan: (
            plan.start if start_at_window_open else now,
            plan.missing_energy_wh,
            (
                max(0.0, (plan.start - now).total_seconds() - hours_to_buffer * 3600)
                if reserve
                else 0.0
            ),
            plan.charge_energy_wh < minimum_charge_energy_wh - _ENERGY_EPSILON,
            float("inf") if plan.price is None else plan.price,
            -plan.start.timestamp(),
        ),
    )
