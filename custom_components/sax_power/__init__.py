"""The SAX Power integration."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any

import voluptuous as vol
from homeassistant.auth.permissions.const import CAT_ENTITIES, POLICY_CONTROL
from homeassistant.config_entries import ConfigEntry, ConfigEntryState
from homeassistant.const import CONF_HOST, CONF_PORT, Platform
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import (
    ConfigEntryNotReady,
    HomeAssistantError,
    ServiceValidationError,
    Unauthorized,
    UnknownUser,
)
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import issue_registry as ir
from pymodbus.client import AsyncModbusTcpClient

from .const import (
    ATTR_CONFIRM,
    ATTR_DEVICE_ID,
    ATTR_ENABLED,
    ATTR_END,
    ATTR_FORCE,
    ATTR_POWER,
    ATTR_REASON,
    ATTR_START,
    CHARGING_SETTING_KEYS,
    CONF_BRIDGE_CHARGE_ENABLED,
    CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH,
    CONF_BRIDGE_CHARGE_SOC_BUFFER,
    CONF_DASHBOARD_TARIFF_PROFILES,
    CONF_ECONOMICS_TARIFF_TYPE,
    CONF_METER_POSITIVE_IMPORT,
    CONF_PRICE_UNIT,
    CONF_PV_FORECAST_FACTOR,
    CONF_SCAN_INTERVAL,
    CONF_SLAVE_ID_BASIC,
    CONF_SLAVE_ID_EXTENDED,
    CONF_VUE_DASHBOARD_DISMISSED_VERSION,
    CONF_VUE_DASHBOARD_ENABLED,
    CONF_VUE_DASHBOARD_VERSION,
    DATA_COORDINATOR,
    DEFAULT_BRIDGE_CHARGE_MIN_ENERGY_KWH,
    DEFAULT_BRIDGE_CHARGE_SOC_BUFFER,
    DEFAULT_PORT,
    DEFAULT_PRICE_UNIT,
    DEFAULT_PV_FORECAST_FACTOR,
    DEFAULT_SCAN_INTERVAL,
    DEFAULT_SLAVE_ID_EXTENDED,
    DOMAIN,
    MAX_ECONOMICS_RESTART_REASON_LENGTH,
    MODBUS_RETRIES,
    MODBUS_TIMEOUT,
    SERVICE_REFRESH_PRICE_PLAN,
    SERVICE_RESTART_ECONOMICS_ACCOUNTING,
    SERVICE_SET_CHARGING_SETTINGS,
    SERVICE_SET_GRID_SERVING_WINDOW,
    SERVICE_SET_PRICE_CHARGE_ENABLED,
    SERVICE_SET_TIMED_CHARGE_WINDOW,
    SERVICE_START_GRID_CHARGE,
    SERVICE_STOP_GRID_CHARGE,
)
from .coordinator import SaxPowerCoordinator
from .domain.tariff import TariffType
from .infrastructure.consumption_store import archive_path
from .infrastructure.modbus_framing import SaxModbusPacketTrace
from .infrastructure.repair_issues import async_delete_unlinked_issue
from .vue_dashboard import async_sync_vue_dashboard, async_unload_vue_dashboard

_LOGGER = logging.getLogger(__name__)

PLATFORMS: list[Platform] = [
    Platform.SENSOR,
    Platform.BINARY_SENSOR,
    Platform.NUMBER,
    Platform.SELECT,
    Platform.SWITCH,
    Platform.TIME,
]


def _require_confirm_true(value: Any) -> Any:
    """`confirm` muss exakt True sein - eine fehlende oder falsch
    geschriebene Bestätigung darf niemals als "ja" durchgehen."""
    coerced = cv.boolean(value)
    if coerced is not True:
        raise vol.Invalid("confirm muss genau 'true' sein")
    return coerced


def _coerce_grid_charge_power(value: Any) -> Any:
    """Erhalte Validierungsfehler im übersetzbaren Coordinator-Pfad.

    Ganzzahlige Strings bleiben aus Kompatibilitätsgründen erlaubt. Alle
    anderen Typen werden unverändert weitergereicht, damit der Coordinator
    sie mit ServiceValidationError statt Voluptuous generisch ablehnt.
    """
    if not isinstance(value, str):
        return value
    try:
        return int(value)
    except ValueError:
        return value


SERVICE_GRID_CHARGE_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_DEVICE_ID): cv.string,
        # Wertebereich und Vorzeichen prüft bewusst der Coordinator, damit
        # ungültige numerische Werte als übersetzbare ServiceValidationError
        # statt als generischer Schemafehler beim Anwender ankommen.
        vol.Required(ATTR_POWER): _coerce_grid_charge_power,
    }
)
SERVICE_STOP_SCHEMA = vol.Schema({vol.Required(ATTR_DEVICE_ID): cv.string})
SERVICE_SET_WINDOW_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_DEVICE_ID): cv.string,
        vol.Required(ATTR_START): cv.time,
        vol.Required(ATTR_END): cv.time,
    }
)
SERVICE_SET_CHARGING_SETTINGS_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_DEVICE_ID): cv.string,
        **{vol.Optional(key): object for key in CHARGING_SETTING_KEYS},
    }
)
# `force` überspringt den Bestätigungsdialog für den Konflikt zwischen
# Netzladung und preisoptimiertem Laden (siehe repairs.py) - Automationen
# haben keine Möglichkeit, auf einen Repair-Dialog zu antworten.
SERVICE_SET_PRICE_CHARGE_ENABLED_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_DEVICE_ID): cv.string,
        vol.Required(ATTR_ENABLED): cv.boolean,
        vol.Optional(ATTR_FORCE, default=False): cv.boolean,
    }
)
# `confirm` muss exakt True sein (REQ-ECONOMICS-OBSERVABILITY) - eine
# Automation, die den Bilanzneustart versehentlich ohne bewusste
# Bestätigung aufruft, darf keine Geldsummen zurücksetzen. `reason` ist
# rein diagnostisch (lokaler Diagnose-Download) und auf eine sinnvolle
# Länge begrenzt.
SERVICE_RESTART_ECONOMICS_ACCOUNTING_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_DEVICE_ID): cv.string,
        vol.Required(ATTR_CONFIRM): _require_confirm_true,
        vol.Optional(ATTR_REASON): vol.All(
            cv.string, vol.Length(max=MAX_ECONOMICS_RESTART_REASON_LENGTH)
        ),
    }
)


#: Entities früherer Versionen, die es nicht mehr gibt - als Suffix der
#: unique_id (siehe SaxPowerEntity._apply_identity: "<entry_id>_<suffix>").
#: Die Herkunftskategorie "Herkunft unbekannt" ist entfallen
#: (REQ-ENERGY-ORIGIN), und mit ihr der zugehörige Abdeckungsgrad, der
#: seither konstant 100 % wäre. Der Tages-Roh-Cashflow aus den
#: Snapshot-Ständen vor REQ-ECONOMICS-ACCOUNTING darf nicht als neue
#: Netto-Ersparnis-Historie weitergeführt werden. Auch die entfallene
#: Amortisationsprognose darf nicht als drei dauerhaft nicht verfügbare
#: Entities zurückbleiben. Die internen Werte für unbewertete bzw.
#: unbepreiste Energie werden ebenfalls nicht mehr als Sensoren veröffentlicht.
#: Ohne diese Bereinigung blieben die alten Entities dauerhaft "nicht
#: verfügbar" in der Registry.
_REMOVED_ENTITY_SUFFIXES: tuple[tuple[str, str], ...] = (
    (Platform.SENSOR, "battery_cycles"),
    (Platform.SENSOR, "timed_charge_discharge_status"),
    (Platform.SENSOR, "energy_charged_origin_unknown"),
    (Platform.SENSOR, "energy_origin_coverage"),
    (Platform.SENSOR, "economics_result_today"),
    (Platform.SENSOR, "economics_average_daily_result_30d"),
    (Platform.SENSOR, "economics_projected_annual_result"),
    (Platform.SENSOR, "economics_estimated_payback_date"),
    (Platform.SENSOR, "economics_unvalued_inventory"),
    (Platform.SENSOR, "economics_unpriced_charge"),
    (Platform.SENSOR, "economics_unpriced_discharge"),
)


@callback
def _async_remove_stale_entities(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Entfernt Entities früherer Versionen aus der Entity-Registry.

    Home Assistant räumt eine weggefallene Entity nicht von selbst auf: Sie
    bleibt mit ihrem letzten Zustand als "nicht verfügbar" in der Registry
    und damit in jedem Dashboard und jeder Automation stehen, in der sie
    verwendet wurde. Bewusst nur exakt benannte Suffixe statt eines
    Abgleichs gegen alle aktuellen Beschreibungen - der würde bei einer
    noch nicht geladenen Plattform jede Entity dieser Plattform löschen.
    """
    registry = er.async_get(hass)
    for platform, suffix in _REMOVED_ENTITY_SUFFIXES:
        entity_id = registry.async_get_entity_id(
            platform, DOMAIN, f"{entry.entry_id}_{suffix}"
        )
        if entity_id is None:
            continue
        _LOGGER.info("Entferne die entfallene Entity %s", entity_id)
        registry.async_remove(entity_id)


@callback
def _async_remove_legacy_dashboard_metadata(
    hass: HomeAssistant, entry: ConfigEntry
) -> None:
    """Entferne überholte Metadaten, ohne gespeicherte Nutzer-Dashboards anzufassen."""
    legacy_keys = {
        "create_dashboard",
        "dashboard_update_dismissed",
        CONF_VUE_DASHBOARD_ENABLED,
    }
    data = {key: value for key, value in entry.data.items() if key not in legacy_keys}
    options = {
        key: value for key, value in entry.options.items() if key not in legacy_keys
    }
    # REQ-VUE-DASHBOARD-REPAIR: Automatische Erstaktivierung kennt kein altes Bundle.
    if (
        CONF_VUE_DASHBOARD_VERSION not in data
        and entry.options.get(
            CONF_VUE_DASHBOARD_ENABLED, entry.data.get(CONF_VUE_DASHBOARD_ENABLED)
        )
        is False
    ):
        data[CONF_VUE_DASHBOARD_VERSION] = ""
        data.pop(CONF_VUE_DASHBOARD_DISMISSED_VERSION, None)
    if data != entry.data or options != entry.options:
        hass.config_entries.async_update_entry(entry, data=data, options=options)
    ir.async_delete_issue(hass, DOMAIN, f"dashboard_outdated_{entry.entry_id}")


def modbus_connection_settings(
    data: Mapping[str, Any],
) -> tuple[str, int, int, int, int]:
    """Effektive Verbindungsdaten, einschließlich der Defaults älterer Einträge."""
    return (
        data[CONF_HOST],
        data.get(CONF_PORT, DEFAULT_PORT),
        data[CONF_SLAVE_ID_BASIC],
        data.get(CONF_SLAVE_ID_EXTENDED, DEFAULT_SLAVE_ID_EXTENDED),
        data.get(CONF_SCAN_INTERVAL, DEFAULT_SCAN_INTERVAL),
    )


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up SAX Power from a config entry."""
    _async_remove_legacy_dashboard_metadata(hass, entry)
    _async_remove_stale_entities(hass, entry)
    connection_settings = modbus_connection_settings(entry.data)
    meter_positive_import = entry.data.get(CONF_METER_POSITIVE_IMPORT, False)
    host, port, slave_id, slave_id_extended, scan_interval = connection_settings
    reload_scheduled = False
    bootstrap_complete = False

    async def async_entry_updated(hass: HomeAssistant, updated: ConfigEntry) -> None:
        nonlocal reload_scheduled
        if reload_scheduled or updated.state is ConfigEntryState.UNLOAD_IN_PROGRESS:
            return
        if (
            modbus_connection_settings(updated.data) != connection_settings
            or updated.data.get(CONF_METER_POSITIVE_IMPORT, False)
            != meter_positive_import
        ):
            # REQ-DHCP-DISCOVERY: Auch vor dem Unload eintreffende Änderungen
            # werden vom nächsten Setup mit den jüngsten Daten übernommen.
            reload_scheduled = True
            hass.config_entries.async_schedule_reload(updated.entry_id)
        elif bootstrap_complete:
            await async_update_options(hass, updated)

    entry.async_on_unload(entry.add_update_listener(async_entry_updated))
    client = AsyncModbusTcpClient(
        host=host,
        port=port,
        timeout=MODBUS_TIMEOUT,
        retries=MODBUS_RETRIES,
        trace_packet=SaxModbusPacketTrace(slave_id_extended),
    )
    coordinator: SaxPowerCoordinator | None = None
    try:
        try:
            connected = await client.connect()
        except OSError as err:
            raise ConfigEntryNotReady(
                f"Kann nicht mit {host} verbinden: {err}"
            ) from err
        if not connected:
            raise ConfigEntryNotReady(f"Kann nicht mit {host} verbinden")

        coordinator = SaxPowerCoordinator(
            hass,
            client,
            slave_id=slave_id,
            slave_id_extended=slave_id_extended,
            scan_interval=scan_interval,
            entry_id=entry.entry_id,
            options=entry.options,
            meter_positive_import=meter_positive_import,
        )
        await coordinator.async_load_calibration_state()
        await coordinator.async_load_energy_state()
        # Wie async_load_energy_state: muss vor dem ersten Refresh stehen, da
        # dessen Bootstrap (siehe SaxPowerCoordinator._bootstrap_economics_if_ready)
        # bereits im ersten Refresh laufen kann (REQ-ECONOMICS-ACCOUNTING).
        await coordinator.async_load_economics_state()
        await coordinator.consumption.async_load()
        # Muss vor dem ersten Refresh stehen: der Coordinator kennt danach die
        # vollständige gespeicherte Ladekonfiguration und sperrt bis
        # async_finish_bootstrap() unten jede steuernde Entscheidung. Sonst
        # würde der erste Refresh aus reinen Defaults heraus auswerten und z. B.
        # Register 40051 auf Modus 0 setzen, obwohl ein gespeichertes
        # Ladefenster gerade aktiv ist (anforderung.yaml,
        # REQ-CONTROL-CONFIG-BOOTSTRAP).
        await coordinator.async_load_control_state()
        await coordinator.async_load_timed_charge_state()
        await coordinator.async_load_timed_discharge_state()
        # Der feste 24-Stunden-Zyklus der relativen/Smart-Preisplanung muss
        # vor deren erster Auswertung bekannt sein. Sonst würde ein Neustart
        # bereits verbrauchte Ladedauer wieder freigeben (Issue #154).
        await coordinator.price_planner.async_load_cycle_state()
        await coordinator.async_config_entry_first_refresh()
    except BaseException:
        await _async_rollback_failed_setup(
            hass, entry, client, coordinator, platforms_started=False
        )
        raise

    try:
        hass.data.setdefault(DOMAIN, {})
        hass.data[DOMAIN][entry.entry_id] = {DATA_COORDINATOR: coordinator}

        # Schon der erste Plattform-Forward kann teilweise Entities anlegen,
        # bevor ein späterer Forward fehlschlägt. Der Fehlerpfad dieses
        # zweiten Setup-Abschnitts versucht deshalb stets einen Unload.
        await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

        # Erst nach dem Plattform-Setup: der Planner wertet beim Registrieren
        # sofort einmal aus und braucht dafür die vollständige Konfiguration -
        # entweder aus dem Store (Regelfall) oder aus dem einmaligen
        # RestoreEntity-Migrationspfad der Plattformen (select.py/number.py).
        coordinator.price_planner.async_setup()
        coordinator.pv_forecast_reading.async_setup()
        # Wirtschaftlichkeitsauswertung (REQ-ECONOMICS-TARIFFS): registriert
        # den Zustandsbeobachter des dynamischen Preis-Sensors. Ohne
        # konfigurierten Tarif passiert hier nichts.
        coordinator.tariff_provider.async_setup()
        # Schließt das Bootstrap-Fenster: ab hier ist die Konfiguration
        # vollständig, und genau eine Ladeentscheidung wird angewendet - statt
        # während des Entity-Setups eine Kette von Teilkonfigurationen
        # (REQ-CONTROL-CONFIG-BOOTSTRAP).
        await async_entry_updated(hass, entry)
        if reload_scheduled:
            # REQ-SETUP-ROLLBACK: Am überholten Host keine Ladeautomatik starten.
            raise ConfigEntryNotReady("Verbindungsdaten während des Aufbaus geändert")
        await coordinator.async_finish_bootstrap()
        bootstrap_complete = True

        _async_register_services(hass)
        await async_entry_updated(hass, entry)
    except BaseException:
        await _async_rollback_failed_setup(
            hass, entry, client, coordinator, platforms_started=True
        )
        raise
    return True


async def _async_rollback_failed_setup(
    hass: HomeAssistant,
    entry: ConfigEntry,
    client: AsyncModbusTcpClient,
    coordinator: SaxPowerCoordinator | None,
    *,
    platforms_started: bool,
) -> None:
    """Release every resource acquired by an incomplete setup attempt."""
    try:
        await async_unload_vue_dashboard(hass, entry)
    except BaseException:  # noqa: BLE001
        # Auch ein Fehler der optionalen UI darf das Geräte-Cleanup nicht abbrechen.
        _LOGGER.exception(
            "Vue-Dashboard konnte beim Setup-Rollback nicht entladen werden"
        )
    if platforms_started:
        try:
            await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
        except BaseException:  # noqa: BLE001
            # Cleanup darf den ursprünglichen Setup-Fehler nicht maskieren.
            _LOGGER.exception(
                "Teilweise geladene Plattformen konnten nach einem "
                "fehlgeschlagenen Setup nicht vollständig entladen werden"
            )

    if coordinator is not None:
        try:
            # Ein unvollständiger Bootstrap besitzt keinen sicher bestätigten
            # Gerätesollzustand. Timer, Listener und Store-Writes werden
            # beendet, ohne Register 40051 auf Basis von Defaults zu ändern.
            await coordinator.async_shutdown(reset_device=False)
        except BaseException:  # noqa: BLE001
            # Der Client-Close muss auch nach einem abgebrochenen Cleanup folgen.
            _LOGGER.exception(
                "Coordinator konnte nach einem fehlgeschlagenen Setup nicht "
                "vollständig beendet werden"
            )

    hass.data.get(DOMAIN, {}).pop(entry.entry_id, None)
    try:
        client.close()
    except BaseException:  # noqa: BLE001
        # Den ursprünglichen Setup-Fehler bewahren.
        _LOGGER.exception(
            "Modbus-Client konnte nach einem fehlgeschlagenen Setup nicht "
            "geschlossen werden"
        )


def _control_options(options: Mapping[str, Any]) -> dict[str, Any]:
    """Vergleiche die wirksamen Optionen ohne UI-Flag und ergänzte Formulardefaults."""
    defaults = {
        CONF_BRIDGE_CHARGE_ENABLED: False,
        CONF_BRIDGE_CHARGE_MIN_ENERGY_KWH: DEFAULT_BRIDGE_CHARGE_MIN_ENERGY_KWH,
        CONF_BRIDGE_CHARGE_SOC_BUFFER: DEFAULT_BRIDGE_CHARGE_SOC_BUFFER,
        CONF_PRICE_UNIT: DEFAULT_PRICE_UNIT,
        CONF_PV_FORECAST_FACTOR: DEFAULT_PV_FORECAST_FACTOR,
        CONF_ECONOMICS_TARIFF_TYPE: TariffType.DISABLED.value,
    }
    return {
        key: value
        for key, value in options.items()
        if key not in (CONF_VUE_DASHBOARD_ENABLED, CONF_DASHBOARD_TARIFF_PROFILES)
        and (key not in defaults or value != defaults[key])
    }


async def async_update_options(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Wendet eine Options-Flow-Änderung (Strompreis-/PV-Prognose-Sensor)
    live auf den laufenden Coordinator an, statt den kompletten Config Entry
    neu zu laden (ursprünglich gemeldeter Bug, siehe anforderung.yaml,
    REQ-GRID-SERVING-CHARGE): Ein voller Reload räumt SaxPowerCoordinator
    komplett ab und baut ihn neu auf - SaxPowerCoordinator.async_shutdown
    ruft dabei async_stop_sun_charge auf, das Register 40051 aktiv auf
    SmartMeter-Nullregelung zurücksetzt, selbst wenn netzdienliches Laden
    gerade aktiv den Sollwert bei 0 % hält. Bei echtem PV-Überschuss beginnt
    der Speicher dadurch sofort wieder zu laden, bis die frisch erzeugte
    Coordinator-Instanz die PV_SURPLUS_HYSTERESIS_CYCLES-Bestätigung erneut
    durchlaufen hat - ein für den Anwender sichtbarer, aber unnötiger
    Kurz-Ladevorgang, ausgelöst durch reines Speichern der Options-Flow-Seite
    (z. B. beim Hinzufügen des Strompreis-/PV-Prognose-Sensors), unabhängig
    von den eigentlichen Lade-Automatiken.

    Der Options Flow betrifft Quell-Sensoren und deren Interpretation im
    price_optimizer.SaxPricePlanner sowie die optionale Vue-Oberfläche - nie
    den Modbus-Client, die Slave-IDs oder das Scan-Intervall. Die separate
    Heute-Prognose kann dabei die Freigabe des netzdienlichen Ladens ändern.
    Ein Reload ist für eine reine
    Options-Änderung trotzdem nicht nötig: Die neuen Werte werden direkt in
    den laufenden Coordinator übernommen, der Planner wird erneut aufgesetzt
    und das Ergebnis sofort angewendet -
    SaxPricePlanner.async_setup ist bewusst idempotent (räumt seine alten
    Zustandsbeobachter ab und registriert sie mit den aktuellen Optionen
    neu), ohne Entities oder Modbus-Verbindung neu anzulegen. Ein Tarifwechsel
    übernimmt zugleich die passende Automatik unter dem zentralen Control-Lock
    (REQ-VUE-ELECTRICITY-TARIFF). Für die Tarifkonfiguration der
    Wirtschaftlichkeitsauswertung (REQ-ECONOMICS-TARIFFS) gilt dasselbe:
    SaxTariffProvider.async_setup registriert den Zustandsbeobachter des
    dynamischen Preis-Sensors nach demselben idempotenten Muster neu, sodass
    ein Tarif- oder Sensorwechsel weder einen Listener auf der alten Quelle
    zurücklässt noch einen zweiten auf derselben anlegt."""
    entry_data = hass.data.get(DOMAIN, {}).get(entry.entry_id)
    if entry_data is None:
        return
    coordinator: SaxPowerCoordinator = entry_data[DATA_COORDINATOR]
    if coordinator.options != entry.options:
        if _control_options(coordinator.options) == _control_options(entry.options):
            # REQ-VUE-DASHBOARD: Reine UI-Optionen widerrufen keine Ladefreigabe.
            coordinator.options = dict(entry.options)
        else:
            # REQ-BRIDGE-CHARGE: Ein alter Ladebefehl darf während des
            # Dashboard-Abgleichs keine Freigabe mehr behalten.
            await coordinator.async_apply_tariff_options(dict(entry.options))
    await async_sync_vue_dashboard(hass, entry)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        await async_unload_vue_dashboard(hass, entry)
        entry_data = hass.data[DOMAIN].pop(entry.entry_id)
        coordinator: SaxPowerCoordinator = entry_data[DATA_COORDINATOR]
        await coordinator.async_shutdown()
        coordinator.client.close()
    return unload_ok


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Bereinige auch ältere Hinweise, die HA keinem Config Entry zuordnen kann."""
    await hass.async_add_executor_job(archive_path(hass, entry.entry_id).unlink, True)
    for domain, issue_id in list(ir.async_get(hass).issues):
        if domain == DOMAIN and issue_id.endswith(f"_{entry.entry_id}"):
            async_delete_unlinked_issue(hass, issue_id)


def _entry_id_for_device(hass: HomeAssistant, device_id: str) -> str:
    device_registry = dr.async_get(hass)
    device = device_registry.async_get(device_id)
    if device is None:
        raise HomeAssistantError(f"Unbekanntes Gerät: {device_id}")
    # REQ-MANUAL-GRID-CHARGE: Gespeicherte Automationen können alte Geräte-IDs nutzen.
    devices = device_registry.async_get_devices_for_composite_device_id(device_id) or (
        device,
    )
    for entry_device in devices:
        entry_id = entry_device.config_entry_id
        if entry_id in hass.data.get(DOMAIN, {}):
            return entry_id
    raise HomeAssistantError(
        f"Kein geladener SAX Power Config Entry für Gerät {device_id} gefunden"
    )


def _coordinator_for_device(hass: HomeAssistant, device_id: str) -> SaxPowerCoordinator:
    entry_id = _entry_id_for_device(hass, device_id)
    return hass.data[DOMAIN][entry_id][DATA_COORDINATOR]


async def _async_check_service_permissions(
    hass: HomeAssistant,
    call: ServiceCall,
    required_entities: tuple[tuple[str, str], ...] = (),
) -> None:
    """Prüfe alle betroffenen Entities; ohne Entityfreigabe sind nur Admins erlaubt."""
    if not call.context.user_id:
        return
    user = await hass.auth.async_get_user(call.context.user_id)
    if user is None:
        raise UnknownUser(context=call.context, user_id=call.context.user_id)
    if user.is_active and user.is_admin:
        return
    if user.is_active and required_entities:
        device_id = call.data[ATTR_DEVICE_ID]
        entry_id = _entry_id_for_device(hass, device_id)
        required_ids = {
            (domain, f"{entry_id}_{key}") for domain, key in required_entities
        }
        registry = er.async_get(hass)
        allowed_ids = {
            (entity.domain, entity.unique_id)
            for entity in er.async_entries_for_config_entry(registry, entry_id)
            if entity.platform == DOMAIN
            and entity.device_id == device_id
            and not entity.disabled
            and user.permissions.check_entity(entity.entity_id, POLICY_CONTROL)
        }
        if required_ids <= allowed_ids:
            return
    raise Unauthorized(
        context=call.context,
        user_id=call.context.user_id,
        permission=POLICY_CONTROL,
        perm_category=CAT_ENTITIES,
    )


def _async_register_services(hass: HomeAssistant) -> None:
    if hass.services.has_service(DOMAIN, SERVICE_START_GRID_CHARGE):
        return

    async def _async_start_grid_charge(call: ServiceCall) -> None:
        await _async_check_service_permissions(
            hass, call, (("switch", "storage_switch"),)
        )
        coordinator = _coordinator_for_device(hass, call.data[ATTR_DEVICE_ID])
        await coordinator.async_start_grid_charge(call.data[ATTR_POWER])

    async def _async_stop_grid_charge(call: ServiceCall) -> None:
        await _async_check_service_permissions(
            hass, call, (("switch", "storage_switch"),)
        )
        coordinator = _coordinator_for_device(hass, call.data[ATTR_DEVICE_ID])
        await coordinator.async_stop_grid_charge()

    async def _async_set_timed_charge_window(call: ServiceCall) -> None:
        await _async_check_service_permissions(
            hass,
            call,
            (("time", "timed_charge_start"), ("time", "timed_charge_end")),
        )
        coordinator = _coordinator_for_device(hass, call.data[ATTR_DEVICE_ID])
        await coordinator.async_set_timed_charge_window(
            call.data[ATTR_START], call.data[ATTR_END], defer_device_update=True
        )

    async def _async_set_grid_serving_window(call: ServiceCall) -> None:
        await _async_check_service_permissions(
            hass,
            call,
            (("time", "grid_serving_start"), ("time", "grid_serving_end")),
        )
        coordinator = _coordinator_for_device(hass, call.data[ATTR_DEVICE_ID])
        await coordinator.async_set_grid_serving_window(
            call.data[ATTR_START], call.data[ATTR_END], defer_device_update=True
        )

    async def _async_set_charging_settings(call: ServiceCall) -> None:
        values = {
            key: call.data[key] for key in CHARGING_SETTING_KEYS if key in call.data
        }
        if not values:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="charging_settings_required",
            )
        await _async_check_service_permissions(
            hass, call, tuple(("number", key) for key in values)
        )
        coordinator = _coordinator_for_device(hass, call.data[ATTR_DEVICE_ID])
        await coordinator.async_set_charging_settings(values, defer_device_update=True)

    async def _async_refresh_price_plan(call: ServiceCall) -> None:
        await _async_check_service_permissions(
            hass, call, (("switch", "price_charge_enabled"),)
        )
        coordinator = _coordinator_for_device(hass, call.data[ATTR_DEVICE_ID])
        await coordinator.async_refresh_price_plan()

    async def _async_set_price_charge_enabled(call: ServiceCall) -> None:
        required_entities = (("switch", "price_charge_enabled"),)
        if call.data[ATTR_ENABLED] and call.data[ATTR_FORCE]:
            # REQ-DYNAMIC-PRICE-CHARGE: force kann auch die Netzladung deaktivieren.
            required_entities += (("switch", "timed_charge_enabled"),)
        await _async_check_service_permissions(hass, call, required_entities)
        coordinator = _coordinator_for_device(hass, call.data[ATTR_DEVICE_ID])
        applied = await coordinator.async_set_price_charge_enabled(
            call.data[ATTR_ENABLED],
            force=call.data[ATTR_FORCE],
            defer_device_update=True,
        )
        if not applied:
            raise HomeAssistantError(
                "Preisoptimiertes Laden konnte nicht eingeschaltet werden, weil "
                "die Netzladung (zeitgesteuertes Laden) aktiv ist. Entweder die "
                "Rückfrage unter Einstellungen -> Reparaturen bestätigen oder "
                "den Service mit force: true aufrufen."
            )

    async def _async_restart_economics_accounting(call: ServiceCall) -> None:
        # REQ-ECONOMICS-OBSERVABILITY: Entitykontrolle erlaubt keinen Bilanzverlust.
        await _async_check_service_permissions(hass, call)
        coordinator = _coordinator_for_device(hass, call.data[ATTR_DEVICE_ID])
        await coordinator.async_restart_economics_accounting(
            reason=call.data.get(ATTR_REASON)
        )

    hass.services.async_register(
        DOMAIN,
        SERVICE_START_GRID_CHARGE,
        _async_start_grid_charge,
        schema=SERVICE_GRID_CHARGE_SCHEMA,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_STOP_GRID_CHARGE,
        _async_stop_grid_charge,
        schema=SERVICE_STOP_SCHEMA,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_TIMED_CHARGE_WINDOW,
        _async_set_timed_charge_window,
        schema=SERVICE_SET_WINDOW_SCHEMA,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_GRID_SERVING_WINDOW,
        _async_set_grid_serving_window,
        schema=SERVICE_SET_WINDOW_SCHEMA,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_CHARGING_SETTINGS,
        _async_set_charging_settings,
        schema=SERVICE_SET_CHARGING_SETTINGS_SCHEMA,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_REFRESH_PRICE_PLAN,
        _async_refresh_price_plan,
        schema=SERVICE_STOP_SCHEMA,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_PRICE_CHARGE_ENABLED,
        _async_set_price_charge_enabled,
        schema=SERVICE_SET_PRICE_CHARGE_ENABLED_SCHEMA,
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_RESTART_ECONOMICS_ACCOUNTING,
        _async_restart_economics_accounting,
        schema=SERVICE_RESTART_ECONOMICS_ACCOUNTING_SCHEMA,
    )
