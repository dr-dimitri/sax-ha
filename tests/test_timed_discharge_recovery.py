"""REQ-TIMED-SOC-CHARGE: device write failures preserve control safety and recover."""

from __future__ import annotations

import asyncio
from unittest.mock import AsyncMock, MagicMock, call, patch

import pytest
from homeassistant.exceptions import HomeAssistantError
from pymodbus.exceptions import ModbusException
from pymodbus.pdu.register_message import ReadHoldingRegistersResponse

from custom_components.sax_power.const import (
    CONF_ECONOMICS_TARIFF_TYPE,
    READ_BLOCK_EXT_COUNT,
    READ_BLOCK_EXT_START,
    REG_SUN_IC_CONTROL_MODE,
    REG_SUN_IC_POWER_SETPOINT_PCT,
    SUN_IC_CONTROL_MODE_SETPOINT,
    SUN_IC_CONTROL_MODE_SMARTMETER,
)
from custom_components.sax_power.coordinator import SaxPowerCoordinator

from .sun_comm import expire_sun_comm_backoff
from .test_timed_discharge_coordinator import (
    EXPIRES,
    _confirm_grid_charge,
    _evaluate,
    _reach_target_with_pv,
    _sample,
)
from .test_timed_discharge_coordinator import (
    charge_system as charge_system,
)


@pytest.mark.parametrize(
    ("failed_phase", "reset_required"),
    [
        ("mode", False),
        ("setpoint", False),
        ("rollback", True),
    ],
)
async def test_failed_device_phase_retains_reset_request_and_recovers_on_poll(
    charge_system: tuple[SaxPowerCoordinator, MagicMock],
    failed_phase: str,
    reset_required: bool,
) -> None:
    """REQ-TIMED-SOC-CHARGE: failed writes retain the reset request for retry."""
    coordinator, client = charge_system
    coordinator._timed_charge_enabled = True
    success = client.write_register.return_value
    client.write_register.side_effect = {
        "mode": [ModbusException("Modus abgelehnt")],
        "setpoint": [success, ModbusException("Sollwert abgelehnt"), success],
        "rollback": [
            success,
            ModbusException("Sollwert abgelehnt"),
            ModbusException("Rücksetzung abgelehnt"),
        ],
    }[failed_phase]

    with pytest.raises(HomeAssistantError):
        await _evaluate(coordinator)

    assert coordinator._sun_charge_reset_required is reset_required
    assert not coordinator.sun_charge_active
    writes = [
        (call.kwargs["address"], call.kwargs["value"])
        for call in client.write_register.await_args_list
    ]
    assert writes[0] == (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SETPOINT)
    if failed_phase != "mode":
        assert writes[1][0] == REG_SUN_IC_POWER_SETPOINT_PCT
        assert writes[-1] == (
            REG_SUN_IC_CONTROL_MODE,
            SUN_IC_CONTROL_MODE_SMARTMETER,
        )
    if failed_phase == "setpoint":
        assert coordinator.data["ic_control_mode"] == SUN_IC_CONTROL_MODE_SMARTMETER

    coordinator._clear_sun_charge_active_flags()
    coordinator._publish_charge_state(coordinator.data)

    client.write_register.side_effect = None
    expire_sun_comm_backoff(coordinator)
    await _evaluate(coordinator)
    assert coordinator.sun_charge_active
    for _ in range(2):
        _sample(coordinator, storage_power_active=-2000, smartmeter_power=2300)
        await _evaluate(coordinator)
    assert coordinator._timed_charge_enabled


async def test_failed_hold_after_disable_is_retried(
    charge_system: tuple[SaxPowerCoordinator, MagicMock],
) -> None:
    """REQ-TIMED-SOC-CHARGE: a failed hold retains the zero-power request."""
    coordinator, client = charge_system
    await _confirm_grid_charge(coordinator)
    client.write_register.side_effect = ModbusException("Rücksetzung abgelehnt")

    with pytest.raises(HomeAssistantError):
        await coordinator.async_set_timed_charge_enabled(False)

    assert coordinator._sun_charge_reset_required
    assert not coordinator.sun_charge_active
    assert not coordinator._timed_charge_enabled

    client.write_register.side_effect = None
    expire_sun_comm_backoff(coordinator)
    await _evaluate(coordinator)

    assert coordinator._sun_charge_timed_discharge
    assert coordinator._sun_charge_power == 0
    assert not coordinator._timed_charge_enabled


@pytest.mark.parametrize(
    ("reference", "scale"),
    [
        (None, 0),
        (0, 0),
        (float("nan"), 0),
        (4600, None),
        (4600, True),
        (4600, 0x8000),
    ],
)
async def test_invalid_control_data_prevents_any_mode_write(
    charge_system: tuple[SaxPowerCoordinator, MagicMock],
    reference: float | int | None,
    scale: int | None,
) -> None:
    """REQ-TIMED-SOC-CHARGE: invalid device data prevents all writes."""
    coordinator, client = charge_system
    coordinator._timed_charge_enabled = True
    coordinator.data["ic_max_power_reference"] = reference
    coordinator._ic_power_setpoint_sf_raw = scale

    with pytest.raises(HomeAssistantError):
        await _evaluate(coordinator)

    assert not coordinator.sun_charge_active
    client.write_register.assert_not_awaited()

    coordinator.data["ic_max_power_reference"] = 4600
    coordinator._ic_power_setpoint_sf_raw = 0
    await _evaluate(coordinator)

    assert coordinator.sun_charge_active
    assert coordinator._timed_charge_enabled


async def test_periodic_setpoint_failure_preserves_hold_and_recovers_on_poll(
    charge_system: tuple[SaxPowerCoordinator, MagicMock],
) -> None:
    """REQ-TIMED-SOC-CHARGE: background failure preserves protection for retry."""
    coordinator, client = charge_system
    await _reach_target_with_pv(coordinator)
    proof = coordinator._timed_discharge_state
    await coordinator._async_cancel_sun_charge_task()
    success = client.write_register.return_value
    client.write_register.side_effect = [
        success,
        ModbusException("Periodischer Sollwert abgelehnt"),
        success,
    ]

    with patch(
        "custom_components.sax_power.coordinator.asyncio.sleep", new=AsyncMock()
    ):
        with pytest.raises(HomeAssistantError):
            await coordinator._async_sun_charge_loop()

    assert coordinator._timed_discharge_state == proof
    assert not coordinator.sun_charge_active
    assert coordinator.data["ic_control_mode"] == SUN_IC_CONTROL_MODE_SETPOINT
    client.write_register.assert_awaited_with(
        address=REG_SUN_IC_POWER_SETPOINT_PCT, value=0, device_id=100
    )

    client.write_register.side_effect = None
    expire_sun_comm_backoff(coordinator)
    _sample(coordinator, storage_power_active=0, smartmeter_power=400)
    await _evaluate(coordinator)

    assert coordinator._timed_discharge_state == proof
    assert coordinator.sun_charge_active


async def test_periodic_expiry_reset_failure_is_retried(
    charge_system: tuple[SaxPowerCoordinator, MagicMock],
) -> None:
    """REQ-TIMED-SOC-CHARGE: timer expiry retries failed resets."""
    coordinator, client = charge_system
    await _reach_target_with_pv(coordinator)
    await coordinator._async_cancel_sun_charge_task()
    client.write_register.reset_mock()
    client.write_register.side_effect = ModbusException("Timer-Rücksetzung abgelehnt")

    with (
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=EXPIRES,
        ),
        patch("custom_components.sax_power.coordinator.asyncio.sleep", new=AsyncMock()),
    ):
        with pytest.raises(HomeAssistantError):
            await coordinator._async_sun_charge_loop()

    assert coordinator._sun_charge_reset_required
    client.write_register.assert_awaited_once_with(
        address=REG_SUN_IC_CONTROL_MODE,
        value=SUN_IC_CONTROL_MODE_SMARTMETER,
        device_id=100,
    )

    client.write_register.side_effect = None
    with (
        patch(
            "custom_components.sax_power.coordinator.dt_util.utcnow",
            return_value=EXPIRES,
        ),
        patch(
            "custom_components.sax_power.coordinator.dt_util.now", return_value=EXPIRES
        ),
    ):
        await _evaluate(coordinator)

    assert not coordinator._sun_charge_reset_required
    assert not coordinator.sun_charge_active


async def test_tariff_change_ends_charging_but_keeps_zero_hold(
    charge_system: tuple[SaxPowerCoordinator, MagicMock],
) -> None:
    """REQ-VUE-ELECTRICITY-TARIFF: a new tariff cannot revoke existing protection."""
    coordinator, client = charge_system
    await _confirm_grid_charge(coordinator)
    client.write_register.reset_mock()

    await coordinator.async_apply_tariff_options(
        {CONF_ECONOMICS_TARIFF_TYPE: "time_of_use"}
    )
    if (task := coordinator._month_control_task) is not None:
        await asyncio.wait_for(task, 1)

    assert coordinator.sun_charge_active and coordinator._sun_charge_timed_discharge
    assert not coordinator._timed_charge_active
    assert coordinator._tariff_control_revision == coordinator._tariff_source_revision
    assert client.write_register.await_args_list == [
        call(
            address=REG_SUN_IC_CONTROL_MODE,
            value=SUN_IC_CONTROL_MODE_SETPOINT,
            device_id=100,
        ),
        call(address=REG_SUN_IC_POWER_SETPOINT_PCT, value=0, device_id=100),
    ]


async def test_sunspec_read_failure_preserves_basic_data_until_recovery(
    charge_system: tuple[SaxPowerCoordinator, MagicMock],
) -> None:
    """REQ-EXTENDED-MODE-RESILIENCE: SunSpec failure leaves basic reads working."""
    coordinator, client = charge_system
    coordinator._async_read_basic = AsyncMock(return_value={"soc": 39})
    coordinator._async_read_low_block = AsyncMock(return_value={})
    sunspec_response: ReadHoldingRegistersResponse | None = None

    def read_registers(
        *, address: int, count: int, device_id: int
    ) -> ReadHoldingRegistersResponse:
        assert device_id == 100
        if sunspec_response is None:
            raise ModbusException("SunSpec-Abfrage abgelehnt")
        return sunspec_response

    client.read_holding_registers = AsyncMock(side_effect=read_registers)
    sunspec_read = call(
        address=READ_BLOCK_EXT_START,
        count=READ_BLOCK_EXT_COUNT,
        device_id=100,
    )

    coordinator.data = await coordinator._async_update_data()

    assert not coordinator._extended_available
    assert coordinator.data["soc"] == 39
    client.write_register.assert_not_awaited()
    assert sunspec_read in client.read_holding_registers.await_args_list

    sunspec_response = ReadHoldingRegistersResponse(
        registers=[0] * READ_BLOCK_EXT_COUNT
    )
    coordinator.data = await coordinator._async_update_data()

    assert coordinator._extended_available
    assert [
        request
        for request in client.read_holding_registers.await_args_list
        if request.kwargs["device_id"] == coordinator.slave_id_extended
    ] == [sunspec_read, sunspec_read]


async def test_existing_hold_without_writer_preserves_proof(
    charge_system: tuple[SaxPowerCoordinator, MagicMock],
) -> None:
    """REQ-TIMED-SOC-CHARGE: retained proof survives a stopped writer."""
    coordinator, _ = charge_system
    await _confirm_grid_charge(coordinator)
    proof = coordinator._timed_discharge_state
    await coordinator._async_cancel_sun_charge_task()

    coordinator._publish_charge_state(coordinator.data)

    assert coordinator._timed_discharge_state == proof
    assert not coordinator.sun_charge_active


async def test_open_reset_without_writer_is_retried(
    charge_system: tuple[SaxPowerCoordinator, MagicMock],
) -> None:
    """REQ-TIMED-SOC-CHARGE: an unfinished release keeps its reset request."""
    coordinator, client = charge_system
    coordinator._sun_charge_reset_required = True
    coordinator._last_observed_ic_control_mode = SUN_IC_CONTROL_MODE_SETPOINT

    coordinator._publish_charge_state(coordinator.data)

    assert coordinator._sun_charge_reset_required
    assert "timed_charge_discharge_status" not in coordinator.data
    client.write_register.assert_not_awaited()

    await _evaluate(coordinator)

    assert not coordinator._sun_charge_reset_required
