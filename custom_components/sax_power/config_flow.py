"""Config flow for SAX Power."""

from __future__ import annotations

import logging
import re
from collections.abc import Callable
from functools import cached_property
from typing import Any

import voluptuous as vol
from homeassistant.config_entries import (
    SOURCE_DHCP,
    ConfigEntry,
    ConfigEntryState,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.const import (
    CONF_HOST,
    CONF_PORT,
    CURRENCY_EURO,
    PERCENTAGE,
    UnitOfEnergy,
)
from homeassistant.core import callback
from homeassistant.data_entry_flow import AbortFlow
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import selector
from homeassistant.helpers.device_registry import format_mac
from homeassistant.helpers.service_info.dhcp import DhcpServiceInfo
from pymodbus.client import AsyncModbusTcpClient
from pymodbus.exceptions import ModbusException

from . import modbus_connection_settings
from .application.bridge_inputs import (
    bridge_charge_min_energy_kwh_from_options,
    bridge_charge_soc_buffer_from_options,
    require_bridge_charge_min_energy_kwh,
    require_bridge_charge_soc_buffer,
)
from .application.economics import parse_price
from .application.tariff_profiles import (
    bridge_charge_selected,
    tariff_profiles_from_options,
)
from .binary_sensor import BINARY_SENSOR_DESCRIPTIONS
from .const import (
    ALL_MONTHS,
    BRIDGE_CHARGE_MIN_ENERGY_STEP_KWH,
    BRIDGE_CHARGE_SETTING_KEYS,
    CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED,
    CONF_BRIDGE_CHARGE_ENABLED,
    CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH,
    CONF_BRIDGE_CHARGE_SOC_BUFFER,
    CONF_DASHBOARD_TARIFF_PROFILES,
    CONF_ECONOMICS_FEED_IN_PRICE,
    CONF_ECONOMICS_FIXED_IMPORT_PRICE,
    CONF_ECONOMICS_INVESTMENT_COST,
    CONF_ECONOMICS_PRIOR_RESULT,
    CONF_ECONOMICS_TARIFF_TYPE,
    CONF_ECONOMICS_TOU_BASE_PRICE,
    CONF_FIXED_TIME_CHARGE_ENABLED,
    CONF_FIXED_TIME_CHARGE_START,
    CONF_GRID_SERVING_PV_FORECAST_SENSOR,
    CONF_METER_POSITIVE_IMPORT,
    CONF_PRICE_ATTRIBUTE,
    CONF_PRICE_SENSOR,
    CONF_PRICE_UNIT,
    CONF_PV_FORECAST_FACTOR,
    CONF_PV_FORECAST_SENSOR,
    CONF_SCAN_INTERVAL,
    CONF_SLAVE_ID_BASIC,
    CONF_SLAVE_ID_EXTENDED,
    CONF_TIMED_CHARGE_ENABLED,
    CONF_TIMED_CHARGE_END,
    CONF_TIMED_CHARGE_START,
    CONF_TOU_STORAGE_CHARGING,
    CONF_VUE_DASHBOARD_DISMISSED_VERSION,
    CONF_VUE_DASHBOARD_VERSION,
    DEFAULT_PORT,
    DEFAULT_PRICE_UNIT,
    DEFAULT_PV_FORECAST_FACTOR,
    DEFAULT_SCAN_INTERVAL,
    DEFAULT_SLAVE_ID_BASIC,
    DEFAULT_SLAVE_ID_EXTENDED,
    DEFAULT_TIMED_CHARGE_ENABLED,
    DEFAULT_TIMED_CHARGE_END,
    DEFAULT_TIMED_CHARGE_START,
    DOMAIN,
    ECONOMICS_INVESTMENT_COST_STEP,
    ECONOMICS_OPTION_KEYS,
    ECONOMICS_PRICE_DECIMALS,
    ECONOMICS_PRIOR_RESULT_STEP,
    ECONOMICS_TOU_WINDOW_KEYS,
    MAX_BRIDGE_CHARGE_MIN_ENERGY_KWH,
    MAX_ECONOMICS_FEED_IN_PRICE,
    MAX_ECONOMICS_IMPORT_PRICE,
    MAX_ECONOMICS_INVESTMENT_COST,
    MAX_ECONOMICS_PRIOR_RESULT,
    MAX_PV_FORECAST_FACTOR,
    MAX_SOC,
    MIN_ECONOMICS_FEED_IN_PRICE,
    MIN_ECONOMICS_IMPORT_PRICE,
    MIN_ECONOMICS_INVESTMENT_COST,
    MIN_ECONOMICS_PRIOR_RESULT,
    MIN_PV_FORECAST_FACTOR,
    MIN_SOC,
    PRICE_UNITS,
    READ_BLOCK_EXT_LOW1_COUNT,
    READ_BLOCK_EXT_LOW1_START,
    REG_SOC,
)
from .domain.sunspec import SunSpecDecodeError, decode_identity
from .domain.tariff import TariffType
from .sensor import SENSOR_DESCRIPTIONS

_LOGGER = logging.getLogger(__name__)

_MAC_UNIQUE_ID_PATTERN = re.compile(r"(?:[0-9a-f]{2}:){5}[0-9a-f]{2}")

# Feste Entity-Anzahl je Plattform für die Zusammenfassung auf der
# Abschlussseite der Ersteinrichtung (async_step_finish). sensor.py/
# binary_sensor.py und die zwölf Monats-Schalter je Mechanismus in switch.py
# wachsen am ehesten künftig weiter und werden deshalb dynamisch über die
# jeweiligen Beschreibungslisten/ALL_MONTHS gezählt; number.py, select.py,
# time.py sowie die fünf nicht-monatsbezogenen Schalter in switch.py legen
# dagegen eine feste, hier nachgeführte Anzahl an - siehe die jeweiligen
# async_setup_entry-Funktionen.
_ENTITY_COUNT_SENSOR_FIXED = 2  # SaxPowerEnergySensor: geladen/entladen
_ENTITY_COUNT_NUMBER = 9
_ENTITY_COUNT_SELECT = 1
_ENTITY_COUNT_TIME = 4
_ENTITY_COUNT_SWITCH_FIXED = 5
# Monats-Schalter-Sätze in switch.py: zeitgesteuertes Laden, netzdienliches
# Laden (siehe REQ-GRID-SERVING-CHARGE).
_ENTITY_COUNT_MONTH_SWITCH_SETS = 2


def _expected_entity_count() -> int:
    return (
        len(SENSOR_DESCRIPTIONS)
        + _ENTITY_COUNT_SENSOR_FIXED
        + len(BINARY_SENSOR_DESCRIPTIONS)
        + _ENTITY_COUNT_NUMBER
        + _ENTITY_COUNT_SELECT
        + _ENTITY_COUNT_TIME
        + _ENTITY_COUNT_SWITCH_FIXED
        + _ENTITY_COUNT_MONTH_SWITCH_SETS * len(ALL_MONTHS)
    )


def _is_mac_unique_id(unique_id: str | None) -> bool:
    """Return whether an entry ID is a normalized network MAC address."""
    return (
        unique_id is not None
        and _MAC_UNIQUE_ID_PATTERN.fullmatch(unique_id) is not None
    )


# Gemeinsames Schema für Ersteinrichtung (async_step_user) und spätere
# IP-/Verbindungsänderung (async_step_reconfigure). Vorbelegungen für den
# Reconfigure-Fall werden per add_suggested_values_to_schema() injiziert,
# die hier hinterlegten `default`-Werte gelten nur für die Ersteinrichtung.
STEP_CONNECTION_SCHEMA = vol.Schema(
    {
        vol.Required(CONF_HOST): cv.string,
        vol.Required(CONF_PORT, default=DEFAULT_PORT): cv.port,
        vol.Required(CONF_SLAVE_ID_BASIC, default=DEFAULT_SLAVE_ID_BASIC): vol.All(
            vol.Coerce(int), vol.Range(min=0, max=255)
        ),
        vol.Required(
            CONF_SLAVE_ID_EXTENDED, default=DEFAULT_SLAVE_ID_EXTENDED
        ): vol.All(vol.Coerce(int), vol.Range(min=0, max=255)),
        vol.Required(CONF_SCAN_INTERVAL, default=DEFAULT_SCAN_INTERVAL): vol.All(
            vol.Coerce(int), vol.Range(min=5, max=3600)
        ),
        vol.Required(CONF_METER_POSITIVE_IMPORT, default=False): bool,
    }
)

# Zweiter, optionaler Schritt der Ersteinrichtung (siehe async_step_grid_charge):
# Vorbelegung für das zeitgesteuerte Laden (switch.py/time.py). Alle Felder
# sind optional - wird das Formular ohne Änderungen abgeschickt, gelten die
# hier hinterlegten Defaults (deaktiviert, Zeitfenster 00:00-00:05). Nur für
# den allerersten Start eines neuen Eintrags relevant, siehe
# entity.initial_config_value.
STEP_GRID_CHARGE_SCHEMA = vol.Schema(
    {
        vol.Optional(
            CONF_TIMED_CHARGE_ENABLED, default=DEFAULT_TIMED_CHARGE_ENABLED
        ): cv.boolean,
        vol.Optional(
            CONF_TIMED_CHARGE_START, default=DEFAULT_TIMED_CHARGE_START
        ): selector.TimeSelector(),
        vol.Optional(
            CONF_TIMED_CHARGE_END, default=DEFAULT_TIMED_CHARGE_END
        ): selector.TimeSelector(),
    }
)


class CannotConnect(Exception):
    """TCP-Verbindung zum SAX Speicher (Basic Mode) konnte nicht hergestellt werden."""


class InvalidResponse(Exception):
    """Modbus-Antwort enthält keinen gültigen SOC (z. B. falsche Slave-ID)."""


async def _async_validate_connection(host: str, port: int, slave_id: int) -> None:
    """Try to connect and read the SOC register to validate the config.

    Unterscheidet zwei Fehlerarten für gezieltere Rückmeldung im UI:
    CannotConnect (TCP-Verbindung scheitert, z. B. falsche IP/Port) vs.
    InvalidResponse (Verbindung steht, aber der Speicher lehnt die Anfrage
    ab, was meist auf eine falsche Slave-ID hindeutet).
    """
    client = AsyncModbusTcpClient(host=host, port=port)
    try:
        try:
            if not await client.connect():
                raise CannotConnect
        except (ModbusException, OSError) as err:
            raise CannotConnect from err

        try:
            result = await client.read_holding_registers(
                address=REG_SOC, count=1, device_id=slave_id
            )
        except (ModbusException, OSError) as err:
            raise CannotConnect from err
        if result.isError():
            raise InvalidResponse
        # REQ-IP-CONFIGURABLE-UI: Eine quittierte Antwort allein belegt
        # noch keinen lesbaren SAX-Speicher (z. B. falsche Slave-ID).
        if not result.registers:
            raise InvalidResponse
        soc = result.registers[0]
        if (
            isinstance(soc, bool)
            or not isinstance(soc, int)
            or not MIN_SOC <= soc <= MAX_SOC
        ):
            raise InvalidResponse
    finally:
        client.close()


async def _async_read_finish_summary(
    host: str, port: int, slave_id_extended: int
) -> dict[str, Any]:
    """Liest Hersteller/Modell/Firmware/Seriennummer für die Abschlussseite
    der Ersteinrichtung (async_step_finish).

    Rein informativ, siehe anforderung.yaml REQ-SETUP-FINISH-SUMMARY: die
    Basic-Mode-Verbindung wurde bereits in _async_step_connection validiert,
    ein hier fehlschlagender SunSpec-Modus-Block (analog zu
    REQ-EXTENDED-MODE-RESILIENCE) darf die Ersteinrichtung deshalb nicht
    blockieren - er wird nur als "nicht erreichbar" ausgewiesen.
    """
    summary: dict[str, Any] = {
        "sunspec_available": False,
        "sun_manufacturer": None,
        "sun_model": None,
        "sun_version_master": None,
        "sun_version_gateway": None,
        "sun_serial_number": None,
    }
    client = AsyncModbusTcpClient(host=host, port=port)
    try:
        try:
            if not await client.connect():
                return summary
        except ModbusException, OSError:
            return summary

        try:
            result = await client.read_holding_registers(
                address=READ_BLOCK_EXT_LOW1_START,
                count=READ_BLOCK_EXT_LOW1_COUNT,
                device_id=slave_id_extended,
            )
        except ModbusException, OSError:
            return summary
        if result.isError():
            return summary

        # Derselbe Decoder wie im Coordinator (siehe domain/sunspec.py):
        # Zusammenfassung und Sensoren beschreiben dasselbe Gerät und dürfen
        # sich nicht auseinanderentwickeln.
        try:
            identity = decode_identity(result.registers)
        except SunSpecDecodeError:
            return summary

        summary["sunspec_available"] = True
        summary.update(identity.as_data())
    finally:
        client.close()
    return summary


#: Anzeigetext für einen Identitätswert, den das Gerät nicht meldet.
UNKNOWN_IDENTITY_TEXT = "unbekannt"


def _format_firmware_part(label: str, version: int | None) -> str:
    """Ein Halbsatz der Firmware-Zeile ("Master V61"), robust gegen ein
    fehlendes Register."""
    if version is None:
        return f"{label} {UNKNOWN_IDENTITY_TEXT}"
    return f"{label} V{version}"


class SaxPowerConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow for SAX Power."""

    VERSION = 1

    _connection_data: dict[str, Any]
    _grid_charge_data: dict[str, Any]
    _discovered_ip: str | None = None

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> SaxPowerOptionsFlow:
        return SaxPowerOptionsFlow()

    @callback
    def _async_abort_if_configured(self) -> None:
        """Keep onboarding limited to one storage system (REQ-IP-CONFIGURABLE-UI)."""
        # Das Manifest-Flag single_config_entry würde auch DHCP-IP-Updates
        # vor async_step_dhcp sperren (REQ-DHCP-DISCOVERY).
        if self._async_current_entries(include_ignore=False):
            raise AbortFlow("single_instance_allowed")

    async def async_step_dhcp(
        self, discovery_info: DhcpServiceInfo
    ) -> ConfigFlowResult:
        """DHCP-Discovery (siehe anforderung.yaml, REQ-DHCP-DISCOVERY).

        Bricht ab, wenn der Host bereits über einen bestehenden Eintrag
        konfiguriert ist (unabhängig von Port/Slave-IDs). Die MAC-Adresse
        bleibt die dauerhafte unique_id eines per DHCP eingerichteten
        Speichers: bei einer späteren Lease mit neuer IP wird nur der Host
        des vorhandenen Eintrags aktualisiert und dessen Reload geplant.
        Dieselbe ID verhindert zugleich parallele Discovery-Flows für
        wiederholte Broadcasts desselben Geräts.
        """
        self._async_abort_entries_match({CONF_HOST: discovery_info.ip})

        await self.async_set_unique_id(format_mac(discovery_info.macaddress))
        self._abort_if_unique_id_configured(
            updates={CONF_HOST: discovery_info.ip}, reload_on_update=False
        )

        self._discovered_ip = discovery_info.ip
        self.context["title_placeholders"] = {"host": discovery_info.ip}
        return await self.async_step_user()

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        self._async_abort_if_configured()
        return await self._async_step_connection(user_input, step_id="user")

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Verbindungsdaten (u. a. IP-Adresse) eines bestehenden Eintrags ändern.

        Über das Kontextmenü des Geräts ("Neu konfigurieren") jederzeit
        aufrufbar. Die neuen Werte werden validiert und ersetzen bei Erfolg
        vollständig die bisherigen Verbindungsdaten; die Integration wird
        anschließend automatisch neu geladen.
        """
        return await self._async_step_connection(user_input, step_id="reconfigure")

    async def _async_step_connection(
        self, user_input: dict[str, Any] | None, *, step_id: str
    ) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        reconfigure_entry = (
            self._get_reconfigure_entry() if step_id == "reconfigure" else None
        )

        if user_input is not None:
            host = user_input[CONF_HOST]
            port = user_input[CONF_PORT]

            if reconfigure_entry is not None:
                # Schließt Kollisionen mit einem *anderen* bereits
                # konfigurierten Eintrag aus; der eigene (zu ändernde)
                # Eintrag wird dabei automatisch ausgenommen.
                self._async_abort_entries_match({CONF_HOST: host, CONF_PORT: port})
            elif self.source == SOURCE_DHCP:
                # Die vom DHCP-Schritt gesetzte MAC bleibt die Geräte-ID.
                # Der erneute Zielabgleich schützt auch dann vor Kollisionen,
                # wenn der Anwender die vorbelegte IP im Formular ändert.
                self._async_abort_entries_match({CONF_HOST: host, CONF_PORT: port})
                self._abort_if_unique_id_configured()
            else:
                self._async_abort_entries_match({CONF_HOST: host, CONF_PORT: port})
                await self.async_set_unique_id(f"{host}:{port}")
                self._abort_if_unique_id_configured()

            meter_change_only = (
                reconfigure_entry is not None
                and user_input.get(CONF_METER_POSITIVE_IMPORT, False)
                != reconfigure_entry.data.get(CONF_METER_POSITIVE_IMPORT, False)
                and modbus_connection_settings(user_input)
                == modbus_connection_settings(reconfigure_entry.data)
            )
            try:
                if not meter_change_only:
                    await _async_validate_connection(
                        host, port, user_input[CONF_SLAVE_ID_BASIC]
                    )
            except CannotConnect:
                errors["base"] = "cannot_connect"
            except InvalidResponse:
                errors["base"] = "invalid_response"
            else:
                if reconfigure_entry is not None:
                    unique_id = (
                        reconfigure_entry.unique_id
                        if _is_mac_unique_id(reconfigure_entry.unique_id)
                        else f"{host}:{port}"
                    )
                    updated_data = dict(user_input)
                    for dashboard_key in (
                        CONF_VUE_DASHBOARD_VERSION,
                        CONF_VUE_DASHBOARD_DISMISSED_VERSION,
                    ):
                        # REQ-VUE-DASHBOARD-REPAIR: Bestätigte Bundle-Stände
                        # überleben einen Wechsel der Verbindungsdaten.
                        if dashboard_key in reconfigure_entry.data:
                            updated_data[dashboard_key] = reconfigure_entry.data[
                                dashboard_key
                            ]
                    result = self.async_update_and_abort(
                        reconfigure_entry,
                        data=updated_data,
                        unique_id=unique_id,
                    )
                    # Nach fehlgeschlagenem Setup fehlt der laufende Update-Listener.
                    if reconfigure_entry.disabled_by is None and (
                        reconfigure_entry.state
                        in (
                            ConfigEntryState.SETUP_RETRY,
                            ConfigEntryState.SETUP_ERROR,
                            ConfigEntryState.NOT_LOADED,
                        )
                    ):
                        self.hass.config_entries.async_schedule_reload(
                            reconfigure_entry.entry_id
                        )
                    return result
                # Ersteinrichtung: Verbindungsdaten merken und weiter zum
                # optionalen Netzladung-Schritt, bevor der Eintrag angelegt
                # wird (siehe async_step_grid_charge).
                self._connection_data = user_input
                return await self.async_step_grid_charge()

        suggested_values = user_input or (
            reconfigure_entry.data
            if reconfigure_entry is not None
            else ({CONF_HOST: self._discovered_ip} if self._discovered_ip else None)
        )
        schema = self.add_suggested_values_to_schema(
            STEP_CONNECTION_SCHEMA, suggested_values
        )
        return self.async_show_form(step_id=step_id, data_schema=schema, errors=errors)

    async def async_step_grid_charge(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Optionale Vorbelegung für das zeitgesteuerte Laden (zweiter Schritt
        der Ersteinrichtung, nur nach erfolgreich validierter Verbindung
        erreichbar - siehe _async_step_connection).

        Alle Felder sind optional (siehe STEP_GRID_CHARGE_SCHEMA); wird das
        Formular unverändert abgeschickt, gelten die dort hinterlegten
        Defaults (deaktiviert, Zeitfenster 00:00-00:05). Die Werte wirken
        sich nur auf den allerersten Start dieses Eintrags aus - siehe
        entity.initial_config_value sowie anforderung.yaml,
        REQ-TIMED-SOC-CHARGE.
        """
        self._async_abort_if_configured()
        if user_input is not None:
            self._grid_charge_data = user_input
            return await self.async_step_finish()
        return self.async_show_form(
            step_id="grid_charge", data_schema=STEP_GRID_CHARGE_SCHEMA
        )

    async def async_step_finish(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Dritter, abschließender Schritt der Ersteinrichtung: reine
        Zusammenfassung ohne eigene Eingabefelder (siehe anforderung.yaml,
        REQ-SETUP-FINISH-SUMMARY). Der Config Entry wird erst hier angelegt,
        nachdem die Zusammenfassung feststeht - vorher (async_step_grid_charge)
        existiert er noch nicht, ein zwischenzeitlicher Abbruch des Flows
        legt also keinen unvollständigen Eintrag an.
        """
        self._async_abort_if_configured()
        if user_input is not None:
            return self.async_create_entry(
                title="SAX Power Home",
                data={
                    **self._connection_data,
                    **self._grid_charge_data,
                    CONF_VUE_DASHBOARD_VERSION: "",
                },
            )

        summary = await _async_read_finish_summary(
            self._connection_data[CONF_HOST],
            self._connection_data[CONF_PORT],
            self._connection_data[CONF_SLAVE_ID_EXTENDED],
        )
        if summary["sunspec_available"]:
            # decode_identity liefert None, sobald ein Register den SunSpec-
            # Sentinel "not implemented" meldet (REQ-SUNSPEC-DATATYPES) -
            # dann "unbekannt" anzeigen statt "V None"/"None".
            firmware = (
                f"{_format_firmware_part('Master', summary['sun_version_master'])} / "
                f"{_format_firmware_part('Gateway', summary['sun_version_gateway'])}"
            )
            serial_number = (
                UNKNOWN_IDENTITY_TEXT
                if summary["sun_serial_number"] is None
                else str(summary["sun_serial_number"])
            )
            sunspec_status = "Erreichbar"
        else:
            firmware = "Nicht verfügbar (SunSpec-Modus nicht erreichbar)"
            serial_number = "Nicht verfügbar (SunSpec-Modus nicht erreichbar)"
            sunspec_status = "Nicht erreichbar"

        return self.async_show_form(
            step_id="finish",
            data_schema=vol.Schema({}),
            description_placeholders={
                "firmware": firmware,
                "serial_number": serial_number,
                "sunspec_status": sunspec_status,
                "entity_count": str(_expected_entity_count()),
            },
        )


class _BridgeNumberSelector(selector.NumberSelector):
    """Validate before the base selector can coerce the submitted number."""

    def __init__(
        self, config: selector.NumberSelectorConfig, validate: Callable[[object], float]
    ) -> None:
        super().__init__(config)
        self._validate = validate

    def __call__(self, data: Any) -> float:
        try:
            return self._validate(data)
        except ValueError as err:
            raise vol.Invalid(str(err)) from err


# Options Flow (siehe SaxPowerOptionsFlow): Konfiguration des
# preisoptimierten Ladens. Bewusst NICHT Teil der Ersteinrichtung - die
# Integration ist ohne Strompreis-Sensor voll funktionsfähig, und der
# passende Sensor existiert bei einer frischen Home-Assistant-Installation
# oft noch gar nicht. Siehe anforderung.yaml, REQ-DYNAMIC-PRICE-CHARGE.
STEP_OPTIONS_SCHEMA = vol.Schema(
    {
        vol.Optional(CONF_PRICE_SENSOR): selector.EntitySelector(
            selector.EntitySelectorConfig(domain="sensor")
        ),
        vol.Optional(CONF_PRICE_ATTRIBUTE): selector.TextSelector(),
        vol.Required(CONF_PRICE_UNIT, default=DEFAULT_PRICE_UNIT): (
            selector.SelectSelector(
                selector.SelectSelectorConfig(
                    options=list(PRICE_UNITS),
                    translation_key="price_unit",
                    mode=selector.SelectSelectorMode.DROPDOWN,
                )
            )
        ),
        vol.Optional(CONF_PV_FORECAST_SENSOR): selector.EntitySelector(
            selector.EntitySelectorConfig(domain="sensor")
        ),
        vol.Optional(CONF_BRIDGE_CHARGE_ENABLED, default=False): cv.boolean,
        vol.Optional(CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH): _BridgeNumberSelector(
            selector.NumberSelectorConfig(
                min=0,
                max=MAX_BRIDGE_CHARGE_MIN_ENERGY_KWH,
                step=BRIDGE_CHARGE_MIN_ENERGY_STEP_KWH,
                mode=selector.NumberSelectorMode.BOX,
                unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
            ),
            require_bridge_charge_min_energy_kwh,
        ),
        vol.Optional(CONF_BRIDGE_CHARGE_SOC_BUFFER): _BridgeNumberSelector(
            selector.NumberSelectorConfig(
                min=MIN_SOC,
                max=MAX_SOC,
                step=1,
                mode=selector.NumberSelectorMode.BOX,
                unit_of_measurement=PERCENTAGE,
            ),
            require_bridge_charge_soc_buffer,
        ),
        vol.Optional(CONF_GRID_SERVING_PV_FORECAST_SENSOR): selector.EntitySelector(
            selector.EntitySelectorConfig(domain="sensor")
        ),
        vol.Required(
            CONF_PV_FORECAST_FACTOR, default=DEFAULT_PV_FORECAST_FACTOR
        ): vol.All(
            vol.Coerce(int),
            vol.Range(min=MIN_PV_FORECAST_FACTOR, max=MAX_PV_FORECAST_FACTOR),
        ),
        vol.Required(
            CONF_ECONOMICS_TARIFF_TYPE, default=TariffType.DISABLED.value
        ): selector.SelectSelector(
            selector.SelectSelectorConfig(
                options=[tariff_type.value for tariff_type in TariffType],
                translation_key="economics_tariff_type",
                mode=selector.SelectSelectorMode.DROPDOWN,
            )
        ),
        # REQ-ECONOMICS-AMORTIZATION: unabhängig von der Tarifart (siehe
        # const.ECONOMICS_OPTION_KEYS) - ein Tarifwechsel darf die
        # Investitionskosten nicht löschen. Leer lassen deaktiviert
        # sämtliche Investitions-/Amortisationssensoren.
        vol.Optional(CONF_ECONOMICS_INVESTMENT_COST): selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=MIN_ECONOMICS_INVESTMENT_COST,
                max=MAX_ECONOMICS_INVESTMENT_COST,
                step=ECONOMICS_INVESTMENT_COST_STEP,
                mode=selector.NumberSelectorMode.BOX,
                unit_of_measurement=CURRENCY_EURO,
            )
        ),
        # REQ-ECONOMICS-AMORTIZATION: Ertrag aus der Zeit VOR dieser
        # Integration. Wirkt nur auf die Amortisationssensoren, nicht auf
        # das operative Ergebnis (siehe const.CONF_ECONOMICS_PRIOR_RESULT).
        vol.Optional(CONF_ECONOMICS_PRIOR_RESULT): selector.NumberSelector(
            selector.NumberSelectorConfig(
                min=MIN_ECONOMICS_PRIOR_RESULT,
                max=MAX_ECONOMICS_PRIOR_RESULT,
                step=ECONOMICS_PRIOR_RESULT_STEP,
                mode=selector.NumberSelectorMode.BOX,
                unit_of_measurement=CURRENCY_EURO,
            )
        ),
    }
)


# --------------------------------------------------------------------------
# Wirtschaftlichkeitsauswertung (siehe anforderung.yaml,
# REQ-ECONOMICS-TARIFFS): Der Tariftyp wird bereits auf der ersten
# Options-Seite gewählt. Festpreis/dynamisch fragen anschließend ihre Preise
# ab; das Tagesprofil wird ausschließlich im Dashboard bearbeitet.
# --------------------------------------------------------------------------


def _round_to_price_step(value: float) -> float:
    """Eingabe auf die Schrittweite ECONOMICS_PRICE_STEP festlegen.

    Der NumberSelector kann sie nicht selbst erzwingen (er lässt als
    kleinste Schrittweite 0,001 zu); ohne diese Rundung landeten
    Fließkomma-Artefakte einer freien Eingabe dauerhaft in entry.options.
    """
    return round(float(value), ECONOMICS_PRICE_DECIMALS)


def _price_selector(minimum: float, maximum: float) -> selector.NumberSelector:
    """Eingabefeld für einen Brutto-Arbeitspreis in ct/kWh.

    Bewusst ein nackter NumberSelector ohne umschließendes vol.All: Home
    Assistant übersetzt jedes Formularschema für das Frontend mit
    voluptuous_serialize, und dabei muss JEDER Validator eines vol.All
    übersetzbar sein. Eine gewöhnliche Python-Funktion (hier früher
    _round_to_price_step) ist es nicht - die Serialisierung scheiterte mit
    "Unable to convert schema", und zwar erst NACH dem eigentlichen
    Flow-Schritt in der Websocket-Schicht. Das Frontend bekam damit kein
    Formular, sondern nur "Unknown error occurred", und keine einzige
    Tarifseite war mehr erreichbar (Issue #135). Gerundet wird deshalb
    jetzt im Schritt selbst (_round_price_fields); die Bereichsprüfung
    übernimmt der NumberSelector weiterhin selbst.
    """
    return selector.NumberSelector(
        selector.NumberSelectorConfig(
            min=minimum * 100,
            max=maximum * 100,
            step="any",
            mode=selector.NumberSelectorMode.BOX,
            unit_of_measurement="ct/kWh",
        )
    )


# Die Preisfelder der Folgeseiten sind im Schema bewusst vol.Optional und
# werden erst im Schritt selbst auf Vollständigkeit geprüft
# (_missing_prices): Ein vol.Required scheitert bereits in der
# Schema-Validierung von Home Assistant, also VOR dem Schritt - der
# Anwender sähe dann die unübersetzte Rohmeldung "required key not
# provided" statt eines erklärenden Feldfehlers. Pflicht bleiben sie
# dadurch trotzdem: ohne Preis wird kein Eintrag geschrieben.
_FEED_IN_FIELD = {
    vol.Optional(CONF_ECONOMICS_FEED_IN_PRICE): _price_selector(
        MIN_ECONOMICS_FEED_IN_PRICE, MAX_ECONOMICS_FEED_IN_PRICE
    ),
}

# ALLOW_EXTRA: Schickt das Frontend die erste Seite ein zweites Mal ab
# (Doppelklick bzw. Enter im Eingabefeld plus Klick auf "Absenden"),
# während der Flow bereits auf dieser Folgeseite steht, prüft Home
# Assistant diese Werte gegen DIESES Schema. Ohne ALLOW_EXTRA quittiert
# das der Dialog mit einer Wand aus "extra keys not allowed @
# data[...]"-Rohmeldungen; mit ALLOW_EXTRA erkennt der Schritt die
# wiederholte erste Seite und wiederholt sie einfach (siehe
# SaxPowerOptionsFlow._async_repeat_init).
STEP_ECONOMICS_FIXED_SCHEMA = vol.Schema(
    {
        **_FEED_IN_FIELD,
        vol.Optional(CONF_ECONOMICS_FIXED_IMPORT_PRICE): _price_selector(
            MIN_ECONOMICS_IMPORT_PRICE, MAX_ECONOMICS_IMPORT_PRICE
        ),
    },
    extra=vol.ALLOW_EXTRA,
)

STEP_ECONOMICS_DYNAMIC_SCHEMA = vol.Schema(dict(_FEED_IN_FIELD), extra=vol.ALLOW_EXTRA)

_TOP_LEVEL_PRICE_KEYS = (
    CONF_ECONOMICS_FEED_IN_PRICE,
    CONF_ECONOMICS_FIXED_IMPORT_PRICE,
)


def _round_price_fields(user_input: dict[str, Any]) -> dict[str, Any]:
    """REQ-ECONOMICS-TARIFFS: Cent-Eingaben einmalig in gespeicherte Euro wandeln."""
    rounded = dict(user_input)
    for key in _TOP_LEVEL_PRICE_KEYS:
        if (price := parse_price(rounded.get(key))) is not None:
            rounded[key] = _round_to_price_step(price / 100)
    return rounded


#: Fehlende Pflichtpreise werden direkt am betroffenen Feld gemeldet.
_PRICE_REQUIRED_ERROR = "economics_price_required"


class SaxPowerOptionsFlow(OptionsFlow):
    """Konfiguration von Preisautomatik und getrennten PV-Prognosequellen.

    Hier stehen die Auswahl und Interpretation der Quell-Sensoren sowie
    die gemeinsame Konfiguration der verbrauchsabhängigen Ladeplanung.
    Strategie, Preisgrenze, Anzahl Stunden, Ziel-SOC und Mindestprognose
    sind echte Entities am SAX-Gerät
    (select.py/number.py) und damit automatisierbar und in Dashboards
    nutzbar. Die Strategie hat deshalb bewusst KEIN eigenes Feld hier: eine
    im Options Flow hinterlegte Vorgabe hätte ohnehin nur beim allerersten
    Start (vor dem ersten gespeicherten Zustand der Select-Entity)
    überhaupt eine Wirkung gehabt und würde dem Anwender fälschlich
    suggerieren, sie ließe sich hier jederzeit ändern - siehe
    select.SaxPowerPriceStrategySelect.
    """

    #: Auf der ersten Seite abgeschickte Werte, bis der tarifspezifische
    #: Folgeschritt sie vervollständigt (siehe async_step_init).
    _base_options: dict[str, Any]

    @cached_property
    def _initial_bridge_selected(self) -> bool:
        return bridge_charge_selected(self.config_entry.options)

    @cached_property
    def _initial_bridge_settings(self) -> dict[str, float]:
        """Remember the values first seen by this options flow."""
        options = self.config_entry.options
        minimum_energy = bridge_charge_min_energy_kwh_from_options(options)
        return {
            CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH: minimum_energy,
            CONF_BRIDGE_CHARGE_SOC_BUFFER: bridge_charge_soc_buffer_from_options(
                options
            ),
        }

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            # Programmatic flow initialization can submit data before HA has
            # shown the form and validated it against its schema.
            if self.cur_step is None:
                user_input = STEP_OPTIONS_SCHEMA(user_input)
            tariff_type = TariffType(user_input[CONF_ECONOMICS_TARIFF_TYPE])
            current = self.config_entry.options
            if (
                tariff_type is TariffType.TIME_OF_USE
                and current.get(CONF_ECONOMICS_TARIFF_TYPE) == tariff_type
                and user_input.get(CONF_BRIDGE_CHARGE_ENABLED)
                == self._initial_bridge_selected
            ):
                # An unchanged checkbox must respect a newer method selected in HA.
                user_input = {
                    **user_input,
                    CONF_BRIDGE_CHARGE_ENABLED: bridge_charge_selected(current),
                }
            if user_input.get(CONF_BRIDGE_CHARGE_ENABLED) and not user_input.get(
                CONF_PV_FORECAST_SENSOR
            ):
                errors[CONF_PV_FORECAST_SENSOR] = "bridge_pv_start_required"
            elif (
                user_input.get(CONF_BRIDGE_CHARGE_ENABLED)
                and tariff_type is not TariffType.TIME_OF_USE
            ):
                errors[CONF_ECONOMICS_TARIFF_TYPE] = "bridge_tariff_required"
            elif tariff_type is TariffType.DYNAMIC and not user_input.get(
                CONF_PRICE_SENSOR
            ):
                # Der dynamische Tarif hat bewusst keine eigene
                # Sensor-Option: Wirtschaftlichkeit und Ladeplanung müssen
                # denselben Preis sehen (REQ-ECONOMICS-TARIFFS). Ohne
                # ausgewählten Sensor gäbe es also gar keine Preisquelle.
                errors[CONF_PRICE_SENSOR] = "economics_price_sensor_required"
            else:
                self._base_options = {
                    key: value
                    for key, value in user_input.items()
                    if key not in ECONOMICS_OPTION_KEYS
                }
                # Andere Oberflächen können die Option ändern, während der
                # Dialog offen ist. Nur eine Änderung der Eingabe übernehmen.
                for key, opening_value in self._initial_bridge_settings.items():
                    if self._base_options.get(key) == opening_value:
                        self._base_options.pop(key)
                history = tariff_profiles_from_options(self.config_entry.options)
                if any(history.values()):
                    self._base_options[CONF_DASHBOARD_TARIFF_PROFILES] = history
                self._base_options[CONF_ECONOMICS_TARIFF_TYPE] = tariff_type.value
                return await self._async_step_for_tariff(tariff_type)

        # Bewusst _suggested statt add_suggested_values_to_schema auf den
        # gespeicherten Options: Nach dem Fehler
        # economics_price_sensor_required soll der Anwender nur den
        # fehlenden Sensor nachtragen müssen. Gegen die reinen Options
        # gerendert verlöre das Formular jede andere Änderung derselben
        # Seite (Tarifart, PV-Prognose, Investitionskosten, Vorlauf) - wie
        # bei allen Folgeschritten gewinnt deshalb die letzte Eingabe.
        return self.async_show_form(
            step_id="init",
            data_schema=self._suggested(STEP_OPTIONS_SCHEMA, user_input),
            errors=errors or None,
        )

    async def _async_step_for_tariff(self, tariff_type: TariffType) -> ConfigFlowResult:
        """Nach der Tarifart verzweigen.

        Ein deaktivierter Tarif braucht keine Einspeisevergütung und wird
        deshalb sofort gespeichert - inklusive Wegräumen aller
        tarifspezifischen Altwerte.
        """
        if tariff_type is TariffType.DISABLED:
            return self._save_options(self._base_options)
        if tariff_type is TariffType.FIXED:
            return await self.async_step_economics_fixed()
        if tariff_type is TariffType.TIME_OF_USE:
            # REQ-VUE-CHARGING: Der Dashboard-Editor besitzt das Tagesprofil.
            # Andere Optionsänderungen übernehmen dessen aktuellste Fassung.
            profile = tariff_profiles_from_options(self.config_entry.options)[
                tariff_type
            ]
            for key in (
                CONF_ECONOMICS_FEED_IN_PRICE,
                CONF_ECONOMICS_TOU_BASE_PRICE,
                CONF_TOU_STORAGE_CHARGING,
                *ECONOMICS_TOU_WINDOW_KEYS,
            ):
                if key in profile:
                    self._base_options[key] = profile[key]
            return self._save_options(self._base_options)
        return await self.async_step_economics_dynamic()

    async def async_step_economics_fixed(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Festpreistarif: ein ganztägig konstanter Arbeitspreis."""
        errors: dict[str, str] = {}
        if user_input is not None:
            if (repeated := await self._async_repeat_init(user_input)) is not None:
                return repeated
            errors = _missing_prices(
                user_input,
                (CONF_ECONOMICS_FEED_IN_PRICE, CONF_ECONOMICS_FIXED_IMPORT_PRICE),
            )
            if not errors:
                return self._create_entry(STEP_ECONOMICS_FIXED_SCHEMA, user_input)
        return self.async_show_form(
            step_id="economics_fixed",
            data_schema=self._suggested(STEP_ECONOMICS_FIXED_SCHEMA, user_input),
            errors=errors or None,
        )

    async def async_step_economics_dynamic(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Dynamischer Tarif: Preis aus dem bereits gewählten Preis-Sensor."""
        errors: dict[str, str] = {}
        if user_input is not None:
            if (repeated := await self._async_repeat_init(user_input)) is not None:
                return repeated
            errors = _missing_prices(user_input, (CONF_ECONOMICS_FEED_IN_PRICE,))
            if not errors:
                return self._create_entry(STEP_ECONOMICS_DYNAMIC_SCHEMA, user_input)
        return self.async_show_form(
            step_id="economics_dynamic",
            data_schema=self._suggested(STEP_ECONOMICS_DYNAMIC_SCHEMA, user_input),
            errors=errors or None,
        )

    async def _async_repeat_init(
        self, user_input: dict[str, Any]
    ) -> ConfigFlowResult | None:
        """Wiederholt die erste Seite, falls sie erneut abgeschickt wurde.

        Schickt das Frontend die erste Seite ein zweites Mal ab
        (Doppelklick bzw. Enter im Eingabefeld plus Klick auf "Absenden"),
        prüft Home Assistant diese Werte gegen das Schema dieser
        Folgeseite - erkennbar am Tarifmodell, das es hier gar nicht gibt.
        Ohne diese Behandlung sähe der Anwender eine Wand aus "extra keys
        not allowed @ data[...]"-Rohmeldungen. Stattdessen wird die erste
        Seite einfach erneut ausgewertet: der Dialog landet wieder auf der
        passenden Folgeseite, als wäre nur einmal abgeschickt worden.
        Geprüft wird dabei gegen STEP_OPTIONS_SCHEMA, das Home Assistant
        auf diesem Weg gar nicht mehr anwendet: Ohne diese Prüfung landete
        eine per Websocket von Hand geschickte erste Seite ungeprüft in
        entry.options (fremde Schlüssel, unbrauchbare Werte), und ein
        unbekanntes Tarifmodell ließe async_step_init mit einem
        ValueError aus dem Schritt fliegen. Passt die Eingabe nicht auf
        dieses Schema, ist sie keine wiederholte erste Seite - dann
        liefert die Methode None und der aufrufende Schritt behandelt sie
        wie eine eigene (unvollständige) Eingabe. None ebenso, wenn es
        sich um eine echte Eingabe dieser Seite handelt.
        """
        if CONF_ECONOMICS_TARIFF_TYPE not in user_input:
            return None
        try:
            first_page = STEP_OPTIONS_SCHEMA(user_input)
        except vol.Invalid:
            return None
        return await self.async_step_init(first_page)

    def _create_entry(
        self, schema: vol.Schema, user_input: dict[str, Any]
    ) -> ConfigFlowResult:
        """Speichert erste Seite + Folgeseite, ohne fremde Schlüssel.

        Die Folgeseiten-Schemata lassen zusätzliche Schlüssel zu (siehe
        _async_repeat_init) - gespeichert wird trotzdem ausschließlich, was
        das jeweilige Schema selbst kennt.
        """
        known = {str(marker) for marker in schema.schema}
        # Dashboard edits made while this page was open must survive in history.
        history = tariff_profiles_from_options(self.config_entry.options)
        if any(history.values()):
            self._base_options[CONF_DASHBOARD_TARIFF_PROFILES] = history
        rounded = _round_price_fields(user_input)
        return self._save_options(
            {
                **self._base_options,
                **{key: value for key, value in rounded.items() if key in known},
            },
        )

    def _save_options(self, options: dict[str, Any]) -> ConfigFlowResult:
        current = self.config_entry.options
        preserved = {
            key: current[key]
            for key in (
                *BRIDGE_CHARGE_SETTING_KEYS,
                CONF_FIXED_TIME_CHARGE_ENABLED,
                CONF_FIXED_TIME_CHARGE_START,
            )
            if key in current
        }
        tariff_type = options[CONF_ECONOMICS_TARIFF_TYPE]
        if current.get(CONF_FIXED_TIME_CHARGE_ENABLED) is True and (
            options.get(CONF_BRIDGE_CHARGE_ENABLED) is True
            or tariff_type not in (TariffType.TIME_OF_USE, TariffType.DYNAMIC)
        ):
            preserved[CONF_FIXED_TIME_CHARGE_ENABLED] = False
        if (
            tariff_type == TariffType.TIME_OF_USE
            and options.get(CONF_BRIDGE_CHARGE_ENABLED) is not True
            and tariff_profiles_from_options(current)[TariffType.TIME_OF_USE].get(
                CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED
            )
            is True
        ):
            preserved[CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED] = True
        return self.async_create_entry(title="", data={**preserved, **options})

    def _suggested(
        self, schema: vol.Schema, user_input: dict[str, Any] | None = None
    ) -> vol.Schema:
        """Formular mit den zuletzt eingegebenen bzw. gespeicherten Werten.

        Nach einem Validierungsfehler gewinnt die letzte Cent-Eingabe über
        die aus internen Euro-Preisen umgerechneten gespeicherten Werte.

        `add_suggested_values_to_schema` baut das Schema dafür neu auf und
        verliert dabei dessen `extra`-Einstellung - die wird hier wieder
        übernommen, sonst scheiterte eine erneut abgeschickte erste Seite
        weiterhin an der Schema-Validierung (siehe _async_repeat_init).
        """
        stored = dict(self.config_entry.options)
        if schema is STEP_OPTIONS_SCHEMA:
            stored.update(self._initial_bridge_settings)
            stored[CONF_BRIDGE_CHARGE_ENABLED] = self._initial_bridge_selected
        if schema is STEP_ECONOMICS_DYNAMIC_SCHEMA:
            profile = tariff_profiles_from_options(self.config_entry.options)[
                TariffType.DYNAMIC
            ]
            if CONF_ECONOMICS_FEED_IN_PRICE in profile:
                stored[CONF_ECONOMICS_FEED_IN_PRICE] = profile[
                    CONF_ECONOMICS_FEED_IN_PRICE
                ]
        for key in _TOP_LEVEL_PRICE_KEYS:
            if (price := parse_price(stored.get(key))) is not None:
                stored[key] = round(price * 100, ECONOMICS_PRICE_DECIMALS - 2)
        with_values = self.add_suggested_values_to_schema(
            schema,
            {
                **stored,
                **(user_input or {}),
            },
        )
        return vol.Schema(with_values.schema, extra=schema.extra)


def _missing_prices(
    user_input: dict[str, Any], required_keys: tuple[str, ...]
) -> dict[str, str]:
    """Feldfehler für jeden fehlenden Pflichtpreis einer Tarifseite.

    Die Preisfelder sind im Schema optional (siehe _FEED_IN_FIELD), damit
    ein fehlender Wert als erklärter Feldfehler und nicht als
    unübersetzte Schema-Rohmeldung erscheint - Pflicht sind sie trotzdem.
    """
    return {
        key: (
            _PRICE_REQUIRED_ERROR
            if user_input.get(key) is None
            else "economics_price_invalid"
        )
        for key in required_keys
        if parse_price(user_input.get(key)) is None
    }
