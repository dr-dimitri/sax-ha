"""REQ-EXTENDED-MODE-RESILIENCE: communication errors in the SunSpec sequence."""

from __future__ import annotations

import logging
from unittest.mock import AsyncMock, MagicMock, call, patch

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from pymodbus.exceptions import ModbusIOException

from custom_components.sax_power import async_setup_entry
from custom_components.sax_power.const import (
    DOMAIN,
    MODBUS_RETRIES,
    MODBUS_TIMEOUT,
    REG_SUN_IC_CONTROL_MODE,
    REG_SUN_IC_POWER_SETPOINT_PCT,
    SUN_IC_COMM_BACKOFF_INITIAL,
    SUN_IC_COMM_BACKOFF_MAX,
    SUN_IC_CONTROL_MODE_SETPOINT,
    SUN_IC_CONTROL_MODE_SMARTMETER,
)
from custom_components.sax_power.coordinator import SaxPowerCoordinator
from tests.ha import MockConfigEntry

MODE_1 = call(
    address=REG_SUN_IC_CONTROL_MODE, value=SUN_IC_CONTROL_MODE_SETPOINT, device_id=100
)
MODE_0 = call(
    address=REG_SUN_IC_CONTROL_MODE, value=SUN_IC_CONTROL_MODE_SMARTMETER, device_id=100
)
SETPOINT_0 = call(address=REG_SUN_IC_POWER_SETPOINT_PCT, value=0, device_id=100)


class Clock:
    """Controllable replacement for time.monotonic."""

    def __init__(self) -> None:
        self.now = 1000.0

    def __call__(self) -> float:
        return self.now


def _ok() -> MagicMock:
    result = MagicMock()
    result.isError.return_value = False
    return result


def _timeout() -> ModbusIOException:
    return ModbusIOException(
        "No response received after 2 retries, continue with next request"
    )


@pytest.fixture
def clock():
    clock = Clock()
    with patch("custom_components.sax_power.coordinator.monotonic", new=clock):
        yield clock


@pytest.fixture
def coordinator(hass: HomeAssistant, clock: Clock) -> SaxPowerCoordinator:
    client = MagicMock()
    client.connected = True
    client.connect = AsyncMock(return_value=True)
    client.write_register = AsyncMock(return_value=_ok())
    coordinator = SaxPowerCoordinator(
        hass,
        client,
        slave_id=64,
        slave_id_extended=100,
        scan_interval=10,
        entry_id="comm_backoff",
    )
    coordinator.data = {"ic_max_power_reference": 4600}
    return coordinator


async def test_timeout_rolls_back_and_spaces_out_new_sequences(
    coordinator: SaxPowerCoordinator, clock: Clock
) -> None:
    """A missing answer suspends mode 1 with a doubling, capped backoff."""
    client = coordinator.client
    client.write_register.side_effect = [_ok(), _timeout(), _ok()]

    with pytest.raises(HomeAssistantError, match="30 s ausgesetzt"):
        await coordinator.async_start_sun_charge(0)
    assert client.write_register.await_args_list == [MODE_1, SETPOINT_0, MODE_0]
    assert not coordinator._sun_charge_reset_required

    client.write_register.reset_mock(side_effect=True)
    clock.now += SUN_IC_COMM_BACKOFF_INITIAL - 1
    with pytest.raises(HomeAssistantError, match="noch 1 s ausgesetzt"):
        await coordinator.async_start_sun_charge(0)
    client.write_register.assert_not_awaited()
    assert not coordinator.sun_charge_active
    writer = coordinator.charge_control_diagnostics["writer"]
    assert writer["communication_failures"] == 1
    assert writer["communication_backoff_s"] == 1.0

    clock.now += 1
    client.write_register.side_effect = [_timeout()]
    with pytest.raises(HomeAssistantError, match="60 s ausgesetzt"):
        await coordinator.async_start_sun_charge(0)
    assert client.write_register.await_args_list == [MODE_1]

    for _ in range(5):
        clock.now += SUN_IC_COMM_BACKOFF_MAX
        client.write_register.side_effect = [_timeout()]
        with pytest.raises(HomeAssistantError, match="ausgesetzt"):
            await coordinator.async_start_sun_charge(0)
    assert coordinator._sun_comm_backoff_until == clock.now + SUN_IC_COMM_BACKOFF_MAX

    clock.now += SUN_IC_COMM_BACKOFF_MAX
    client.write_register.reset_mock(side_effect=True)
    await coordinator.async_start_sun_charge(0)
    assert client.write_register.await_args_list == [MODE_1, SETPOINT_0]
    assert coordinator.sun_charge_active
    writer = coordinator.charge_control_diagnostics["writer"]
    assert writer["communication_failures"] == 0
    assert writer["communication_backoff_s"] is None
    await coordinator.async_shutdown()


async def test_pending_reset_keeps_priority_during_backoff(
    coordinator: SaxPowerCoordinator,
) -> None:
    """Mode 0 is retried while mode 1 stays suspended."""
    client = coordinator.client
    client.write_register.side_effect = [_ok(), _timeout(), _timeout()]
    with pytest.raises(HomeAssistantError, match="Rücksetzauftrag bleibt aktiv"):
        await coordinator.async_start_sun_charge(0)
    assert coordinator._sun_charge_reset_required

    client.write_register.reset_mock(side_effect=True)
    client.write_register.side_effect = [_timeout()]
    with pytest.raises(HomeAssistantError, match="ausgesetzt"):
        await coordinator.async_start_sun_charge(0)
    assert client.write_register.await_args_list == [MODE_0]
    assert coordinator._sun_charge_reset_required

    client.write_register.reset_mock(side_effect=True)
    with pytest.raises(HomeAssistantError, match="ausgesetzt"):
        await coordinator.async_start_sun_charge(0)
    assert client.write_register.await_args_list == [MODE_0]
    assert not coordinator._sun_charge_reset_required
    assert coordinator._sun_charge_commanded_mode == SUN_IC_CONTROL_MODE_SMARTMETER


async def test_device_rejection_starts_no_backoff(
    coordinator: SaxPowerCoordinator,
) -> None:
    """An answered exception proves a reachable device; no backoff."""
    client = coordinator.client
    rejection = MagicMock()
    rejection.isError.return_value = True
    client.write_register.side_effect = [_ok(), rejection, _ok()]
    with pytest.raises(HomeAssistantError, match="40049 fehlgeschlagen"):
        await coordinator.async_start_sun_charge(0)
    assert coordinator._sun_comm_backoff_until is None

    client.write_register.reset_mock(side_effect=True)
    await coordinator.async_start_sun_charge(0)
    assert client.write_register.await_args_list == [MODE_1, SETPOINT_0]
    await coordinator.async_shutdown()


async def test_revoked_permission_is_reported_as_info_abort(
    coordinator: SaxPowerCoordinator, caplog: pytest.LogCaptureFixture
) -> None:
    """A permission ending during the mode ACK is no write failure."""
    client = coordinator.client

    async def write(*, address: int, value: int, device_id: int) -> MagicMock:
        if address == REG_SUN_IC_CONTROL_MODE and value == 1:
            coordinator._charge_soc_unavailable = True
        return _ok()

    client.write_register.side_effect = write
    caplog.set_level(logging.INFO)
    with pytest.raises(HomeAssistantError, match="Ladefreigabe während der Sequenz"):
        await coordinator.async_start_sun_charge(-1000)

    assert client.write_register.await_args_list == [MODE_1, MODE_0]
    assert coordinator._sun_comm_backoff_until is None
    assert not coordinator._sun_charge_reset_required
    records = [r for r in caplog.records if "Sollwertsequenz" in r.getMessage()]
    assert [r.levelno for r in records] == [logging.INFO]
    assert "ohne gültigen Basic-Mode-SOC" in records[0].getMessage()
    assert "Schreiben von Register 40049" not in records[0].getMessage()


async def test_failed_connect_sends_nothing_and_starts_backoff(
    coordinator: SaxPowerCoordinator,
) -> None:
    """pymodbus reports a failed connect as False; no write may follow."""
    client = coordinator.client
    client.connected = False
    client.connect = AsyncMock(return_value=False)

    with pytest.raises(HomeAssistantError, match="konnte nicht aufgebaut werden"):
        await coordinator.async_start_sun_charge(0)

    client.write_register.assert_not_awaited()
    assert coordinator._sun_comm_failures == 1
    assert coordinator._sun_comm_backoff_until is not None


async def test_client_uses_bounded_timeout_and_retries(hass: HomeAssistant) -> None:
    """A single unanswered request must not block reads for 12 s."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            "host": "192.0.2.10",
            "port": 502,
            "slave_id_basic": 64,
            "slave_id_extended": 100,
            "scan_interval": 10,
        },
        entry_id="entry",
    )
    entry.add_to_hass(hass)
    factory = MagicMock(side_effect=RuntimeError("stop after construction"))
    with (
        patch("custom_components.sax_power.AsyncModbusTcpClient", new=factory),
        pytest.raises(RuntimeError, match="stop after construction"),
    ):
        await async_setup_entry(hass, entry)

    kwargs = factory.call_args.kwargs
    assert kwargs["timeout"] == MODBUS_TIMEOUT
    assert kwargs["retries"] == MODBUS_RETRIES
    assert MODBUS_TIMEOUT * (MODBUS_RETRIES + 1) * 3 < 30


async def test_failed_rollback_after_revoked_permission_starts_backoff_and_logs_error(
    coordinator: SaxPowerCoordinator, caplog: pytest.LogCaptureFixture
) -> None:
    """A communication error during rollback must escalate to ERROR and backoff."""
    client = coordinator.client

    async def write(*, address: int, value: int, device_id: int) -> MagicMock:
        if address == REG_SUN_IC_CONTROL_MODE and value == 1:
            coordinator._charge_soc_unavailable = True
            return _ok()
        raise _timeout()

    client.write_register.side_effect = write
    caplog.set_level(logging.INFO)
    with pytest.raises(HomeAssistantError, match="Rücksetzauftrag bleibt aktiv"):
        await coordinator.async_start_sun_charge(-1000)

    assert client.write_register.await_args_list == [MODE_1, MODE_0]
    assert coordinator._sun_charge_reset_required is True
    assert coordinator._sun_comm_failures == 1
    assert coordinator._sun_comm_backoff_until is not None
    records = [r for r in caplog.records if "Sollwertsequenz" in r.getMessage()]
    assert [r.levelno for r in records] == [logging.ERROR]
    assert "30 s ausgesetzt" in records[0].getMessage()


async def test_tiny_remaining_backoff_never_reports_zero_seconds(
    coordinator: SaxPowerCoordinator, clock: Clock
) -> None:
    """Sub-50ms remaining backoff stays positive and reports at least 1 s."""
    client = coordinator.client
    client.write_register.side_effect = [_timeout()]
    with pytest.raises(HomeAssistantError, match="30 s ausgesetzt"):
        await coordinator.async_start_sun_charge(0)

    clock.now += SUN_IC_COMM_BACKOFF_INITIAL - 0.04
    with pytest.raises(HomeAssistantError, match="noch 1 s ausgesetzt"):
        await coordinator.async_start_sun_charge(0)
    assert (
        coordinator.charge_control_diagnostics["writer"]["communication_backoff_s"]
        == 0.1
    )


async def test_periodic_loop_logs_sequence_error_without_traceback(
    coordinator: SaxPowerCoordinator, caplog: pytest.LogCaptureFixture
) -> None:
    """Already-reported sequence failures emit no second traceback in the loop."""
    client = coordinator.client
    client.write_register.side_effect = [_ok(), _timeout(), _ok()]
    caplog.set_level(logging.WARNING)
    with (
        patch("custom_components.sax_power.coordinator.asyncio.sleep", new=AsyncMock()),
        pytest.raises(HomeAssistantError),
    ):
        await coordinator._async_sun_charge_loop()

    loop_records = [
        r for r in caplog.records if "periodischer Schreibvorgang" in r.getMessage()
    ]
    assert [r.levelno for r in loop_records] == [logging.WARNING]
    assert loop_records[0].exc_info is None
