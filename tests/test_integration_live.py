"""End-to-end test against a real local Modbus TCP simulator.

Anders als test_coordinator.py/test_config_flow.py (die den pymodbus Client
mocken) startet dieser Test einen echten Modbus-TCP-Server auf localhost und
lässt die Integration über einen echten Socket mit ihm sprechen. Das deckt
Fehler ab, die reine Mock-Tests nicht finden würden (z.B. falsches
Keyword-Argument für die Device-/Slave-ID, falsche Registeradressierung,
falsche Vorzeichenkonvertierung auf dem Wire-Format).

Simuliert werden sowohl Basic Mode (Slave-ID 64) als auch der SunSpec-Modus
(Slave-ID 100, siehe modbus.pdf), verifiziert gegen eine echte SAX Power
Home Plus. Siehe anforderung.yaml, REQ-SUNSPEC-MODE-CORRECTION.
"""

from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator
from datetime import datetime, timedelta
from unittest.mock import patch

import pytest
import pytest_socket
from homeassistant.config_entries import SOURCE_DHCP, ConfigEntry, ConfigEntryState
from homeassistant.const import STATE_UNKNOWN, Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.service_info.dhcp import DhcpServiceInfo
from homeassistant.util import dt as dt_util
from pymodbus.client import AsyncModbusTcpClient
from pymodbus.server import ModbusTcpServer
from pymodbus.simulator import DataType, SimData, SimDevice

from custom_components.sax_power.const import (
    ALL_MONTHS,
    CONF_METER_POSITIVE_IMPORT,
    CONF_PRICE_SENSOR,
    CONF_PRICE_UNIT,
    DATA_COORDINATOR,
    DOMAIN,
    ISSUE_PRICE_CHARGE_CONFLICT,
    PRICE_STATUS_CHARGING,
    PRICE_STATUS_OFF,
    PRICE_STRATEGY_OFF,
    PRICE_STRATEGY_RELATIVE,
    PRICE_UNIT_AUTO,
    REG_SUN_IC_CONTROL_MODE,
    REG_SUN_IC_POWER_SETPOINT_PCT,
    SUN_IC_CONTROL_MODE_SETPOINT,
    SUN_IC_CONTROL_MODE_SMARTMETER,
)
from custom_components.sax_power.coordinator import (
    SaxPowerCoordinator,
    to_signed16,
    to_unsigned16,
)
from custom_components.sax_power.infrastructure.control_store import (
    STORAGE_KEY_PREFIX as CONTROL_STORAGE_KEY_PREFIX,
)
from custom_components.sax_power.infrastructure.control_store import (
    STORAGE_VERSION as CONTROL_STORAGE_VERSION,
)
from tests.ha import MockConfigEntry

SLAVE_ID_BASIC = 64
SLAVE_ID_EXTENDED = 100
TEST_PORT = 15502

pytestmark = pytest.mark.filterwarnings("ignore::DeprecationWarning")


def _simulator_registers(values: list[int]) -> list[int]:
    """Adapt unsigned wire values to the pymodbus 3.13 simulator API."""
    return [to_signed16(value) for value in values]


def _modbus_server(
    port: int,
    basic_registers: list[int],
    extended_registers: list[int] | None,
    *,
    host: str = "127.0.0.1",
    battery_cycles: int | None = None,
) -> ModbusTcpServer:
    """Create a TCP simulator with the supported SimDevice API."""
    devices = [
        SimDevice(
            id=SLAVE_ID_BASIC,
            simdata=SimData(
                address=0,
                values=basic_registers,
                datatype=DataType.REGISTERS,
            ),
        )
    ]
    if extended_registers is not None:
        devices.append(
            SimDevice(
                id=SLAVE_ID_EXTENDED,
                simdata=SimData(
                    address=0,
                    values=extended_registers,
                    datatype=DataType.REGISTERS,
                ),
            )
        )
    if battery_cycles is not None:
        devices.append(
            SimDevice(
                id=40,
                simdata=SimData(
                    address=40116,
                    values=_simulator_registers([battery_cycles]),
                    datatype=DataType.REGISTERS,
                ),
            )
        )
    return ModbusTcpServer(devices, address=(host, port))


def _build_basic_registers(**overrides: int) -> list[int]:
    values = [0] * 100
    defaults = {
        41: 0,  # Sollwert Leistung P
        42: 0,  # Sollwert cos(phi)
        43: 3000,  # Leistungsgrenzwert Entladung
        44: 3000,  # Leistungsgrenzwert Ladung
        45: 2,  # Schaltzustand: Ein
        46: 55,  # SOC %
    }
    defaults.update(overrides)
    for addr, value in defaults.items():
        values[addr] = value
    return _simulator_registers(values)


def _build_extended_registers(**overrides: int) -> list[int]:
    """Registerinhalt für den SunSpec-Modus (Slave-ID 100), siehe
    modbus.pdf. Adresse 0 = Protokolladresse 40000 (Offset -40000, nicht
    -40001 wie im Basic Mode!), verifiziert gegen eine echte SAX Power Home
    Plus (siehe anforderung.yaml, REQ-SUNSPEC-MODE-CORRECTION)."""
    values = [0] * 200
    defaults = {
        0: 21365,  # SunSpecID (Hi) - "Su"
        1: 28243,  # SunSpecID (Lo) - "nS"
        2: 1,  # SunSpec Model ID: Common
        3: 15,  # Länge
        4: 21313,  # Hersteller "SA"
        5: 22608,  # "XP"
        6: 20311,  # "OW"
        7: 17746,  # "ER" -> "SAXPOWER"
        8: 18511,  # Gerätemodell "HO"
        9: 19781,  # "ME" -> "HOME"
        10: 0,  # kein "PL"-Suffix
        11: 23,  # Version Master
        12: 56,  # Version Gateway
        13: 15448,  # Seriennummer (Hi)
        14: 97,  # Seriennummer (Lo)
        15: 103,  # Model Identifier: 3Ph Inverter
        16: 32,  # Model Länge
        17: 30,  # AC Strom Summe (Speicher)
        18: 5,  # AC Strom Speicher A
        19: 6,  # AC Strom Speicher B
        20: 7,  # AC Strom Speicher C
        21: 0,  # Scalefaktor AC Strom
        25: 230,  # Spannung Speicher A
        26: 231,  # Spannung Speicher B
        27: 229,  # Spannung Speicher C
        28: 0,  # Scalefaktor Spannung
        29: 1200,  # Wirkleistung Speicher Summe (positiv = Entladung)
        30: 0,  # Scalefaktor Leistung
        31: 500,  # Netzfrequenz (Speicher), roh -> 50.0 Hz
        32: to_unsigned16(-1),  # Scalefaktor Netzfrequenz
        33: 1100,  # Scheinleistung Speicher Summe
        34: 0,
        35: 100,  # Blindleistung Speicher Summe
        36: 0,
        37: 950,  # Leistungsfaktor Speicher Summe
        38: 0,
        41: 350,  # Maximale Zelltemperatur, roh -> 35.0 °C
        42: to_unsigned16(-1),  # Scalefaktor Temperatur
        43: 4,  # Zustand: Ein
        44: 0,  # Event: Normalbetrieb
        45: 0,  # PV-Leistung
        46: 1,  # Scalefaktor PV-Leistung
        47: 123,  # Sunspec Model ID: Immediate Controls
        48: 7,  # Sunspec Length
        49: 0,  # Leistungsvorgabe %
        50: 300,  # Timeout
        51: 0,  # Steuermodus: SmartMeter-Nullregelung
        52: to_unsigned16(-2),  # Scalefaktor Leistungsvorgabe
        53: 4600,  # Referenzwert Maximalleistung
        54: 203,  # Sunspec Model ID: Meter
        55: 41,  # Sunspec Length
        56: 20,  # AC Strom Summe (Netz)
        57: 6,  # AC Strom Netz L1
        58: 7,  # AC Strom Netz L2
        59: 7,  # AC Strom Netz L3
        60: 0,  # Scalefaktor Strom
        61: 230,  # Durchschnitt Spannung Netz L-N
        62: 231,  # Netzspannung L1
        63: 232,  # Netzspannung L2
        64: 233,  # Netzspannung L3
        69: 0,  # Scalefaktor Spannung
        70: 500,  # Netzfrequenz, roh -> 50.0 Hz
        71: to_unsigned16(-1),  # Scalefaktor Frequenz
        72: to_unsigned16(-300),  # Summenwirkleistung Netz -> smartmeter_power
        # (Rohregister negativ = Netzbezug; die Integration negiert beim
        # Einlesen, siehe Assertion unten und const.py)
        73: 68,  # Netzleistung L1
        74: 90,  # Netzleistung L2
        75: 87,  # Netzleistung L3
        76: 0,  # Scalefaktor Netzleistung
        77: 1100,  # Summenscheinleistung Netz
        81: 0,
        82: 100,  # Summenblindleistung Netz
        86: 0,
        87: 950,  # Leistungsfaktor Netz Summe
        91: 0,
        95: 802,  # Sunspec Model ID: Battery
        96: 20,  # Sunspec Length
        97: 5700,  # Kapazität Speichersystem
        98: 0,  # Verfügbare Ladeleistung
        99: 3000,  # Verfügbare Entladeleistung
        100: 100,  # Maximaler SoC
        101: 0,  # Minimaler SoC
        102: 55,  # Aktueller SoC
        103: 45,  # Entladetiefe
        106: 1,  # Ladestatus Akku: Leistung anliegend
        108: 0,  # Event: Normalbetrieb
        109: 3300,  # Durchschnittliche Zellspannung
        110: 0,
        111: 0,
        112: 0,
        113: 0,
        114: 0,
    }
    defaults.update(overrides)
    for addr, value in defaults.items():
        values[addr] = value
    return _simulator_registers(values)


def _entity_id(registry: er.EntityRegistry, entry_id: str, suffix: str) -> str:
    unique_id = f"{entry_id}_{suffix}"
    for platform in ("sensor", "number", "select", "switch", "time"):
        found = registry.async_get_entity_id(platform, DOMAIN, unique_id)
        if found:
            return found
    raise AssertionError(f"Keine Entity mit unique_id {unique_id!r} gefunden")


def _state_float(hass, entity_id: str) -> float:
    return float(hass.states.get(entity_id).state)


async def test_reconfigure_positive_import_meter_updates_energy_accounting(
    hass: HomeAssistant, socket_enabled: None, unused_tcp_port: int
) -> None:
    """REQ-SUNSPEC-MODE-CORRECTION: ADW200-Netzladung verbucht Bezug statt Export."""
    registers = _build_extended_registers()
    registers[29] = -3600
    registers[72:76] = [12370, 4120, 4120, 4130]
    server = _modbus_server(unused_tcp_port, _build_basic_registers(), registers)
    await server.serve_forever(background=True)
    connection = {
        "host": "127.0.0.1",
        "port": unused_tcp_port,
        "slave_id_basic": SLAVE_ID_BASIC,
        "slave_id_extended": SLAVE_ID_EXTENDED,
        "scan_interval": 10,
    }
    entry = MockConfigEntry(domain=DOMAIN, data=connection)
    entry.add_to_hass(hass)
    try:
        with patch(
            "custom_components.sax_power.coordinator.monotonic", return_value=100
        ) as clock:
            assert await hass.config_entries.async_setup(entry.entry_id)
            await hass.async_block_till_done()
            old = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
            meter = _entity_id(er.async_get(hass), entry.entry_id, "smartmeter_power")
            assert _state_float(hass, meter) == -12370
            clock.return_value = 102
            await old.async_refresh()
            assert old._timed_charge_pv_surplus_cycles >= 2
            exported = old.data["energy_exported_to_grid"]
            assert exported > 0 and old.data["energy_imported_from_grid"] == 0

            flow = await entry.start_reconfigure_flow(hass)
            with patch(
                "custom_components.sax_power.config_flow._async_validate_connection"
            ) as probe:
                async with old._charge_control_lock:
                    async with asyncio.timeout(2):
                        result = await hass.config_entries.flow.async_configure(
                            flow["flow_id"],
                            {**connection, CONF_METER_POSITIVE_IMPORT: True},
                        )
                probe.assert_not_awaited()
            assert result["reason"] == "reconfigure_successful"
            await hass.async_block_till_done()
            current = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
            assert current is not old
            assert _state_float(hass, meter) == 12370
            assert current.data["energy_exported_to_grid"] == exported
            previous_pv = current.data["energy_charged_from_pv"]
            clock.return_value = 104
            await current.async_refresh()
            assert current.data["energy_imported_from_grid"] == pytest.approx(0.007)
            assert current.data["energy_exported_to_grid"] == exported
            assert current.data["energy_charged_from_grid"] == pytest.approx(0.002)
            assert current.data["energy_charged_from_pv"] == previous_pv
            assert current._timed_charge_pv_surplus_cycles == 0
    finally:
        if entry.state is ConfigEntryState.LOADED:
            await hass.config_entries.async_unload(entry.entry_id)
        await server.shutdown()


@pytest.fixture
async def changing_host_entry(
    hass: HomeAssistant, socket_enabled: None, unused_tcp_port: int
) -> AsyncIterator[MockConfigEntry]:
    """Zwei Loopback-Adressen mit demselben Port liefern unterscheidbare SOC-Werte."""
    old_host, new_host = "::1", "127.0.0.1"
    pytest_socket.socket_allow_hosts([old_host, new_host])
    old_server = _modbus_server(
        unused_tcp_port,
        _build_basic_registers(),
        _build_extended_registers(),
        host=old_host,
    )
    registers = _build_basic_registers()
    registers[46] = 72
    new_server = _modbus_server(
        unused_tcp_port, registers, _build_extended_registers(), host=new_host
    )
    entry = MockConfigEntry(
        domain=DOMAIN,
        data={
            "host": old_host,
            "port": unused_tcp_port,
            "slave_id_basic": SLAVE_ID_BASIC,
            "slave_id_extended": SLAVE_ID_EXTENDED,
            "scan_interval": 3600,
        },
        unique_id="aa:bb:cc:dd:ee:ff",
    )
    entry.add_to_hass(hass)
    await old_server.serve_forever(background=True)
    try:
        await new_server.serve_forever(background=True)
        yield entry
    finally:
        if entry.state is ConfigEntryState.LOADED:
            await hass.config_entries.async_unload(entry.entry_id)
        await new_server.shutdown()
        await old_server.shutdown()


async def _discover_new_host(hass: HomeAssistant) -> None:
    result = await hass.config_entries.flow.async_init(
        DOMAIN,
        context={"source": SOURCE_DHCP},
        data=DhcpServiceInfo(
            ip="127.0.0.1", hostname="sax-1234", macaddress="aabbccddeeff"
        ),
    )
    assert result["reason"] == "already_configured"


@pytest.mark.parametrize("discovery", [False, True], ids=["reconfigure", "dhcp"])
async def test_ip_change_reconnects_once(
    hass: HomeAssistant,
    changing_host_entry: MockConfigEntry,
    caplog: pytest.LogCaptureFixture,
    discovery: bool,
) -> None:
    """REQ-DHCP-DISCOVERY / REQ-IP-CONFIGURABLE-UI: Der neue Host liefert den SOC."""
    entry = changing_host_entry
    connection = entry.data
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    soc_id = _entity_id(er.async_get(hass), entry.entry_id, "soc")
    assert _state_float(hass, soc_id) == 55

    with patch.object(
        hass.config_entries, "async_reload", wraps=hass.config_entries.async_reload
    ) as reload_entry:
        if discovery:
            await _discover_new_host(hass)
        else:
            flow = await entry.start_reconfigure_flow(hass)
            result = await hass.config_entries.flow.async_configure(
                flow["flow_id"], {**connection, "host": "127.0.0.1"}
            )
            assert result["reason"] == "reconfigure_successful"
        await hass.async_block_till_done()
        reload_entry.assert_awaited_once_with(entry.entry_id)
    assert entry.data["host"] == "127.0.0.1"
    assert _state_float(hass, soc_id) == 72
    assert "should use it for scheduling a reload" not in caplog.text


@pytest.mark.parametrize("during_setup", [True, False], ids=["setup", "unload"])
async def test_ip_change_during_entry_transition(
    hass: HomeAssistant, changing_host_entry: MockConfigEntry, during_setup: bool
) -> None:
    """REQ-DHCP-DISCOVERY: Ein laufender Aufbau übernimmt nur das aktuelle Ziel."""
    entry = changing_host_entry
    if not during_setup:
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
    transition = (
        "async_forward_entry_setups" if during_setup else "async_unload_platforms"
    )
    original_transition = getattr(hass.config_entries, transition)

    async def change_host(entry: ConfigEntry, platforms: list[Platform]) -> bool | None:
        if entry.data["host"] == "::1":
            await _discover_new_host(hass)
        return await original_transition(entry, platforms)

    with (
        patch.object(hass.config_entries, transition, side_effect=change_host),
        patch.object(
            hass.config_entries, "async_reload", wraps=hass.config_entries.async_reload
        ) as reload_entry,
        patch.object(
            SaxPowerCoordinator,
            "async_finish_bootstrap",
            autospec=True,
            side_effect=SaxPowerCoordinator.async_finish_bootstrap,
        ) as bootstrap,
    ):
        if during_setup:
            await hass.config_entries.async_setup(entry.entry_id)
        else:
            await hass.config_entries.async_reload(entry.entry_id)
        await hass.async_block_till_done()
        reload_entry.assert_awaited_once_with(entry.entry_id)
        bootstrap.assert_awaited_once_with(
            hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
        )
    assert entry.state is ConfigEntryState.LOADED
    assert (
        _state_float(hass, _entity_id(er.async_get(hass), entry.entry_id, "soc")) == 72
    )


async def test_live_modbus_end_to_end(hass, socket_enabled) -> None:
    """Setzt die Integration gegen einen echten Modbus-Server auf und prüft
    Lese- und Schreibpfade (inkl. Max-SOC-Klemmung, Netzladung und die
    SunSpec-Modus-Register mit Skalierung) end-to-end."""
    server = _modbus_server(
        TEST_PORT,
        _build_basic_registers(),
        _build_extended_registers(),
        battery_cycles=312,
    )
    await server.serve_forever(background=True)

    try:
        entry = MockConfigEntry(
            domain=DOMAIN,
            data={
                "host": "127.0.0.1",
                "port": TEST_PORT,
                "slave_id_basic": SLAVE_ID_BASIC,
                "slave_id_extended": SLAVE_ID_EXTENDED,
                "scan_interval": 3600,
            },
        )
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

        registry = er.async_get(hass)

        soc_id = _entity_id(registry, entry.entry_id, "soc")
        discharge_id = _entity_id(registry, entry.entry_id, "discharge_power")
        charge_id = _entity_id(registry, entry.entry_id, "charge_power")
        charge_discharge_id = _entity_id(
            registry, entry.entry_id, "charge_discharge_power"
        )
        switch_id = _entity_id(registry, entry.entry_id, "storage_switch")
        max_soc_id = _entity_id(registry, entry.entry_id, "max_soc")

        # -- Initiale Basic-Mode-Werte, gelesen über echtes TCP --
        assert hass.states.get(soc_id).state == "55"
        assert hass.states.get(switch_id).state == "on"
        cycles_id = _entity_id(registry, entry.entry_id, "battery_cycles")
        assert hass.states.get(cycles_id).state == "312"

        # -- Entlade-/Ladeleistung stammen jetzt aus dem SunSpec-Modus
        #    (Register 40029 "Wirkleistung Speicher Summe"), nicht mehr aus
        #    dem unzuverlässigen Basic-Mode-Register 47, siehe
        #    anforderung.yaml REQ-SUNSPEC-MODE-CORRECTION --
        assert hass.states.get(discharge_id).state == "1200"
        assert hass.states.get(charge_id).state == "0"
        assert hass.states.get(charge_discharge_id).state == "1200"

        # -- SunSpec-Modus: Skalierung über echtes TCP --
        storage_current_a_id = _entity_id(registry, entry.entry_id, "storage_current_a")
        storage_voltage_a_id = _entity_id(registry, entry.entry_id, "storage_voltage_a")
        storage_frequency_id = _entity_id(registry, entry.entry_id, "storage_frequency")
        storage_temp_id = _entity_id(registry, entry.entry_id, "storage_max_cell_temp")
        storage_state_id = _entity_id(registry, entry.entry_id, "storage_state_text")

        assert _state_float(hass, storage_current_a_id) == 5
        assert _state_float(hass, storage_voltage_a_id) == 230
        assert _state_float(hass, storage_frequency_id) == pytest.approx(50.0)
        assert _state_float(hass, storage_temp_id) == pytest.approx(35.0)
        assert hass.states.get(storage_state_id).state == "Ein"

        # -- SunSpec-Modus: Netz/Smart Meter --
        smartmeter_power_id = _entity_id(registry, entry.entry_id, "smartmeter_power")
        grid_current_sum_id = _entity_id(registry, entry.entry_id, "grid_current_sum")
        grid_frequency_id = _entity_id(registry, entry.entry_id, "grid_frequency")
        # Vorzeichenkonvention: Rohregister -300 (Einspeisung) wird beim
        # Einlesen negiert -> Anzeigewert 300 (Standarddarstellung: negativ
        # = Einspeisung, positiv = Netzbezug, siehe const.py).
        assert hass.states.get(smartmeter_power_id).state == "300"
        assert _state_float(hass, grid_current_sum_id) == 20
        assert _state_float(hass, grid_frequency_id) == pytest.approx(50.0)

        # -- SunSpec-Modus: Battery-Modell --
        battery_soc_id = _entity_id(registry, entry.entry_id, "battery_soc")
        battery_capacity_id = _entity_id(registry, entry.entry_id, "battery_capacity")
        battery_charging_id = _entity_id(
            registry, entry.entry_id, "battery_charging_active_text"
        )
        assert _state_float(hass, battery_soc_id) == 55
        assert _state_float(hass, battery_capacity_id) == 5700
        assert hass.states.get(battery_charging_id).state == "Leistung anliegend"

        # -- Identitäts-Sensoren (SunSpec Common Model) --
        manufacturer_id = _entity_id(registry, entry.entry_id, "sun_manufacturer")
        assert hass.states.get(manufacturer_id).state == "SAXPOWER"

        # -- Bisher ungenutzte Basic-Mode-Register jetzt ebenfalls sichtbar --
        setpoint_power_id = _entity_id(registry, entry.entry_id, "setpoint_power")
        assert hass.states.get(setpoint_power_id).state == "0"

        # -- Max. SOC zeigt ohne vorherige Einstellung/Config-Flow-Vorgabe
        #    100 statt 0/unbekannt (siehe SaxPowerMaxSocNumber.async_added_to_hass) --
        assert hass.states.get(max_soc_id).state == "100"

        # -- Speicher ausschalten (echter Write über TCP) --
        await hass.services.async_call(
            "switch", "turn_off", {"entity_id": switch_id}, blocking=True
        )
        await hass.async_block_till_done()
        assert hass.states.get(switch_id).state == "off"

        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]

        # -- Max-SOC unterhalb des aktuellen SOC (55%) setzen: Coordinator
        #    muss die Max-SOC-Sperre aktivieren - Register 40051 auf
        #    Sollwertvorgabe, Register 40049 auf 0 % (siehe anforderung.yaml,
        #    REQ-TIMED-SOC-CHARGE) --
        await hass.services.async_call(
            "number",
            "set_value",
            {"entity_id": max_soc_id, "value": 50},
            blocking=True,
        )
        await hass.async_block_till_done()
        await asyncio.sleep(0.2)
        assert coordinator.max_soc_clamped is True
        assert coordinator.sun_charge_active is True

        verify_client = AsyncModbusTcpClient(host="127.0.0.1", port=TEST_PORT)
        await verify_client.connect()
        control_mode_result = await verify_client.read_holding_registers(
            address=REG_SUN_IC_CONTROL_MODE, count=1, device_id=SLAVE_ID_EXTENDED
        )
        setpoint_result = await verify_client.read_holding_registers(
            address=REG_SUN_IC_POWER_SETPOINT_PCT, count=1, device_id=SLAVE_ID_EXTENDED
        )
        verify_client.close()
        assert control_mode_result.registers[0] == SUN_IC_CONTROL_MODE_SETPOINT
        assert setpoint_result.registers[0] == 0

        await coordinator.async_stop_sun_charge()
        # Ziel-SOC wieder über den aktuellen SOC setzen, damit die
        # Max-SOC-Sperre den nachfolgenden Netzladung-Test nicht erneut
        # auslöst.
        await hass.services.async_call(
            "number",
            "set_value",
            {"entity_id": max_soc_id, "value": 90},
            blocking=True,
        )
        await hass.async_block_till_done()

        # -- Manuelle Netzladung: kompatibler Service über den zentralen
        #    SunSpec-Pfad; kein zweiter Basic-Register-Writer mehr. --
        switch_entry = registry.async_get(switch_id)
        assert switch_entry is not None and switch_entry.device_id is not None
        device_id = switch_entry.device_id

        await hass.services.async_call(
            DOMAIN,
            "start_grid_charge",
            {"device_id": device_id, "power": -1500},
            blocking=True,
        )
        await asyncio.sleep(0.2)

        assert coordinator.grid_charge_active is True

        verify_client = AsyncModbusTcpClient(host="127.0.0.1", port=TEST_PORT)
        await verify_client.connect()
        basic_result = await verify_client.read_holding_registers(
            address=41, count=1, device_id=SLAVE_ID_BASIC
        )
        control_mode_result = await verify_client.read_holding_registers(
            address=REG_SUN_IC_CONTROL_MODE,
            count=1,
            device_id=SLAVE_ID_EXTENDED,
        )
        setpoint_result = await verify_client.read_holding_registers(
            address=REG_SUN_IC_POWER_SETPOINT_PCT,
            count=1,
            device_id=SLAVE_ID_EXTENDED,
        )
        verify_client.close()
        assert to_signed16(basic_result.registers[0]) == 0
        assert control_mode_result.registers[0] == SUN_IC_CONTROL_MODE_SETPOINT
        assert setpoint_result.registers[0] == to_unsigned16(-3261)

        await hass.services.async_call(
            DOMAIN, "stop_grid_charge", {"device_id": device_id}, blocking=True
        )
        assert coordinator.grid_charge_active is False
        assert coordinator.sun_charge_active is False

        verify_client = AsyncModbusTcpClient(host="127.0.0.1", port=TEST_PORT)
        await verify_client.connect()
        control_mode_result = await verify_client.read_holding_registers(
            address=REG_SUN_IC_CONTROL_MODE,
            count=1,
            device_id=SLAVE_ID_EXTENDED,
        )
        verify_client.close()
        assert control_mode_result.registers[0] == SUN_IC_CONTROL_MODE_SMARTMETER
    finally:
        await server.shutdown()


async def test_live_modbus_extended_mode_unavailable_keeps_basic_sensors(
    hass, socket_enabled
) -> None:
    """Regressionstest für den Bug 'keine Sensoren in Home Assistant':

    Ist der SunSpec-Modus-Block (Slave-ID 100) auf dem Gateway nicht
    erreichbar - was bei echter Hardware vorkommen kann - darf das die
    Integration nicht mehr komplett am Start hindern (vorher:
    ConfigEntryNotReady -> gar keine Entities). Basic-Mode-Sensoren müssen
    weiterhin echte Werte liefern, SunSpec-Sensoren dürfen lediglich
    "unbekannt" zeigen. Siehe anforderung.yaml, REQ-EXTENDED-MODE-RESILIENCE."""
    # Bewusst nur Slave-ID 64 (Basic Mode) - simuliert ein Gateway, auf dem
    # der SunSpec-Modus (Slave-ID 100) nicht verfügbar ist.
    server = _modbus_server(TEST_PORT + 1, _build_basic_registers(), None)
    await server.serve_forever(background=True)

    try:
        entry = MockConfigEntry(
            domain=DOMAIN,
            data={
                "host": "127.0.0.1",
                "port": TEST_PORT + 1,
                "slave_id_basic": SLAVE_ID_BASIC,
                "slave_id_extended": SLAVE_ID_EXTENDED,
                "scan_interval": 3600,
            },
        )
        entry.add_to_hass(hass)

        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        assert entry.state is ConfigEntryState.LOADED

        registry = er.async_get(hass)

        # -- Basic-Mode-Sensoren liefern trotz fehlendem SunSpec-Modus
        #    weiterhin echte Werte --
        soc_id = _entity_id(registry, entry.entry_id, "soc")
        switch_id = _entity_id(registry, entry.entry_id, "storage_switch")
        assert hass.states.get(soc_id).state == "55"
        assert hass.states.get(switch_id).state == "on"

        # -- SunSpec-Sensoren existieren weiterhin als Entity, zeigen aber
        #    "unbekannt" statt die Integration am Laden zu hindern --
        storage_current_a_id = _entity_id(registry, entry.entry_id, "storage_current_a")
        assert hass.states.get(storage_current_a_id).state == STATE_UNKNOWN
        cycles_id = _entity_id(registry, entry.entry_id, "battery_cycles")
        assert hass.states.get(cycles_id).state == STATE_UNKNOWN
    finally:
        await server.shutdown()


@pytest.mark.parametrize("soc,minimum", [(50, 60), (0, 0)])
async def test_live_timed_charge_writes_setpoint_when_in_window(
    hass, socket_enabled, soc: int, minimum: int
) -> None:
    """End-to-End-Test für das zeitgesteuerte Laden: Zeitfenster über die
    entsprechenden Time-Entities setzen, dann per Switch aktivieren - das
    muss innerhalb des Zeitfensters bei SOC < Ziel-SOC einen echten Write
    über den SunSpec-Modus (Slave-ID 100, "Immediate Controls") auslösen:
    erst Register 40051 (Steuermodus) auf Sollwertvorgabe, dann Register
    40049 (Leistungsvorgabe %, negativ = Laden, immer maximal möglich -
    siehe anforderung.yaml REQ-TIMED-SOC-CHARGE zum Wegfall von "Max.
    Netzladeleistung"). Ladestart 0 % muss auch über die echten HA-Services
    bei SOC 0 % einen negativen Sollwert am Simulator auslösen."""
    basic_registers = _build_basic_registers()
    basic_registers[46] = soc
    server = _modbus_server(TEST_PORT + 2, basic_registers, _build_extended_registers())
    await server.serve_forever(background=True)

    try:
        entry = MockConfigEntry(
            domain=DOMAIN,
            data={
                "host": "127.0.0.1",
                "port": TEST_PORT + 2,
                "slave_id_basic": SLAVE_ID_BASIC,
                "slave_id_extended": SLAVE_ID_EXTENDED,
                "scan_interval": 3600,
            },
        )
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

        registry = er.async_get(hass)
        max_soc_id = _entity_id(registry, entry.entry_id, "max_soc")
        min_soc_id = _entity_id(registry, entry.entry_id, "timed_charge_min_soc")
        timed_max_soc_id = _entity_id(registry, entry.entry_id, "timed_charge_max_soc")
        start_id = _entity_id(registry, entry.entry_id, "timed_charge_start")
        end_id = _entity_id(registry, entry.entry_id, "timed_charge_end")
        enabled_id = _entity_id(registry, entry.entry_id, "timed_charge_enabled")
        active_text_id = _entity_id(
            registry, entry.entry_id, "timed_charge_active_text"
        )

        assert hass.states.get(active_text_id).state == "Inaktiv"

        await hass.services.async_call(
            "number",
            "set_value",
            {"entity_id": max_soc_id, "value": 90},
            blocking=True,
        )
        assert hass.states.get(timed_max_soc_id).state == "90"
        assert hass.states.get(timed_max_soc_id).attributes["max"] == 90
        await hass.services.async_call(
            "number",
            "set_value",
            {"entity_id": timed_max_soc_id, "value": 80},
            blocking=True,
        )
        # REQ-TIMED-SOC-CHARGE: positive Schwellen gelten strikt, 0 % inklusiv.
        await hass.services.async_call(
            "number",
            "set_value",
            {"entity_id": min_soc_id, "value": minimum},
            blocking=True,
        )
        await hass.services.async_call(
            "time",
            "set_value",
            {"entity_id": start_id, "time": "01:00:00"},
            blocking=True,
        )
        await hass.services.async_call(
            "time",
            "set_value",
            {"entity_id": end_id, "time": "05:00:00"},
            blocking=True,
        )

        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
        try:
            # Nur der Moment des Aktivierens muss "im Fenster" liegen - der
            # anschließende periodische Schreib-Task läuft unabhängig davon.
            with patch(
                "custom_components.sax_power.coordinator.dt_util.now",
                return_value=datetime(
                    2024, 1, 1, 2, 0, tzinfo=dt_util.DEFAULT_TIME_ZONE
                ),
            ):
                await hass.services.async_call(
                    "switch", "turn_on", {"entity_id": enabled_id}, blocking=True
                )
                await hass.async_block_till_done()

            assert hass.states.get(enabled_id).state == "on"
            assert coordinator.sun_charge_active is True
            await asyncio.sleep(0.2)

            verify_client = AsyncModbusTcpClient(host="127.0.0.1", port=TEST_PORT + 2)
            await verify_client.connect()
            control_mode_result = await verify_client.read_holding_registers(
                address=REG_SUN_IC_CONTROL_MODE, count=1, device_id=SLAVE_ID_EXTENDED
            )
            setpoint_result = await verify_client.read_holding_registers(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                count=1,
                device_id=SLAVE_ID_EXTENDED,
            )
            verify_client.close()
            assert control_mode_result.registers[0] == SUN_IC_CONTROL_MODE_SETPOINT
            # Lädt immer mit maximal möglicher Leistung (MIN_SETPOINT_POWER
            # sättigt in _watts_to_ic_setpoint_raw auf -100 %), skaliert mit
            # sunssf -2 (_build_extended_registers()-Default) -> -10000.
            assert to_signed16(setpoint_result.registers[0]) == -10000

            await hass.async_block_till_done()
            assert hass.states.get(active_text_id).state == "Aktiv"
            # REQ-TIMED-SOC-CHARGE: Das eigene Teilziel beendet den echten
            # Sollwertmodus ohne nächsten Poll oder globale PV-Sperre.
            with patch(
                "custom_components.sax_power.coordinator.dt_util.now",
                return_value=datetime(
                    2024, 1, 1, 2, 0, tzinfo=dt_util.DEFAULT_TIME_ZONE
                ),
            ):
                await hass.services.async_call(
                    "number",
                    "set_value",
                    {"entity_id": min_soc_id, "value": max(0, soc - 10)},
                    blocking=True,
                )
                await hass.services.async_call(
                    "number",
                    "set_value",
                    {"entity_id": timed_max_soc_id, "value": soc},
                    blocking=True,
                )
                assert hass.states.get(timed_max_soc_id).state == str(soc)
                # REQ-VUE-ENTITY-BINDING: Die Konfiguration quittiert vor I/O;
                # der Aktivitätswert darf erst nach Gerätebestätigung folgen.
                await hass.async_block_till_done()
            assert coordinator.sun_charge_active is False
            assert coordinator.max_soc_clamped is False
            assert hass.states.get(active_text_id).state == "Inaktiv"
            assert hass.states.get(max_soc_id).state == "90"

            verify_client = AsyncModbusTcpClient(host="127.0.0.1", port=TEST_PORT + 2)
            await verify_client.connect()
            stopped_mode = await verify_client.read_holding_registers(
                address=REG_SUN_IC_CONTROL_MODE, count=1, device_id=SLAVE_ID_EXTENDED
            )
            verify_client.close()
            assert stopped_mode.registers[0] == SUN_IC_CONTROL_MODE_SMARTMETER
        finally:
            await coordinator.async_stop_sun_charge()

        # Beim Stoppen wird der Steuermodus aktiv auf SmartMeter-Nullregelung
        # zurückgesetzt (Register 40051), statt nur passiv auf den geräteseitigen
        # Timeout (Register 40050) zu warten.
        verify_client = AsyncModbusTcpClient(host="127.0.0.1", port=TEST_PORT + 2)
        await verify_client.connect()
        control_mode_result = await verify_client.read_holding_registers(
            address=REG_SUN_IC_CONTROL_MODE, count=1, device_id=SLAVE_ID_EXTENDED
        )
        verify_client.close()
        assert control_mode_result.registers[0] == SUN_IC_CONTROL_MODE_SMARTMETER
    finally:
        await server.shutdown()


async def test_live_grid_serving_switches_sunspec_mode_both_directions(
    hass, socket_enabled
) -> None:
    """REQ-GRID-SERVING-CHARGE: Eine neue Instanz räumt einen verwaisten
    Sollwertmodus auf. Danach setzt die Ladepause über echtes Modbus TCP
    40051/40049 auf Sollwertvorgabe/0 % und beim Deaktivieren 40051 wieder
    auf SmartMeter-Nullregelung."""
    extended_registers = _build_extended_registers()
    extended_registers[29] = -200  # Speicher lädt mit 200 W
    extended_registers[72] = 300  # Einspeisung -> smartmeter_power -300 W
    # Simuliert Reload/Neuinstallation innerhalb des 300-s-Gerätetimeouts:
    # Der alte Prozess ist weg, der Speicher steht aber noch im Sollwertmodus.
    extended_registers[51] = SUN_IC_CONTROL_MODE_SETPOINT
    server = _modbus_server(TEST_PORT + 7, _build_basic_registers(), extended_registers)
    await server.serve_forever(background=True)

    try:
        entry = MockConfigEntry(
            domain=DOMAIN,
            data={
                "host": "127.0.0.1",
                "port": TEST_PORT + 7,
                "slave_id_basic": SLAVE_ID_BASIC,
                "slave_id_extended": SLAVE_ID_EXTENDED,
                "scan_interval": 3600,
            },
        )
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

        registry = er.async_get(hass)
        enabled_id = _entity_id(registry, entry.entry_id, "grid_serving_enabled")
        start_id = _entity_id(registry, entry.entry_id, "grid_serving_start")
        end_id = _entity_id(registry, entry.entry_id, "grid_serving_end")
        active_text_id = _entity_id(
            registry, entry.entry_id, "grid_serving_active_text"
        )
        control_mode_text_id = _entity_id(
            registry, entry.entry_id, "ic_control_mode_text"
        )
        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]

        try:
            # Bereits das erste Coordinator-Update muss den am Gerät gelesenen
            # verwaisten Modus zurücksetzen; dafür existiert bewusst noch kein
            # _sun_charge_task aus dieser neuen Instanz.
            assert coordinator.sun_charge_active is False
            assert hass.states.get(control_mode_text_id).state == (
                "SmartMeter-Nullregelung"
            )
            verify_client = AsyncModbusTcpClient(host="127.0.0.1", port=TEST_PORT + 7)
            await verify_client.connect()
            control_mode_result = await verify_client.read_holding_registers(
                address=REG_SUN_IC_CONTROL_MODE,
                count=1,
                device_id=SLAVE_ID_EXTENDED,
            )
            verify_client.close()
            assert control_mode_result.registers[0] == SUN_IC_CONTROL_MODE_SMARTMETER

            with patch(
                "custom_components.sax_power.coordinator.dt_util.now",
                return_value=datetime(
                    2024, 1, 1, 12, 0, tzinfo=dt_util.DEFAULT_TIME_ZONE
                ),
            ):
                await hass.services.async_call(
                    "time",
                    "set_value",
                    {"entity_id": start_id, "time": "10:00:00"},
                    blocking=True,
                )
                await hass.services.async_call(
                    "time",
                    "set_value",
                    {"entity_id": end_id, "time": "14:00:00"},
                    blocking=True,
                )
                await hass.services.async_call(
                    "switch", "turn_on", {"entity_id": enabled_id}, blocking=True
                )
                # Preis-Events bestätigen die bereits ausgewertete Messung
                # nicht erneut; dafür ist ein zweiter echter HIGH-Read nötig.
                await coordinator.async_apply_price_plan()
                assert coordinator.grid_serving_active is False
                coordinator._high_last_read = float("-inf")
                await coordinator.async_refresh()
                await hass.async_block_till_done()
                await asyncio.sleep(0.2)

                assert hass.states.get(active_text_id).state == "Aktiv"
                assert hass.states.get(control_mode_text_id).state == (
                    "Sollwertvorgabe"
                )

                verify_client = AsyncModbusTcpClient(
                    host="127.0.0.1", port=TEST_PORT + 7
                )
                await verify_client.connect()
                control_mode_result = await verify_client.read_holding_registers(
                    address=REG_SUN_IC_CONTROL_MODE,
                    count=1,
                    device_id=SLAVE_ID_EXTENDED,
                )
                setpoint_result = await verify_client.read_holding_registers(
                    address=REG_SUN_IC_POWER_SETPOINT_PCT,
                    count=1,
                    device_id=SLAVE_ID_EXTENDED,
                )
                verify_client.close()
                assert control_mode_result.registers[0] == SUN_IC_CONTROL_MODE_SETPOINT
                assert setpoint_result.registers[0] == 0

                await hass.services.async_call(
                    "switch", "turn_off", {"entity_id": enabled_id}, blocking=True
                )
                await hass.async_block_till_done()

            assert hass.states.get(active_text_id).state == "Inaktiv"
            # Der erfolgreiche Write wird mit demselben Schalter-Service in
            # coordinator.data veröffentlicht; dieser Assert wartet bewusst
            # nicht auf den nächsten periodischen HIGH-Read.
            assert hass.states.get(control_mode_text_id).state == (
                "SmartMeter-Nullregelung"
            )
            assert coordinator.sun_charge_active is False

            verify_client = AsyncModbusTcpClient(host="127.0.0.1", port=TEST_PORT + 7)
            await verify_client.connect()
            control_mode_result = await verify_client.read_holding_registers(
                address=REG_SUN_IC_CONTROL_MODE,
                count=1,
                device_id=SLAVE_ID_EXTENDED,
            )
            verify_client.close()
            assert control_mode_result.registers[0] == SUN_IC_CONTROL_MODE_SMARTMETER
        finally:
            await coordinator.async_stop_sun_charge()
    finally:
        await server.shutdown()


async def test_live_grid_charge_seeded_from_config_entry_on_first_setup(
    hass, socket_enabled
) -> None:
    """Werte aus dem optionalen zweiten Ersteinrichtungs-Schritt
    (config_flow.async_step_grid_charge) müssen beim allerersten Start eines
    neu eingerichteten Eintrags die "Netzladung Start"/"Netzladung
    Ende"/"Netzladung aktiv"-Entities vorbelegen, siehe
    entity.initial_config_value."""
    server = _modbus_server(
        TEST_PORT + 4, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)

    try:
        entry = MockConfigEntry(
            domain=DOMAIN,
            data={
                "host": "127.0.0.1",
                "port": TEST_PORT + 4,
                "slave_id_basic": SLAVE_ID_BASIC,
                "slave_id_extended": SLAVE_ID_EXTENDED,
                "scan_interval": 3600,
                "timed_charge_enabled": True,
                "timed_charge_start": "22:00:00",
                "timed_charge_end": "06:00:00",
            },
        )
        entry.add_to_hass(hass)
        # Zeit außerhalb des unten gesetzten 22:00-06:00-Fensters patchen,
        # damit das Seeding selbst nicht bereits eine echte Netzladung
        # auslöst - hier geht es nur um die vorbelegten Entity-Zustände.
        with patch(
            "custom_components.sax_power.coordinator.dt_util.now",
            return_value=datetime(2024, 1, 1, 12, 0, tzinfo=dt_util.DEFAULT_TIME_ZONE),
        ):
            assert await hass.config_entries.async_setup(entry.entry_id)
            await hass.async_block_till_done()

        registry = er.async_get(hass)
        start_id = _entity_id(registry, entry.entry_id, "timed_charge_start")
        end_id = _entity_id(registry, entry.entry_id, "timed_charge_end")
        enabled_id = _entity_id(registry, entry.entry_id, "timed_charge_enabled")

        assert hass.states.get(start_id).state == "22:00:00"
        assert hass.states.get(end_id).state == "06:00:00"
        assert hass.states.get(enabled_id).state == "on"

        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
        assert coordinator.sun_charge_active is False
        await coordinator.async_stop_sun_charge()
    finally:
        await server.shutdown()


async def test_live_grid_charge_falls_back_to_hard_defaults_without_config_entry_values(
    hass, socket_enabled
) -> None:
    """Fehlen die optionalen Netzladung-Werte im Config Entry (z. B. ein vor
    Einführung dieses Schritts angelegter Eintrag, oder weil das Formular
    unverändert abgeschickt wurde), müssen die Entities die Hard-Defaults aus
    const.py zeigen (deaktiviert, 00:00-00:05) statt "unbekannt"."""
    server = _modbus_server(
        TEST_PORT + 5, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)

    try:
        entry = MockConfigEntry(
            domain=DOMAIN,
            data={
                "host": "127.0.0.1",
                "port": TEST_PORT + 5,
                "slave_id_basic": SLAVE_ID_BASIC,
                "slave_id_extended": SLAVE_ID_EXTENDED,
                "scan_interval": 3600,
                # Bewusst keine timed_charge_*-Schlüssel - simuliert einen
                # Eintrag, der vor Einführung des zweiten Ersteinrichtungs-
                # Schritts angelegt wurde.
            },
        )
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

        registry = er.async_get(hass)
        start_id = _entity_id(registry, entry.entry_id, "timed_charge_start")
        end_id = _entity_id(registry, entry.entry_id, "timed_charge_end")
        enabled_id = _entity_id(registry, entry.entry_id, "timed_charge_enabled")

        assert hass.states.get(start_id).state == "00:00:00"
        assert hass.states.get(end_id).state == "00:05:00"
        assert hass.states.get(enabled_id).state == "off"
    finally:
        await server.shutdown()


async def test_live_price_charge_writes_setpoint_in_cheapest_hour(
    hass, socket_enabled
) -> None:
    """End-to-End-Test für das preisoptimierte Laden (anforderung.yaml,
    REQ-DYNAMIC-PRICE-CHARGE): Strompreis-Sensor per Options Flow
    hinterlegen, Strategie "Günstigste Stunden" wählen, Hauptschalter
    einschalten - liegt die aktuelle Stunde in den günstigsten, muss das
    einen echten Write über den SunSpec-Modus auslösen (Register 40051
    Steuermodus, Register 40049 Leistungsvorgabe).

    Der Preis-Sensor ist bewusst ein simpler Zustand mit `raw_today`-Attribut
    (Nordpool-/EPEX-Format) statt einer echten Preis-Integration - genau so
    sieht die Integration ihn im Betrieb auch.
    """
    basic_registers = _build_basic_registers()
    basic_registers[46] = 50  # SOC 50 %, unter dem Ziel-SOC
    server = _modbus_server(TEST_PORT + 5, basic_registers, _build_extended_registers())
    await server.serve_forever(background=True)

    try:
        now = dt_util.now()
        hour_start = now.replace(minute=0, second=0, microsecond=0)
        hass.states.async_set(
            "sensor.strompreis",
            "0.05",
            {
                "unit_of_measurement": "EUR/kWh",
                "raw_today": [
                    {
                        "start": hour_start.isoformat(),
                        "end": (hour_start + timedelta(hours=1)).isoformat(),
                        "value": 0.05,
                    },
                    {
                        "start": (hour_start + timedelta(hours=1)).isoformat(),
                        "end": (hour_start + timedelta(hours=2)).isoformat(),
                        "value": 0.42,
                    },
                ],
            },
        )

        entry = MockConfigEntry(
            domain=DOMAIN,
            data={
                "host": "127.0.0.1",
                "port": TEST_PORT + 5,
                "slave_id_basic": SLAVE_ID_BASIC,
                "slave_id_extended": SLAVE_ID_EXTENDED,
                "scan_interval": 3600,
            },
            options={
                CONF_PRICE_SENSOR: "sensor.strompreis",
                CONF_PRICE_UNIT: PRICE_UNIT_AUTO,
            },
        )
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

        registry = er.async_get(hass)
        strategy_id = _entity_id(registry, entry.entry_id, "price_charge_strategy")
        enabled_id = _entity_id(registry, entry.entry_id, "price_charge_enabled")
        status_id = _entity_id(registry, entry.entry_id, "price_charge_status_text")
        next_start_id = _entity_id(registry, entry.entry_id, "price_charge_next_start")

        assert hass.states.get(status_id).state == PRICE_STATUS_OFF

        await hass.services.async_call(
            "select",
            "select_option",
            {"entity_id": strategy_id, "option": PRICE_STRATEGY_RELATIVE},
            blocking=True,
        )

        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
        try:
            await hass.services.async_call(
                "switch", "turn_on", {"entity_id": enabled_id}, blocking=True
            )
            await hass.async_block_till_done()

            assert hass.states.get(enabled_id).state == "on"
            assert coordinator.sun_charge_active is True
            await asyncio.sleep(0.2)

            verify_client = AsyncModbusTcpClient(host="127.0.0.1", port=TEST_PORT + 5)
            await verify_client.connect()
            control_mode_result = await verify_client.read_holding_registers(
                address=REG_SUN_IC_CONTROL_MODE, count=1, device_id=SLAVE_ID_EXTENDED
            )
            setpoint_result = await verify_client.read_holding_registers(
                address=REG_SUN_IC_POWER_SETPOINT_PCT,
                count=1,
                device_id=SLAVE_ID_EXTENDED,
            )
            verify_client.close()
            assert control_mode_result.registers[0] == SUN_IC_CONTROL_MODE_SETPOINT
            # Lädt immer mit maximal möglicher Leistung (MIN_SETPOINT_POWER
            # sättigt in _watts_to_ic_setpoint_raw auf -100 %), sunssf -2.
            assert to_signed16(setpoint_result.registers[0]) == -10000

            await hass.async_block_till_done()
            assert hass.states.get(status_id).state == PRICE_STATUS_CHARGING
            # Timestamp-Sensoren werden von Home Assistant grundsätzlich in
            # UTC dargestellt, unabhängig von der lokalen Zeitzone.
            assert (
                hass.states.get(next_start_id).state
                == dt_util.as_utc(hour_start).isoformat()
            )
        finally:
            await coordinator.async_stop_sun_charge()
    finally:
        await server.shutdown()


async def test_live_price_charge_conflicts_with_timed_charge(
    hass, socket_enabled
) -> None:
    """Netzladung und preisoptimiertes Laden schließen sich aus: Der Schalter
    springt zurück und es erscheint ein reparierbarer Bestätigungsdialog,
    statt beide Automatiken gleichzeitig laufen zu lassen."""
    server = _modbus_server(
        TEST_PORT + 6, _build_basic_registers(), _build_extended_registers()
    )
    await server.serve_forever(background=True)

    try:
        entry = MockConfigEntry(
            domain=DOMAIN,
            data={
                "host": "127.0.0.1",
                "port": TEST_PORT + 6,
                "slave_id_basic": SLAVE_ID_BASIC,
                "slave_id_extended": SLAVE_ID_EXTENDED,
                "scan_interval": 3600,
            },
        )
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()

        registry = er.async_get(hass)
        timed_id = _entity_id(registry, entry.entry_id, "timed_charge_enabled")
        price_id = _entity_id(registry, entry.entry_id, "price_charge_enabled")

        await hass.services.async_call(
            "switch", "turn_on", {"entity_id": timed_id}, blocking=True
        )
        await hass.async_block_till_done()
        assert hass.states.get(timed_id).state == "on"

        await hass.services.async_call(
            "switch", "turn_on", {"entity_id": price_id}, blocking=True
        )
        await hass.async_block_till_done()

        assert hass.states.get(price_id).state == "off"
        assert hass.states.get(timed_id).state == "on"
        assert (
            ir.async_get(hass).async_get_issue(
                DOMAIN, f"{ISSUE_PRICE_CHARGE_CONFLICT}_{entry.entry_id}"
            )
            is not None
        )
    finally:
        await server.shutdown()


async def test_live_restart_in_active_window_never_falls_back_to_mode_zero(
    hass, hass_storage, socket_enabled
) -> None:
    """End-to-End-Nachweis für REQ-CONTROL-CONFIG-BOOTSTRAP: Ein Neustart
    mitten in einem gespeicherten, gerade aktiven Ladefenster darf Register
    40051 zu keinem Zeitpunkt auf 0 (SmartMeter-Nullregelung) setzen.

    Der Speicher steht hier bereits in Sollwertvorgabe, so wie ihn ein
    laufender Ladevorgang hinterlässt. Ohne den vor dem ersten Refresh
    geladenen Konfigurations-Store würde die Auswertung aus reinen Defaults
    (Automatiken aus) heraus zunächst die Nullregelung schreiben und den
    Ladevorgang erst über die nacheinander restaurierenden Entities wieder
    aufbauen."""
    basic_registers = _build_basic_registers()
    basic_registers[46] = 50  # SOC 50 %, unterhalb des gespeicherten Ziel-SOC
    extended_registers = _build_extended_registers()
    # Gerätezustand eines laufenden Ladevorgangs: Sollwertvorgabe aktiv,
    # Leistungsvorgabe auf -100 %.
    extended_registers[REG_SUN_IC_POWER_SETPOINT_PCT] = -10000
    extended_registers[REG_SUN_IC_CONTROL_MODE] = SUN_IC_CONTROL_MODE_SETPOINT
    server = _modbus_server(TEST_PORT + 7, basic_registers, extended_registers)
    await server.serve_forever(background=True)

    writes: list[tuple[int | None, int | None]] = []
    original_write = AsyncModbusTcpClient.write_register

    async def _recording_write(self, *args, **kwargs):
        writes.append((kwargs.get("address"), kwargs.get("value")))
        return await original_write(self, *args, **kwargs)

    try:
        entry = MockConfigEntry(
            domain=DOMAIN,
            data={
                "host": "127.0.0.1",
                "port": TEST_PORT + 7,
                "slave_id_basic": SLAVE_ID_BASIC,
                "slave_id_extended": SLAVE_ID_EXTENDED,
                "scan_interval": 3600,
            },
        )
        entry.add_to_hass(hass)
        storage_key = f"{CONTROL_STORAGE_KEY_PREFIX}.{entry.entry_id}"
        hass_storage[storage_key] = {
            "version": CONTROL_STORAGE_VERSION,
            "minor_version": 1,
            "key": storage_key,
            "data": {
                "max_soc": 90,
                "timed_charge_enabled": True,
                "timed_charge_start": "01:00:00",
                "timed_charge_end": "05:00:00",
                "timed_charge_months": sorted(ALL_MONTHS),
                "timed_charge_min_soc": 60,
                "grid_serving_enabled": False,
                "grid_serving_start": "12:00:00",
                "grid_serving_end": "14:00:00",
                "grid_serving_months": sorted(ALL_MONTHS),
                "grid_serving_forecast_threshold_kwh": 0.0,
                "price_charge_enabled": False,
                "price_charge_strategy": PRICE_STRATEGY_OFF,
                "price_charge_max_price": 0.2,
                "price_charge_neutral_price": 0.3,
                "price_charge_hours": 3,
            },
        }

        with (
            patch.object(AsyncModbusTcpClient, "write_register", _recording_write),
            patch(
                "custom_components.sax_power.coordinator.dt_util.now",
                return_value=datetime(
                    2024, 1, 1, 2, 0, tzinfo=dt_util.DEFAULT_TIME_ZONE
                ),
            ),
        ):
            assert await hass.config_entries.async_setup(entry.entry_id)
            await hass.async_block_till_done()

        coordinator = hass.data[DOMAIN][entry.entry_id][DATA_COORDINATOR]
        try:
            registry = er.async_get(hass)
            enabled_id = _entity_id(registry, entry.entry_id, "timed_charge_enabled")
            max_soc_id = _entity_id(registry, entry.entry_id, "max_soc")
            start_id = _entity_id(registry, entry.entry_id, "timed_charge_start")

            # Die gespeicherte Konfiguration ist vollständig zurück ...
            assert hass.states.get(enabled_id).state == "on"
            assert hass.states.get(max_soc_id).state == "90"
            assert hass.states.get(start_id).state == "01:00:00"
            assert coordinator.sun_charge_active is True

            # ... und der Ladevorgang lief ohne Unterbrechung weiter.
            assert (REG_SUN_IC_CONTROL_MODE, SUN_IC_CONTROL_MODE_SMARTMETER) not in (
                writes
            )
            control_mode_writes = [
                value for address, value in writes if address == REG_SUN_IC_CONTROL_MODE
            ]
            assert control_mode_writes == [SUN_IC_CONTROL_MODE_SETPOINT]
        finally:
            await coordinator.async_stop_sun_charge()
            await hass.config_entries.async_unload(entry.entry_id)
            await hass.async_block_till_done()
    finally:
        await server.shutdown()
