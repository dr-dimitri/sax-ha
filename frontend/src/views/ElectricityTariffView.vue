<script setup lang="ts">
import DashboardIcon from "../components/DashboardIcon.vue";
import EditorActions from "../components/EditorActions.vue";
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  ref,
  useId,
  watch,
} from "vue";
import EntityValue from "../components/EntityValue.vue";
import ChargePlan from "../components/ChargePlan.vue";
import TariffPlan from "../components/TariffPlan.vue";
import TariffPriceChart from "../components/TariffPriceChart.vue";
import SensorPicker from "../components/SensorPicker.vue";
import DynamicChargingSettings from "../components/DynamicChargingSettings.vue";
import TimeOfUseChargingSettings from "../components/TimeOfUseChargingSettings.vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import {
  finiteValue,
  formatSavingsDate,
  formatSavingsNumber,
} from "../savings";
import type {
  DynamicTariffProfile,
  HomeAssistant,
  TariffPriceSeries,
  TariffProfile,
} from "../types";
const props = defineProps<{
  hass?: HomeAssistant;
  chargingOnly?: boolean;
  basePath?: string;
}>();
defineEmits<{ navigate: [event: MouseEvent, target: string] }>();
const tariffPath = computed(
  () => `${props.basePath ?? "/sax-power-vue"}/stromtarif`,
);
const dashboard = inject(SAX_DASHBOARD_KEY);
const german = computed(() => dashboard?.language.value === "de");
const text = computed(() =>
  german.value
    ? {
        active: "Aktiver Tarif",
        tou: "Zeitvariabel",
        dynamic: "Dynamisch",
        unset: "Noch nicht eingerichtet",
        change: "Tarif wechseln",
        apply: "Tarif übernehmen",
        cancel: "Abbrechen",
        save: "Übernehmen",
        done: "Übernehmen",
        edit: "Bearbeiten",
        loading: "Wird geladen …",
        saving: "Wird gespeichert …",
        applying: "Tarif wird übernommen …",
        entityPending: "Änderung wird an Home Assistant gesendet …",
        automatic: "Automatische Netzladung",
        turningOn: "Einschalten wird übernommen …",
        turningOff: "Ausschalten wird übernommen …",
        chooseHint:
          "Nur der gewählte Tarif ist aktiv. Gespeicherte Einstellungen bleiben beim Wechsel erhalten.",
        incomplete:
          "Dieser Tarif ist noch nicht eingerichtet. Nach dem Wechsel bleibt die automatische Netzladung aus. Richte danach „Preise & Zeiten“ ein.",
        touHint: "Feste Preise zu wiederkehrenden Uhrzeiten",
        dynamicHint: "Preise aus einem Strompreis-Sensor",
        price: "Strompreis",
        current: "Aktuell",
        today: "Heute",
        tomorrow: "Morgen",
        prices: "Preise & Zeiten",
        feed: "Einspeisevergütung",
        source: "Strompreis-Sensor (erforderlich)",
        sourceSummary: "Preisquelle",
        attribute: "Preisattribut (optional)",
        unit: "Einheit der Preisquelle",
        pv: "PV-Prognose-Sensor (optional)",
        pvFactor: "Anrechenbarer PV-Anteil (%)",
        advanced: "Weitere Einstellungen",
        sourceSettings: "Preisquelle genauer einstellen",
        attributeHint:
          "Meist werden die Preislisten automatisch erkannt. Trage nur dann ein Attribut ein, wenn deine Preisquelle es erfordert.",
        unitHint:
          "Nur ändern, wenn die Einheit des Sensors fehlt oder nicht korrekt erkannt wird. Eine falsche Einheit verändert alle angezeigten und für die Ladung verwendeten Preise.",
        pvHint:
          "Wähle den erwarteten PV-Gesamtertrag für morgen als Energie in kWh oder Wh, keine aktuelle Leistung und keinen heutigen Restertrag. Bedarfsgerechtes Laden kann diese Energie berücksichtigen und dadurch weniger Netzstrom einkaufen. Ohne Quelle wird kein PV-Ertrag abgezogen.",
        pvFactorHint:
          "100 % rechnet die gesamte Prognose an. Ein kleinerer Anteil plant vorsichtiger mit PV und kann mehr Netzladung erlauben. 0 % berücksichtigt keinen PV-Ertrag.",
        customSettings: "Gespeicherte Zusatzwerte",
        feedHint:
          "Vergütung für eingespeisten Strom laut deinem Vertrag. Wenn du keine Vergütung erhältst, trage 0 ein. Sie wird für die Ersparnisberechnung verwendet, nicht als Ladepreisgrenze.",
        missingPriceSensor: "Bitte einen Strompreis-Sensor auswählen.",
        missingFeed:
          "Bitte die Einspeisevergütung in ct/kWh eintragen. Wenn du keine Vergütung erhältst, trage 0 ein.",
        invalidFeed:
          "Bitte die Einspeisevergütung als Zahl von 0 bis 200 ct/kWh mit höchstens zwei Nachkommastellen eingeben.",
        priceSensorMissing:
          "Der gewählte Strompreis-Sensor wurde nicht gefunden. Bitte einen vorhandenen Sensor auswählen.",
        unsupportedPriceUnit:
          "Die Einheit der Preisquelle wird nicht unterstützt. Prüfe die Einheit am Sensor und wähle hier nur die dazu passende Einheit. Preise in anderen Währungen müssen zuerst in Euro umgerechnet werden.",
        pvSensorMissing:
          "Der gewählte PV-Prognose-Sensor wurde nicht gefunden. Bitte einen vorhandenen Sensor auswählen oder die optionale Auswahl löschen.",
        invalidAttribute:
          "Bitte einen Attributnamen mit höchstens 128 Zeichen eingeben oder das Feld für die automatische Erkennung leer lassen.",
        invalidPvFactor:
          "Bitte einen ganzen PV-Anteil von 0 bis 100 % eingeben.",
        charging: "Netzladung",
        allLowTariffs: "In allen Niedrigtarifen",
        timeOfUseRequired:
          "Diese Ladeweise ist bei einem zeitvariablen Tarif verfügbar.",
        pvSummary: "PV-Ertragsprognose",
        pvWaiting: "Warte auf Ertragswert …",
        pvReadError: "Ertragswert derzeit nicht abrufbar",
        noPv: "Nicht eingerichtet",
        gross: "Alle Preise brutto in ct/kWh.",
        activationOff: "Keine automatische Ladung aus dem Netz.",
        activationOn: "Lädt, sobald die Ladebedingungen erfüllt sind.",
        editFirst: "Beende die Bearbeitung, um die Automatik zu schalten.",
        chart: "Preisverlauf",
        plannedPv: "Im Ladeplan angerechnete PV-Energie",
        details: "Ladeplan & Prognose",
        priceHint:
          "Alle Preise brutto in ct/kWh. Die Quelleneinheit wird nur zur Umrechnung verwendet.",
        readonly: "Keine Berechtigung zum Ändern des Tarifs.",
        disconnected:
          "Keine Verbindung zu Home Assistant. Dein Entwurf bleibt erhalten.",
        bridgePvRequired:
          "Die PV-Start-Quelle wird für die aktive verbrauchsbasierte Ladung benötigt. Wähle eine Quelle oder schalte diese Ladeplanung zuerst aus.",
        failed: "Die Änderung ist fehlgeschlagen. Bitte erneut versuchen.",
        conflict:
          "Der Tarif wurde inzwischen geändert. Dein Entwurf bleibt erhalten. Lade die gespeicherten Einstellungen erneut.",
        reload: "Gespeicherte Einstellungen laden (Entwurf verwerfen)",
        invalid:
          "Die Tarifeinstellungen sind ungültig. Bitte die Angaben im geöffneten Formular prüfen.",
        saved: "Einstellungen gespeichert.",
        tariffChanged:
          "Der aktive Tarif wurde an anderer Stelle gewechselt. Der bisherige Preisentwurf wurde geschlossen.",
        unavailable: "Nicht verfügbar",
        sourceHint:
          "Die Preisquelle muss die Preise inklusive der gewünschten Steuern und Zuschläge liefern.",
        units: {
          auto: "Automatisch erkennen",
          eur_kwh: "EUR/kWh",
          ct_kwh: "ct/kWh",
          eur_mwh: "EUR/MWh",
          ct_mwh: "ct/MWh",
        },
      }
    : {
        active: "Active tariff",
        tou: "Time of use",
        dynamic: "Dynamic",
        unset: "Not configured",
        change: "Change tariff",
        apply: "Apply tariff",
        cancel: "Cancel",
        save: "Apply",
        done: "Apply",
        edit: "Edit",
        loading: "Loading …",
        saving: "Saving …",
        applying: "Applying tariff …",
        entityPending: "Sending change to Home Assistant …",
        automatic: "Automatic grid charging",
        turningOn: "Turning on …",
        turningOff: "Turning off …",
        chooseHint:
          "Only the selected tariff is active. Saved settings are preserved when switching.",
        incomplete:
          "This tariff is not configured yet. Automatic grid charging will be off after switching. Then set up “Prices & times”.",
        touHint: "Fixed prices at recurring times",
        dynamicHint: "Prices from an electricity price sensor",
        price: "Electricity price",
        current: "Current",
        today: "Today",
        tomorrow: "Tomorrow",
        prices: "Prices & times",
        feed: "Feed-in remuneration",
        source: "Electricity price sensor (required)",
        sourceSummary: "Price source",
        attribute: "Price attribute (optional)",
        unit: "Price source unit",
        pv: "PV forecast sensor (optional)",
        pvFactor: "PV share to account for (%)",
        advanced: "More settings",
        sourceSettings: "Adjust price source details",
        attributeHint:
          "Price lists are usually detected automatically. Only enter an attribute if your price source requires it.",
        unitHint:
          "Only change this if the sensor unit is missing or detected incorrectly. A wrong unit changes every price displayed and used for charging.",
        pvHint:
          "Choose the total solar energy forecast for tomorrow in kWh or Wh, not current power or today's remaining production. Charging what is needed can account for this energy and buy less grid energy. Without a source, no solar production is deducted.",
        pvFactorHint:
          "100% accounts for the entire forecast. A smaller share plans more cautiously for solar production and may allow more grid charging. 0% ignores solar production.",
        customSettings: "Saved additional values",
        feedHint:
          "The remuneration for exported electricity in your contract. Enter 0 if you receive no remuneration. It is used to calculate savings, not as a charging price cap.",
        missingPriceSensor: "Please select an electricity price sensor.",
        missingFeed:
          "Please enter the feed-in remuneration in ct/kWh. Enter 0 if you receive no remuneration.",
        invalidFeed:
          "Enter a feed-in remuneration from 0 to 200 ct/kWh with at most two decimal places.",
        priceSensorMissing:
          "The selected electricity price sensor was not found. Please select an existing sensor.",
        unsupportedPriceUnit:
          "The price source unit is not supported. Check the sensor unit and select only the matching unit here. Prices in other currencies must be converted to euros first.",
        pvSensorMissing:
          "The selected PV forecast sensor was not found. Select an existing sensor or clear this optional selection.",
        invalidAttribute:
          "Enter an attribute name with at most 128 characters or leave the field blank for automatic detection.",
        invalidPvFactor: "Enter a whole PV percentage from 0 to 100%.",
        charging: "Grid charging",
        allLowTariffs: "In all low-tariff windows",
        timeOfUseRequired:
          "This charging method is available with a time-of-use tariff.",
        pvSummary: "Solar yield forecast",
        pvWaiting: "Waiting for yield data …",
        pvReadError: "Yield data currently unavailable",
        noPv: "Not configured",
        gross: "All prices include tax and use ct/kWh.",
        activationOff: "No automatic charging from the grid.",
        activationOn: "Charges when the configured conditions are met.",
        editFirst: "Finish editing before switching automatic charging.",
        chart: "Price chart",
        plannedPv: "Solar energy accounted for in the charging plan",
        details: "Charging plan & forecast",
        priceHint:
          "All prices include tax and use ct/kWh. The source unit is used for conversion only.",
        readonly: "You do not have permission to change the tariff.",
        disconnected:
          "Disconnected from Home Assistant. Your draft is preserved.",
        bridgePvRequired:
          "The active consumption-based charging plan requires a PV start source. Choose a source or turn off this charging plan first.",
        failed: "The change failed. Please try again.",
        conflict:
          "The tariff has changed elsewhere. Your draft is preserved. Reload the saved settings.",
        reload: "Load saved settings (discard draft)",
        invalid:
          "The tariff settings are invalid. Please check the values in the open form.",
        saved: "Settings saved.",
        tariffChanged:
          "The active tariff was changed elsewhere. The previous price draft was closed.",
        unavailable: "Unavailable",
        sourceHint:
          "The price source must include the taxes and fees you want to account for.",
        units: {
          auto: "Detect automatically",
          eur_kwh: "EUR/kWh",
          ct_kwh: "ct/kWh",
          eur_mwh: "EUR/MWh",
          ct_mwh: "ct/MWh",
        },
      },
);
const lastProfile = ref<TariffProfile | null>(null);
watch(
  () => dashboard?.tariff.value,
  (value) => {
    if (value) lastProfile.value = value;
  },
  { immediate: true },
);
const profile = computed(() => dashboard?.tariff.value ?? lastProfile.value);
const active = computed(() => profile.value?.tariff_type);
const fixedTimeEnabled = computed(
  () => profile.value?.fixed_time_charging?.enabled === true,
);
const allLowTariffsEnabled = computed(
  () =>
    active.value === "time_of_use" &&
    profile.value?.all_low_tariffs_enabled === true,
);
const known = computed(
  () => active.value === "time_of_use" || active.value === "dynamic",
);
const connected = computed(
  () => dashboard?.connected.value === true && dashboard.ready.value,
);
const canConfigure = computed(
  () => profile.value?.can_configure === true && connected.value,
);
const pauseRows = computed(() =>
  (
    [
      ["sensor", "grid_serving_pause_status"],
      ["time", "grid_serving_start"],
      ["time", "grid_serving_end"],
      ["sensor", "grid_serving_forecast"],
      ["number", "grid_serving_forecast_threshold"],
    ] as const
  ).filter(([domain, key]) => dashboard?.entity(domain, key)),
);
const activeName = computed(() =>
  active.value === "dynamic"
    ? text.value.dynamic
    : active.value === "time_of_use"
      ? text.value.tou
      : text.value.unset,
);
const masterEntity = computed(() =>
  dashboard?.entity(
    "switch",
    active.value === "dynamic"
      ? "price_charge_enabled"
      : "timed_charge_enabled",
  ),
);
const automatic = computed(() => {
  if (!connected.value || !dashboard?.tariff.value) return null;
  const confirmed = dashboard.tariff.value.automation_enabled;
  if (confirmed !== undefined) return confirmed;
  const state =
    masterEntity.value?.available && masterEntity.value.state?.state;
  return state === "on" ? true : state === "off" ? false : null;
});
const series = ref<TariffPriceSeries | null>(null);
const seriesLoading = ref(false);
const day = ref<"today" | "tomorrow">("today");
const error = ref<string | null>(null);
const errorOwner = ref<"activation" | null>(null);
type PriceErrorField =
  | "price_sensor"
  | "feed"
  | "pv_sensor"
  | "price_attribute"
  | "price_unit"
  | "pv_factor";
const priceErrorField = ref<PriceErrorField | null>(null);
const priceErrorId = useId();
const conflict = ref(false);
const pending = ref(false);
const togglePending = ref<boolean | null>(null);
const pendingOperation = ref<"loading" | "saving" | "applying" | null>(null);
const changed = ref(false);
const externalTariffChange = ref(false);
const changing = ref(false);
const selected = ref<"time_of_use" | "dynamic">("time_of_use");
const selectionRevision = ref("");
const priceEditing = ref(false);
const touEditing = ref(false);
const chargingOpen = ref(false);
const draft = ref<DynamicTariffProfile>({
  feed_in_price_ct_kwh: null,
  price_sensor: null,
  price_attribute: null,
  price_unit: "auto",
  pv_sensor: null,
  pv_factor: 100,
});
const feed = ref("");
const pvFactor = ref<string | number>("");
const editRevision = ref("");
const pricesEditor = ref<HTMLElement>();
const priceButton = ref<HTMLButtonElement>();
const chargingButton = ref<HTMLButtonElement>();
const chargingSettings = ref<{
  submit(): Promise<boolean>;
  reset(): boolean;
  pending: boolean;
}>();
const chargingSaving = ref(false);
let disposed = false;
let seriesRequest = 0;
let seriesExpiresAt = 0;
onBeforeUnmount(() => {
  disposed = true;
  seriesRequest++;
  window.clearInterval(refreshTimer);
});
const editorOpen = computed(
  () => priceEditing.value || touEditing.value || chargingOpen.value,
);
// REQ-VUE-ELECTRICITY-TARIFF: Keep an open tariff draft accessible across both entries.
const showPrices = computed(
  () =>
    !props.chargingOnly ||
    priceEditing.value ||
    touEditing.value ||
    changing.value,
);
const currentPrice = computed(() =>
  formatSavingsNumber(
    connected.value ? series.value?.current_price_ct_kwh : null,
    props.hass,
    2,
  ),
);
const date = computed(() =>
  series.value
    ? formatSavingsDate(`${series.value.date}T12:00:00Z`, props.hass, {
        dateStyle: "medium",
        timeZone: "UTC",
      })
    : null,
);
const sourceState = computed(() => {
  const sensor =
    active.value === "dynamic"
      ? profile.value?.profiles?.dynamic.price_sensor
      : dashboard?.entity("sensor", "economics_current_import_price")?.metadata
          .entity_id;
  return sensor ? props.hass?.states[sensor] : undefined;
});
const priceStatusEntity = computed(() =>
  dashboard?.entity("sensor", "price_charge_status_text"),
);
const priceStatus = computed(() =>
  priceStatusEntity.value?.available
    ? priceStatusEntity.value.state?.state
    : null,
);
const priceStrategy = computed(() => {
  const entity = dashboard?.entity("select", "price_charge_strategy");
  return entity?.available ? entity.state?.state : null;
});
const dynamicStatusText = computed(() => {
  const de = german.value;
  if (priceStrategy.value === "off")
    return de
      ? "Als Ladeweise ist „Keine automatische Ladung“ ausgewählt."
      : "The charging method is set to “No automatic charging”.";
  switch (priceStatus.value) {
    case "Aus":
    case "Ladeplanung wird aktualisiert":
      if (
        priceStatus.value === "Aus" &&
        !["smart", "relative", "absolute"].includes(priceStrategy.value ?? "")
      )
        return null;
      return de
        ? "Warte auf den aktuellen Ladeplan."
        : "Waiting for the current charging plan.";
    case "Keine Preisdaten":
      return de
        ? "Für die Ladeplanung fehlen Strompreise."
        : "The charging plan needs electricity prices.";
    case "Akkustand nicht verfügbar":
      return de
        ? "Der aktuelle Akkustand fehlt. Die Netzladung wartet auf einen neuen Messwert."
        : "The current battery level is unavailable. Grid charging is waiting for a new reading.";
    case "Ladung vom Speicher nicht bestätigt":
      return de
        ? "Der Speicher hat den Ladeauftrag noch nicht bestätigt."
        : "The battery has yet to confirm the charging command.";
    case "Steuerbefehl vom Speicher nicht bestätigt":
      return de
        ? "Der Speicher hat den letzten Steuerbefehl noch nicht bestätigt."
        : "The battery has yet to confirm the last control command.";
    case "Warten auf Preisabfall":
      return de
        ? "Die Automatik wartet auf ein günstiges Ladefenster."
        : "Waiting for a low-price charging period.";
    case "Lade aus Netz": {
      const active = dashboard?.entity("sensor", "price_charge_active_text");
      if (active?.available && active.state?.state === "Aktiv")
        return de
          ? "Der Speicher hat die Netzladung im aktuellen Preisfenster bestätigt."
          : "The battery has confirmed grid charging for the current price period.";
      return de
        ? "Der Ladeplan sieht für das aktuelle Preisfenster eine Netzladung vor."
        : "The plan schedules grid charging for the current price period.";
    }
    case "PV-Prognose deckt Bedarf":
      return de
        ? "Der erwartete Solarertrag deckt den Ladebedarf."
        : "The solar forecast covers the expected charging need.";
    case "Pausiert (PV-Überschuss)":
      return de
        ? "Die Netzladung pausiert, weil überschüssiger Solarstrom verfügbar ist."
        : "Grid charging is paused while surplus solar power is available.";
    case "Pausiert (Max. SOC)":
      return de
        ? "Die Netzladung pausiert an der eingestellten Ladegrenze."
        : "Grid charging is paused at the configured battery charge limit.";
    case "Pausiert (Netzladung aktiv)":
      return de
        ? "Ein anderer Netzladeauftrag hat Vorrang."
        : "Another grid charging command takes priority.";
    case "Pausiert (Netzdienliches Laden aktiv)":
      return de
        ? "Das Zeitfenster für netzdienliches Laden hat Vorrang."
        : "The grid-serving charging window takes priority.";
    case "Pausiert (Preisband)":
      return de
        ? "Bei diesem Strompreis pausiert die Automatik das Laden und Entladen."
        : "At this electricity price, the controller pauses both charging and discharging.";
    default:
      return null;
  }
});
const showPricePlanDetails = computed(
  () =>
    dynamicStatusText.value !== null &&
    priceStrategy.value !== "off" &&
    priceStatus.value !== "Aus" &&
    priceStatus.value !== "Ladeplanung wird aktualisiert",
);
const plannedPv = computed(() => {
  const entity = priceStatusEntity.value;
  const attributes = entity?.state?.attributes;
  const source = profile.value?.profiles?.dynamic.pv_sensor;
  if (
    !entity?.available ||
    !source ||
    attributes?.pv_prognose_sensor !== source
  )
    return null;
  const value = finiteValue(attributes.pv_prognose_kwh);
  return value !== null && value >= 0
    ? formatSavingsNumber(value, props.hass, 1)
    : null;
});
const months = Array.from(
  { length: 12 },
  (_, index) => `timed_charge_month_${index + 1}`,
);
const chargingFeedback = computed(() => {
  const bridgeSelected =
    !fixedTimeEnabled.value &&
    !allLowTariffsEnabled.value &&
    dashboard?.entity("switch", "bridge_charge_enabled")?.state?.state === "on";
  const fields: (readonly ["number" | "switch", string])[] =
    active.value === "dynamic"
      ? [
          ["number", "max_soc"],
          ["number", "price_charge_max_price"],
          ["number", "price_charge_hours"],
          ["number", "price_charge_neutral_price"],
        ]
      : [
          ["number", "max_soc"],
          ["number", "timed_charge_max_soc"],
          ["number", "timed_charge_min_soc"],
          ...(bridgeSelected
            ? [
                ["number", "bridge_charge_min_energy_kwh"] as const,
                ["number", "bridge_charge_soc_buffer"] as const,
              ]
            : []),
          ["switch", "bridge_charge_enabled"],
          ...months.map((key): ["switch", string] => ["switch", key]),
        ];
  return fields
    .map(([domain, key]) => dashboard?.entity(domain, key))
    .filter((entity) => entity && (entity.pending || entity.error));
});
const additionalSettings = computed(() => {
  const settings = profile.value?.profiles?.dynamic;
  if (!settings) return "";
  return [
    settings.price_attribute
      ? `${text.value.attribute}: ${settings.price_attribute}`
      : "",
    settings.price_unit !== "auto"
      ? `${text.value.unit}: ${text.value.units[settings.price_unit]}`
      : "",
    settings.pv_factor !== 100
      ? `${text.value.pvFactor}: ${settings.pv_factor}`
      : "",
  ]
    .filter(Boolean)
    .join(" · ");
});
const dynamicSource = computed(() => {
  const source = profile.value?.profiles?.dynamic.price_sensor;
  return source
    ? (props.hass?.states[source]?.attributes.friendly_name ?? source)
    : text.value.unset;
});
const dynamicFeed = computed(() =>
  formatSavingsNumber(
    profile.value?.profiles?.dynamic.feed_in_price_ct_kwh,
    props.hass,
    2,
  ),
);
const pvForecast = computed(() => {
  const source =
    active.value === "dynamic"
      ? profile.value?.profiles?.dynamic.pv_sensor
      : profile.value?.profiles?.time_of_use.pv_sensor;
  if (!source) return text.value.noPv;
  if (!dashboard?.connected.value) return text.value.pvReadError;
  const entity = dashboard?.entity("sensor", "charging_pv_forecast");
  if (entity?.state?.attributes.source_entity_id !== source)
    return text.value.pvWaiting;
  if (entity.available) return entity.displayValue;
  return entity.state?.attributes.reading_status === "error"
    ? text.value.pvReadError
    : text.value.pvWaiting;
});
function showPriceError(field: PriceErrorField, message: string) {
  error.value = message;
  if (!priceEditing.value) return;
  priceErrorField.value = field;
  void nextTick(() => {
    if (disposed) return;
    const input = pricesEditor.value?.querySelector<HTMLElement>(
      `[name="dynamic_${field}"]`,
    );
    const details = input?.closest("details");
    if (details) details.open = true;
    input?.focus();
  });
}
function showError(cause: unknown, owner: "activation" | null = null) {
  if (disposed) return;
  errorOwner.value = owner;
  const code =
    cause && typeof cause === "object" && "code" in cause
      ? String(cause.code)
      : "failed";
  conflict.value = code === "conflict";
  priceErrorField.value = null;
  const fieldErrors: Record<string, [PriceErrorField, string]> = {
    price_sensor_not_configured: [
      "price_sensor",
      text.value.missingPriceSensor,
    ],
    price_sensor_missing: ["price_sensor", text.value.priceSensorMissing],
    price_unit_unsupported: ["price_unit", text.value.unsupportedPriceUnit],
    pv_sensor_missing: ["pv_sensor", text.value.pvSensorMissing],
    invalid_price_attribute: ["price_attribute", text.value.invalidAttribute],
    invalid_feed_in_price: [
      "feed",
      feed.value.trim() ? text.value.invalidFeed : text.value.missingFeed,
    ],
    invalid_pv_factor: ["pv_factor", text.value.invalidPvFactor],
  };
  const fieldError = fieldErrors[code];
  if (fieldError) {
    showPriceError(...fieldError);
    return;
  }
  error.value =
    code === "bridge_pv_start_required"
      ? text.value.bridgePvRequired
      : code === "conflict"
        ? text.value.conflict
        : code === "forbidden"
          ? text.value.readonly
          : code === "disconnected"
            ? text.value.disconnected
            : code === "invalid_tariff" || code === "invalid_format"
              ? text.value.invalid
              : text.value.failed;
}
async function loadSeries() {
  const request = ++seriesRequest;
  if (!dashboard || !connected.value || !known.value || !showPrices.value) {
    series.value = null;
    seriesLoading.value = false;
    return;
  }
  const requestedTariff = active.value;
  const requestedRevision = profile.value?.revision;
  const requestedDay = day.value;
  const requestedAt = Date.now();
  const matchesRequest = (value: TariffPriceSeries) =>
    value.tariff_type === requestedTariff &&
    value.revision === requestedRevision &&
    value.day === requestedDay;
  if (
    series.value &&
    (!matchesRequest(series.value) || requestedAt >= seriesExpiresAt)
  )
    series.value = null;
  seriesLoading.value = true;
  try {
    const result = await dashboard.loadTariffSeries(requestedDay);
    if (
      !disposed &&
      request === seriesRequest &&
      active.value === requestedTariff &&
      profile.value?.revision === requestedRevision &&
      day.value === requestedDay
    ) {
      // Both relative days advance at HA midnight, even on DST transitions.
      const midnight = requestedDay === "today" ? result.end : result.start;
      seriesExpiresAt =
        requestedAt + (Date.parse(midnight) - Date.parse(result.now));
      series.value =
        matchesRequest(result) && Date.now() < seriesExpiresAt ? result : null;
    }
  } catch {
    if (!disposed && request === seriesRequest) series.value = null;
  } finally {
    if (!disposed && request === seriesRequest) seriesLoading.value = false;
  }
}
watch(
  [
    () => props.hass?.connection,
    sourceState,
    connected,
    active,
    () => profile.value?.revision,
    day,
    showPrices,
  ],
  ([connection, source], [previousConnection, previousSource]) => {
    const dynamicSourceUnavailable =
      active.value === "dynamic" &&
      (!source?.state ||
        source.state === "unknown" ||
        source.state === "unavailable");
    if (
      connection !== previousConnection ||
      (!source && previousSource) ||
      dynamicSourceUnavailable
    )
      series.value = null;
    void loadSeries();
  },
  { immediate: true },
);
watch(active, (value, previous) => {
  if (previous && value !== previous && editorOpen.value) {
    priceEditing.value = false;
    touEditing.value = false;
    chargingOpen.value = false;
    error.value = null;
    priceErrorField.value = null;
    conflict.value = false;
    externalTariffChange.value = true;
  }
  day.value = "today";
  series.value = null;
});
watch(
  connected,
  (value) => {
    if (value) void dashboard?.loadTariff().catch(showError);
  },
  { immediate: true },
);
// REQ-VUE-ELECTRICITY-TARIFF: constant sources still cross tariff and day boundaries.
const refreshTimer = window.setInterval(() => {
  if (!connected.value) return;
  void loadSeries();
  if (!pending.value) void dashboard?.loadTariff().catch(() => {});
}, 60_000);
const incompleteSelection = computed(() => {
  const candidate = profile.value?.profiles?.[selected.value];
  if (!candidate || candidate.feed_in_price_ct_kwh === null) return true;
  return "price_sensor" in candidate
    ? !candidate.price_sensor
    : candidate.base_price_ct_kwh === null;
});
function beginChoice() {
  externalTariffChange.value = false;
  selected.value = active.value === "dynamic" ? "dynamic" : "time_of_use";
  selectionRevision.value = profile.value?.revision ?? "";
  changing.value = true;
  error.value = null;
  changed.value = false;
}
async function applyChoice() {
  if (!dashboard || !canConfigure.value || pending.value) return;
  pending.value = true;
  pendingOperation.value = "applying";
  error.value = null;
  try {
    await dashboard.configureTariff({
      revision: selectionRevision.value,
      tariff_type: selected.value,
      ...(incompleteSelection.value ? { automation_enabled: false } : {}),
    });
    if (!disposed) {
      changing.value = false;
      changed.value = true;
    }
  } catch (cause) {
    showError(cause);
  } finally {
    pendingOperation.value = null;
    pending.value = false;
  }
}
async function toggle(event: Event) {
  const input = event.target as HTMLInputElement;
  const enabled = input.checked;
  input.checked = automatic.value === true;
  if (!dashboard || !canConfigure.value || !known.value || pending.value)
    return;
  pending.value = true;
  togglePending.value = enabled;
  error.value = null;
  changed.value = false;
  try {
    await dashboard.configureTariff({
      revision: profile.value!.revision,
      tariff_type: active.value as "time_of_use" | "dynamic",
      automation_enabled: enabled,
    });
  } catch (cause) {
    showError(cause, "activation");
  } finally {
    togglePending.value = null;
    pending.value = false;
  }
}
async function openPrices() {
  externalTariffChange.value = false;
  if (!dashboard || pending.value) return;
  pending.value = true;
  pendingOperation.value = "loading";
  error.value = null;
  priceErrorField.value = null;
  changed.value = false;
  try {
    const latest = await dashboard.loadTariff();
    if (disposed) return;
    if (
      !latest.can_configure ||
      latest.tariff_type !== "dynamic" ||
      !latest.profiles
    )
      throw { code: "forbidden" };
    draft.value = { ...latest.profiles.dynamic };
    feed.value =
      draft.value.feed_in_price_ct_kwh === null
        ? ""
        : String(draft.value.feed_in_price_ct_kwh).replace(
            ".",
            german.value ? "," : ".",
          );
    pvFactor.value = String(draft.value.pv_factor);
    editRevision.value = latest.revision;
    priceEditing.value = true;
    conflict.value = false;
  } catch (cause) {
    showError(cause);
  } finally {
    pendingOperation.value = null;
    pending.value = false;
    await nextTick();
    pricesEditor.value?.querySelector<HTMLElement>("select,input")?.focus();
  }
}
function closePrices() {
  priceEditing.value = false;
  error.value = null;
  priceErrorField.value = null;
  conflict.value = false;
  void nextTick(() => priceButton.value?.focus());
}
async function savePrices() {
  if (!dashboard || pending.value || conflict.value) return;
  priceErrorField.value = null;
  if (!draft.value.price_sensor) {
    showPriceError("price_sensor", text.value.missingPriceSensor);
    return;
  }
  if (!feed.value.trim()) {
    showPriceError("feed", text.value.missingFeed);
    return;
  }
  const price = /^\d+(?:[.,]\d{1,2})?$/.test(feed.value.trim())
    ? Number(feed.value.trim().replace(",", "."))
    : NaN;
  if (!Number.isFinite(price) || price < 0 || price > 200) {
    showPriceError("feed", text.value.invalidFeed);
    return;
  }
  const factor = Number(pvFactor.value);
  if (
    String(pvFactor.value).trim() === "" ||
    !Number.isInteger(factor) ||
    factor < 0 ||
    factor > 100
  ) {
    showPriceError("pv_factor", text.value.invalidPvFactor);
    return;
  }
  pending.value = true;
  pendingOperation.value = "saving";
  error.value = null;
  try {
    await dashboard.configureTariff({
      revision: editRevision.value,
      tariff_type: "dynamic",
      profile: {
        ...draft.value,
        price_attribute: draft.value.price_attribute?.trim() || null,
        feed_in_price_ct_kwh: price,
        pv_factor: factor,
      },
    });
    if (!disposed) {
      closePrices();
      changed.value = true;
    }
  } catch (cause) {
    showError(cause);
  } finally {
    pendingOperation.value = null;
    pending.value = false;
  }
}
async function reload() {
  if (!dashboard || pending.value) return;
  pending.value = true;
  pendingOperation.value = "loading";
  try {
    await dashboard.loadTariff();
    if (!disposed) {
      priceEditing.value = false;
      changing.value = false;
      error.value = null;
      priceErrorField.value = null;
      conflict.value = false;
    }
  } catch (cause) {
    showError(cause);
  } finally {
    pendingOperation.value = null;
    pending.value = false;
  }
}
function closeCharging() {
  chargingOpen.value = false;
  void nextTick(() => chargingButton.value?.focus());
}
function cancelCharging(): void {
  if (chargingSaving.value || chargingSettings.value?.pending) return;
  if (chargingSettings.value?.reset() !== false) closeCharging();
}
async function applyCharging(): Promise<void> {
  if (chargingSaving.value || chargingSettings.value?.pending) return;
  const editor = chargingSettings.value;
  if (!editor) return;
  chargingSaving.value = true;
  try {
    if (await editor.submit()) closeCharging();
  } finally {
    chargingSaving.value = false;
  }
}
</script>
<template>
  <div class="electricity-tariff-view">
    <section class="sax-card electricity-card electricity-tariff-bar">
      <div class="electricity-tariff-bar__row">
        <div class="electricity-active">
          <DashboardIcon name="tariff" class="active-tariff-icon" /><span>{{
            text.active
          }}</span
          ><strong>{{ activeName }}</strong>
          <a
            v-if="!showPrices"
            class="section-link"
            :href="tariffPath"
            @click="$emit('navigate', $event, tariffPath)"
            >{{ german ? "Zum Stromtarif" : "View tariff"
            }}<DashboardIcon name="next"
          /></a>
          <button
            v-else
            type="button"
            :disabled="!canConfigure || pending || editorOpen"
            :aria-expanded="changing"
            @click="beginChoice"
          >
            {{ text.change }}
          </button>
        </div>
      </div>
      <form
        v-if="changing"
        class="electricity-choice"
        :aria-busy="pendingOperation === 'applying'"
        @submit.prevent="applyChoice"
      >
        <fieldset :disabled="pending || !connected">
          <legend class="electricity-sr-only">{{ text.active }}</legend>
          <label v-for="type in ['time_of_use', 'dynamic'] as const" :key="type"
            ><input
              v-model="selected"
              type="radio"
              name="electricity-tariff"
              :value="type"
            /><span
              ><strong>{{
                type === "time_of_use" ? text.tou : text.dynamic
              }}</strong
              ><small>{{
                type === "time_of_use" ? text.touHint : text.dynamicHint
              }}</small></span
            ></label
          >
        </fieldset>
        <p>{{ text.chooseHint }}</p>
        <p v-if="incompleteSelection" role="status">{{ text.incomplete }}</p>
        <EditorActions class="electricity-actions">
          <button type="submit" :disabled="pending || !connected || conflict">
            {{
              pendingOperation === "applying" ? text.applying : text.apply
            }}</button
          ><button
            type="button"
            :disabled="pending"
            @click="
              changing = false;
              error = null;
            "
          >
            {{ text.cancel }}
          </button>
        </EditorActions>
      </form>
      <p
        v-if="pendingOperation"
        class="electricity-operation-status"
        role="status"
        aria-live="polite"
      >
        {{ text[pendingOperation] }}
      </p>
      <p
        v-if="error && !priceErrorField && errorOwner !== 'activation'"
        role="alert"
        class="electricity-error"
      >
        {{ error }}
      </p>
      <button
        v-if="conflict && errorOwner !== 'activation'"
        type="button"
        :disabled="pending || !connected"
        @click="reload"
      >
        {{ text.reload }}
      </button>
      <p v-if="changed" role="status">{{ text.saved }}</p>
      <p v-if="externalTariffChange" role="status">{{ text.tariffChanged }}</p>
      <p v-if="!profile && !error" role="status">{{ text.loading }}</p>
    </section>
    <div v-if="known || (!showPrices && profile)" class="electricity-columns">
      <section
        v-if="showPrices"
        class="sax-card electricity-card electricity-price-card"
        :aria-label="text.prices"
      >
        <TariffPlan
          v-if="active === 'time_of_use'"
          :hass="hass"
          compact
          @editing="touEditing = $event"
          @saved="loadSeries"
        >
          <template #current-price
            ><div class="electricity-current">
              <span class="electricity-muted"
                >{{ text.price }} · {{ text.current }}</span
              >
              <p class="electricity-current-price">
                {{ currentPrice ?? text.unavailable
                }}<span v-if="currentPrice !== null"> ct/kWh</span>
              </p>
            </div></template
          >
        </TariffPlan>
        <section
          v-else-if="active === 'dynamic'"
          class="electricity-card electricity-prices"
          :aria-busy="
            pendingOperation === 'loading' || pendingOperation === 'saving'
          "
        >
          <header>
            <div>
              <h2 class="card-heading">
                <DashboardIcon name="tariff" badge />{{ text.prices }}
              </h2>
            </div>
            <EditorActions>
              <button
                ref="priceButton"
                type="button"
                :disabled="
                  pending ||
                  !canConfigure ||
                  changing ||
                  (priceEditing && (!connected || conflict))
                "
                :aria-expanded="priceEditing"
                @click="priceEditing ? savePrices() : openPrices()"
              >
                {{
                  pendingOperation === "loading"
                    ? text.loading
                    : pendingOperation === "saving"
                      ? text.saving
                      : priceEditing
                        ? text.save
                        : text.edit
                }}
              </button>
              <button
                v-if="priceEditing"
                type="button"
                :disabled="pending"
                @click="closePrices"
              >
                {{ text.cancel }}
              </button>
            </EditorActions>
          </header>
          <div class="electricity-current">
            <span class="electricity-muted"
              >{{ text.price }} · {{ text.current }}</span
            >
            <p class="electricity-current-price">
              {{ currentPrice ?? text.unavailable
              }}<span v-if="currentPrice !== null"> ct/kWh</span>
            </p>
          </div>
          <dl class="electricity-price-summary electricity-summary-rows">
            <div>
              <dt>{{ text.sourceSummary }}</dt>
              <dd>{{ dynamicSource }}</dd>
            </div>
            <div>
              <dt>{{ text.feed }}</dt>
              <dd>
                {{ dynamicFeed ?? text.unavailable
                }}<template v-if="dynamicFeed !== null"> ct/kWh</template>
              </dd>
            </div>
          </dl>
          <form
            v-if="priceEditing"
            ref="pricesEditor"
            class="electricity-price-editor"
            :aria-busy="pendingOperation === 'saving'"
            novalidate
            @submit.prevent="savePrices"
          >
            <p
              v-if="error && priceErrorField"
              :id="priceErrorId"
              role="alert"
              class="electricity-error"
            >
              {{ error }}
            </p>
            <fieldset :disabled="pending || !connected">
              <p class="electricity-muted">{{ text.priceHint }}</p>
              <div class="electricity-fields">
                <SensorPicker
                  v-model="draft.price_sensor"
                  :hass="hass"
                  :label="text.source"
                  name="dynamic_price_sensor"
                  :invalid="priceErrorField === 'price_sensor'"
                  :described-by="
                    priceErrorField === 'price_sensor'
                      ? priceErrorId
                      : undefined
                  "
                />
                <label
                  >{{ text.feed }} (ct/kWh)<input
                    v-model="feed"
                    type="text"
                    inputmode="decimal"
                    name="dynamic_feed"
                    autocomplete="off"
                    required
                    :aria-invalid="priceErrorField === 'feed' || undefined"
                    :aria-describedby="
                      priceErrorField === 'feed' ? priceErrorId : undefined
                    "
                /></label>
              </div>
              <p class="electricity-muted">{{ text.sourceHint }}</p>
              <p class="electricity-muted">{{ text.feedHint }}</p>
              <div class="electricity-fields">
                <SensorPicker
                  v-model="draft.pv_sensor"
                  :hass="hass"
                  :label="text.pv"
                  name="dynamic_pv_sensor"
                  :invalid="priceErrorField === 'pv_sensor'"
                  :described-by="
                    priceErrorField === 'pv_sensor' ? priceErrorId : undefined
                  "
                />
              </div>
              <p class="electricity-muted">{{ text.pvHint }}</p>
              <p
                v-if="additionalSettings"
                class="electricity-muted electricity-additional-settings"
              >
                {{ text.customSettings }}: {{ additionalSettings }}
              </p>
              <details class="electricity-price-advanced">
                <summary>{{ text.advanced }}</summary>
                <h3>{{ text.sourceSettings }}</h3>
                <div class="electricity-fields">
                  <label
                    >{{ text.attribute
                    }}<input
                      v-model="draft.price_attribute"
                      name="dynamic_price_attribute"
                      type="text"
                      autocomplete="off"
                      :aria-invalid="
                        priceErrorField === 'price_attribute' || undefined
                      "
                      :aria-describedby="
                        priceErrorField === 'price_attribute'
                          ? priceErrorId
                          : undefined
                      "
                  /></label>
                  <label
                    >{{ text.unit
                    }}<select
                      v-model="draft.price_unit"
                      name="dynamic_price_unit"
                      :aria-invalid="
                        priceErrorField === 'price_unit' || undefined
                      "
                      :aria-describedby="
                        priceErrorField === 'price_unit'
                          ? priceErrorId
                          : undefined
                      "
                    >
                      <option
                        v-for="(label, value) in text.units"
                        :key="value"
                        :value="value"
                      >
                        {{ label }}
                      </option>
                    </select></label
                  >
                </div>
                <p class="electricity-muted">{{ text.attributeHint }}</p>
                <p class="electricity-muted">{{ text.unitHint }}</p>
                <div class="electricity-fields">
                  <label
                    >{{ text.pvFactor
                    }}<input
                      v-model="pvFactor"
                      name="dynamic_pv_factor"
                      type="number"
                      min="0"
                      max="100"
                      step="1"
                      :aria-invalid="
                        priceErrorField === 'pv_factor' || undefined
                      "
                      :aria-describedby="
                        priceErrorField === 'pv_factor'
                          ? priceErrorId
                          : undefined
                      "
                  /></label>
                </div>
                <p class="electricity-muted">{{ text.pvFactorHint }}</p>
              </details>
            </fieldset>
            <EditorActions class="electricity-actions">
              <button
                type="submit"
                :disabled="pending || !connected || conflict"
              >
                {{
                  pendingOperation === "saving" ? text.saving : text.save
                }}</button
              ><button type="button" :disabled="pending" @click="closePrices">
                {{ text.cancel }}
              </button>
            </EditorActions>
          </form>
        </section>
        <details class="electricity-price-details">
          <summary>{{ text.chart }}</summary>
          <div
            v-if="active === 'dynamic'"
            class="electricity-days"
            :aria-label="text.price"
          >
            <button
              v-for="value in ['today', 'tomorrow'] as const"
              :key="value"
              type="button"
              :aria-pressed="day === value"
              @click="day = value"
            >
              {{ value === "today" ? text.today : text.tomorrow }}
            </button>
          </div>
          <p class="electricity-day">
            {{ day === "today" ? text.today : text.tomorrow
            }}<span v-if="date"> · {{ date }}</span>
          </p>
          <TariffPriceChart
            :series="series"
            :hass="hass"
            :loading="seriesLoading"
          />
        </details>
      </section>
      <section
        v-if="known"
        class="sax-card electricity-card electricity-charging"
      >
        <header>
          <div>
            <h2 class="card-heading">
              <DashboardIcon name="plug" badge />{{ text.charging }}
            </h2>
          </div>
          <EditorActions>
            <button
              ref="chargingButton"
              type="button"
              :disabled="
                changing || chargingSaving || chargingSettings?.pending
              "
              :aria-busy="chargingSaving"
              :aria-expanded="chargingOpen"
              @click="chargingOpen ? applyCharging() : (chargingOpen = true)"
            >
              {{
                chargingSaving
                  ? text.saving
                  : chargingOpen
                    ? text.done
                    : text.edit
              }}
            </button>
            <button
              v-if="chargingOpen"
              type="button"
              :disabled="chargingSaving || chargingSettings?.pending"
              @click="cancelCharging"
            >
              {{ text.cancel }}
            </button>
          </EditorActions>
        </header>
        <section v-if="known" class="electricity-activation">
          <label class="electricity-master" :aria-busy="togglePending !== null"
            ><input
              type="checkbox"
              role="switch"
              :checked="automatic === true"
              :aria-describedby="
                error && errorOwner === 'activation'
                  ? 'electricity-master-status electricity-activation-error'
                  : 'electricity-master-status'
              "
              :disabled="
                !canConfigure ||
                pending ||
                automatic === null ||
                changing ||
                editorOpen
              "
              @change="toggle"
            />{{ text.automatic }}</label
          >
          <p
            id="electricity-master-status"
            class="electricity-master-status"
            role="status"
            aria-live="polite"
          >
            {{
              togglePending === null
                ? ""
                : togglePending
                  ? text.turningOn
                  : text.turningOff
            }}
          </p>

          <p
            v-if="error && errorOwner === 'activation'"
            id="electricity-activation-error"
            class="electricity-error"
            role="alert"
          >
            {{ error }}
          </p>
          <button
            v-if="conflict && errorOwner === 'activation'"
            type="button"
            :disabled="pending || !connected"
            @click="reload"
          >
            {{ text.reload }}
          </button>
          <p v-if="!connected" class="electricity-muted">
            {{ text.disconnected }}
          </p>
          <p v-else-if="!canConfigure" class="electricity-muted">
            {{ text.readonly }}
          </p>
          <p v-else-if="editorOpen || changing" class="electricity-muted">
            {{ text.editFirst }}
          </p>
          <p v-else>
            {{
              automatic === null
                ? text.unavailable
                : automatic
                  ? text.activationOn
                  : text.activationOff
            }}
          </p>
        </section>
        <DynamicChargingSettings
          v-if="active === 'dynamic'"
          ref="chargingSettings"
          :editing="chargingOpen"
          @apply="applyCharging"
        />
        <TimeOfUseChargingSettings
          v-if="active === 'time_of_use'"
          ref="chargingSettings"
          :editing="chargingOpen"
          :hass="hass"
          @apply="applyCharging"
        />
        <div v-if="!chargingOpen" class="electricity-charging-feedback">
          <template
            v-for="entity in chargingFeedback"
            :key="entity?.metadata.entity_id"
          >
            <p v-if="entity?.error" class="electricity-error" role="alert">
              {{ entity.name }}: {{ entity.error }}
            </p>
            <p v-else-if="entity?.pending" role="status" aria-live="polite">
              {{ entity.name }}: {{ text.entityPending }}
            </p>
          </template>
        </div>
        <div v-if="chargingOpen" class="electricity-charging-editor">
          <EditorActions
            class="electricity-actions"
            :aria-busy="chargingSaving"
          >
            <button
              type="button"
              :disabled="
                changing || chargingSaving || chargingSettings?.pending
              "
              @click="applyCharging"
            >
              {{ chargingSaving ? text.saving : text.done }}
            </button>
            <button
              type="button"
              :disabled="chargingSaving || chargingSettings?.pending"
              @click="cancelCharging"
            >
              {{ text.cancel }}
            </button>
          </EditorActions>
          <p v-if="chargingSaving" role="status" aria-live="polite">
            {{ text.entityPending }}
          </p>
        </div>
        <div
          v-if="fixedTimeEnabled && automatic"
          class="electricity-charge-status"
        >
          <EntityValue domain="sensor" entity-key="timed_charge_active_text" />
        </div>
        <section
          v-if="known"
          class="electricity-plan"
          :aria-label="text.details"
        >
          <h3 v-if="automatic && active === 'dynamic' && !fixedTimeEnabled">
            <DashboardIcon name="clock" class="heading-icon" />{{
              text.details
            }}
          </h3>
          <dl
            v-if="!fixedTimeEnabled"
            class="electricity-summary-rows electricity-pv-summary"
          >
            <div>
              <dt>{{ text.pvSummary }}</dt>
              <dd>{{ pvForecast }}</dd>
            </div>
          </dl>
          <ChargePlan
            v-if="
              automatic !== true || active === 'time_of_use' || fixedTimeEnabled
            "
            :hass="hass"
            :automatic="automatic"
          />
          <template v-else>
            <p class="electricity-dynamic-status" role="status">
              {{
                dynamicStatusText ??
                (german
                  ? "Der aktuelle Ladestatus ist unbekannt."
                  : "The current charging status is unknown.")
              }}
            </p>
            <EntityValue
              v-if="
                showPricePlanDetails &&
                dashboard?.entity('sensor', 'price_charge_next_start')
                  ?.available
              "
              domain="sensor"
              entity-key="price_charge_next_start"
            />
            <p
              v-if="showPricePlanDetails && plannedPv !== null"
              class="electricity-planned-pv"
            >
              {{ text.plannedPv }}: <strong>{{ plannedPv }} kWh</strong>
            </p>
          </template>
        </section>
      </section>
      <section v-else class="sax-card electricity-card">
        <h2 class="card-heading">
          <DashboardIcon name="plug" badge />{{ text.charging }}
        </h2>
        <p>
          {{
            german
              ? "Wähle unter „Tarif“ zuerst einen zeitvariablen oder dynamischen Stromtarif für die automatische Netzladung."
              : "Choose a time-of-use or dynamic tariff under Tariff to set up automatic grid charging."
          }}
        </p>
      </section>
      <section
        v-if="!showPrices && pauseRows.length"
        class="sax-card electricity-card electricity-pause"
      >
        <h2 class="card-heading">
          <DashboardIcon name="sun" badge />{{
            german ? "Ladepause" : "Charging pause"
          }}
        </h2>
        <EntityValue
          v-for="[domain, key] in pauseRows"
          :key="key"
          :domain="domain"
          :entity-key="key"
        />
      </section>
    </div>
    <section v-else-if="profile" class="sax-card electricity-card">
      <header>
        <h2 class="card-heading">
          <DashboardIcon name="plug" badge />{{ text.charging }}
        </h2>
        <button type="button" disabled>{{ text.allLowTariffs }}</button>
      </header>
      <p>{{ text.timeOfUseRequired }}</p>
    </section>
    <p v-if="known && showPrices" class="electricity-footnote">
      {{ text.gross }}
    </p>
  </div>
</template>
<style>
.electricity-pause {
  display: grid;
  align-content: start;
  gap: 18px;
}
.electricity-pause h2 {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--divider-color, #ddd);
}
.active-tariff-icon {
  color: var(--sax-muted);
}
.electricity-pause .entity-value {
  padding-bottom: 14px;
  border-bottom: 1px solid var(--divider-color, #ddd);
}
.electricity-pause .entity-value:last-child {
  border: 0;
  padding: 0;
}
.electricity-tariff-view {
  display: grid;
  gap: 16px;
  margin-top: 12px;
  min-width: 0;
}
.electricity-card {
  min-width: 0;
  padding: 16px 18px;
}
.electricity-card h2 {
  font-size: 18px;
  margin: 0;
}
.electricity-card h3 {
  font-size: 16px;
  margin: 20px 0 10px;
}
.electricity-card p {
  line-height: 1.6;
  margin: 10px 0 0;
}
.electricity-card button {
  font: inherit;
  min-height: 44px;
  padding: 8px 12px;
  cursor: pointer;
  border: 1px solid var(--divider-color, #ddd);
  border-radius: 7px;
  background: transparent;
  color: var(--primary-color, #03a9f4);
}
.electricity-card button:disabled {
  opacity: 0.5;
  cursor: default;
}
.electricity-card header,
.electricity-tariff-bar__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
.electricity-card header > .editor-actions {
  flex-shrink: 0;
  white-space: nowrap;
}
.electricity-active {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.electricity-active > span,
.electricity-muted {
  color: var(--secondary-text-color, #666);
}
.electricity-active > strong {
  color: var(--primary-color, #03a9f4);
}
.electricity-master {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  cursor: pointer;
}
.electricity-master-status:empty {
  display: none;
}
.electricity-master-status {
  padding: 10px 14px;
  border-left: 3px solid var(--primary-color, #03a9f4);
  background: var(--secondary-background-color, #f5f5f5);
  font-weight: 500;
}
.electricity-activation .electricity-master {
  margin-top: 0;
  font-weight: 600;
}
.electricity-price-details {
  margin-top: 16px;
}
.electricity-master[aria-busy="true"] {
  cursor: progress;
}
.electricity-master input {
  width: 22px;
  height: 22px;
  accent-color: var(--primary-color, #03a9f4);
  flex-shrink: 0;
}
.electricity-choice {
  border-top: 1px solid var(--divider-color, #ddd);
  margin-top: 16px;
  padding-top: 16px;
}
.electricity-choice fieldset {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  min-width: 0;
  padding: 0;
  border: 0;
}
.electricity-choice fieldset > label {
  display: flex;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--divider-color, #ddd);
  border-radius: 8px;
  cursor: pointer;
}
.electricity-choice input {
  accent-color: var(--primary-color, #03a9f4);
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}
.electricity-choice strong,
.electricity-choice small {
  display: block;
}
.electricity-choice small {
  margin-top: 5px;
  color: var(--secondary-text-color, #666);
  font-size: 14px;
}
.electricity-actions {
  margin-top: 16px;
}
.electricity-current-price {
  font-size: 32px;
  font-weight: 500;
  line-height: 1.1 !important;
}
.electricity-current-price span {
  font-size: 16px;
  font-weight: 400;
}
.electricity-days {
  margin-top: 12px;
  display: flex;
  gap: 6px;
}
.electricity-days [aria-pressed="true"] {
  background: var(--secondary-background-color, #eee);
  border-color: var(--primary-color, #03a9f4);
}
.electricity-day {
  margin: 20px 0 !important;
}
.electricity-error {
  color: var(--error-color, #db4437);
}
.electricity-price-editor [aria-invalid="true"] {
  border-color: var(--error-color, #db4437);
  outline: 1px solid var(--error-color, #db4437);
}
.electricity-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
}
.electricity-fields > label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-size: 14px;
}
.electricity-fields input,
.electricity-fields select {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 10px;
  font: inherit;
  color: var(--primary-text-color, #222);
  background: var(--card-background-color, #fff);
  border: 1px solid var(--divider-color, #ccc);
  border-radius: 6px;
}
.electricity-price-editor fieldset {
  padding: 0;
  margin: 0;
  border: 0;
  min-width: 0;
}
.electricity-price-advanced {
  border-top: 1px solid var(--divider-color, #ddd);
  margin-top: 16px;
  padding-top: 12px;
}
.electricity-price-advanced > summary {
  min-height: 44px;
  align-content: center;
  cursor: pointer;
}
.dynamic-charging-settings .entity-control,
.electricity-charging-editor .entity-control {
  margin-top: 12px;
}
.electricity-price-details > summary {
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  min-height: 44px;
  display: list-item;
  align-content: center;
}
.electricity-plan > .charge-plan {
  background: var(--sax-surface, var(--card-background-color, #fff));
  border: 0;
  padding: 16px 0 0;
  box-shadow: none;
}
.electricity-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
@media (max-width: 700px) {
  .electricity-tariff-bar__row {
    align-items: flex-start;
    flex-direction: column;
  }
  .electricity-fields,
  .electricity-choice fieldset {
    grid-template-columns: minmax(0, 1fr);
  }
  .electricity-card {
    padding: 16px;
  }
  .electricity-card header {
    gap: 10px;
  }
  .electricity-current-price {
    font-size: 28px;
  }
}

.electricity-columns {
  display: grid;
  gap: 16px;
  align-items: start;
  min-width: 0;
}
.electricity-card.electricity-tariff-bar {
  padding: 10px 18px;
}
.electricity-active {
  flex: 1;
  width: 100%;
}
.electricity-active > :is(a, button) {
  margin-left: auto;
}
.electricity-tariff-bar__row {
  align-items: stretch;
}
.electricity-active .section-link {
  font-size: 14px;
}
.electricity-active > strong {
  color: var(--primary-text-color, #212121);
}
.electricity-price-card {
  container: sax-tariff-prices / inline-size;
}
.electricity-card.electricity-prices {
  border: 0;
  border-radius: 0;
  padding: 0;
}
.electricity-prices > header,
.electricity-charging > header {
  padding-bottom: 12px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--divider-color, #ddd);
}
.electricity-card .electricity-current-price {
  margin: 3px 0 0;
}
.electricity-current {
  min-width: 0;
}
.electricity-prices > .electricity-current {
  margin: 14px 0;
}
.electricity-activation {
  padding: 8px 12px 12px;
  margin-bottom: 12px;
  border-radius: 8px;
  background: var(--secondary-background-color, #f5f5f5);
}
.electricity-activation > p {
  margin-top: 2px;
  color: var(--secondary-text-color, #666);
}
.electricity-summary-rows {
  margin: 0;
}
.electricity-summary-rows > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-height: 41px;
  padding: 7px 0;
  border-bottom: 1px solid var(--divider-color, #ddd);
}
.electricity-summary-rows dt {
  color: var(--secondary-text-color, #666);
}
.electricity-summary-rows dd {
  margin: 0;
  text-align: right;
  overflow-wrap: anywhere;
  min-width: 0;
}
.electricity-targets {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 12px 0;
}
.electricity-target {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--secondary-background-color, #f5f5f5);
  min-width: 0;
}
.electricity-target > span {
  font-size: 14px;
  color: var(--secondary-text-color, #666);
}
.electricity-target > strong {
  font-size: 24px;
  font-weight: 500;
  overflow-wrap: anywhere;
}
.electricity-charge-status .entity-value {
  padding: 12px 0;
}
.electricity-plan:not(:has(> .electricity-pv-summary:first-child)),
.electricity-price-details,
.tou-charging-rules {
  margin-top: 10px;
  border-top: 1px solid var(--divider-color, #ddd);
  padding-top: 0;
}
.tou-charging-rules > summary {
  min-height: 44px;
  align-content: center;
  cursor: pointer;
}
.electricity-footnote {
  margin: 0;
  color: var(--secondary-text-color, #666);
  font-size: 13px;
}
@container sax-content (min-width: 860px) {
  .electricity-columns {
    grid-template-columns: minmax(0, 1.14fr) minmax(0, 1fr);
  }
}
@container sax-tariff-prices (max-width: 560px) {
  .electricity-fields {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
}
@container sax-content (max-width: 420px) {
  .electricity-card.electricity-tariff-bar {
    padding-inline: 14px;
  }
  .electricity-active {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 2px 8px;
  }
  .electricity-active > .active-tariff-icon {
    grid-row: 1 / 3;
  }
  .electricity-active > :is(a, button) {
    grid-column: 3;
    grid-row: 1 / 3;
  }
}
</style>
