"""Shared helper for tests that retry after a Modbus communication error."""

from __future__ import annotations

from custom_components.sax_power.coordinator import SaxPowerCoordinator


def expire_sun_comm_backoff(coordinator: SaxPowerCoordinator) -> None:
    """REQ-EXTENDED-MODE-RESILIENCE: let the communication backoff elapse.

    The failure counter stays, so a further failure still doubles the delay.
    """
    coordinator._sun_comm_backoff_until = None
