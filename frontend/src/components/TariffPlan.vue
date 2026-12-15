<script setup lang="ts">
import DashboardIcon from "./DashboardIcon.vue";
import {
  tariffFingerprint,
  tariffProfileAttributes,
  useStoragePrices,
} from "../storage-prices";
import EditorActions from "./EditorActions.vue";
import TariffEditorField from "./TariffEditorField.vue";
import { normalizeTime, overlappingWindows, timeSeconds } from "../time";
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  ref,
  useId,
  watch,
} from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import SensorPicker from "./SensorPicker.vue";
import {
  finiteValue,
  formatSavingsDate,
  formatSavingsNumber,
} from "../savings";
import type { HomeAssistant, TariffProfile } from "../types";

const props = defineProps<{
  hass?: HomeAssistant;
  compact?: boolean;
  blocked?: boolean;
  currentCents?: number | null;
  standardPrice?: boolean;
}>();
const emit = defineEmits<{ saved: []; editing: [value: boolean] }>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const id = useId();
const storage = useStoragePrices(dashboard);
const showStoragePrices = computed(
  () => dashboard?.tariff.value?.storage_charging?.use_efficiency,
);
function windowStorage(price: unknown) {
  const value = finiteValue(price);
  return storage.priceFor(value === null ? null : value * 100);
}
function storagePrice(cents: number | undefined) {
  const formatted = formatSavingsNumber(cents, props.hass, 2);
  return formatted === null ? text.value.unavailable : `${formatted} ct/kWh`;
}
const fixedTimeEnabled = computed(
  () => dashboard?.tariff.value?.fixed_time_charging?.enabled === true,
);
const allLowTariffsEnabled = computed(
  () => dashboard?.tariff.value?.all_low_tariffs_enabled === true,
);
const text = computed(() =>
  dashboard?.language.value === "de"
    ? {
        tariff: props.compact ? "Preise & Zeiten" : "Dein Stromtarif",
        introduction:
          "Trage die Preise aus deinem Stromvertrag ein. Sie gelten jeden Tag zu denselben Zeiten.",
        currentPrice: "Strompreis jetzt",
        stored: "Strompreis nach Speicherladung",
        skipped: "nicht rentabel",
        restrictedRule:
          "Für diese Ladeart muss der Strompreis nach Speicherladung unter dem Standardpreis liegen.",
        baseSection: "Normaler Strompreis",
        windowsSection: "Zeiten mit anderem Preis",
        windowsHint:
          "Zum Beispiel ein günstiger Nachtpreis von 22:00 bis 06:00 Uhr. Nur die Zeiten eintragen, in denen ein anderer Preis als der Standardpreis gilt.",
        noWindows:
          "Noch keine anderen Preiszeiten: Der Standardpreis gilt den ganzen Tag.",
        feedSection: "Vergütung für Solarstrom",
        feedHint:
          "Wie viel erhältst du für eine eingespeiste kWh? Dieser Wert wird für die Ersparnisberechnung verwendet. Ohne Vergütung 0 eintragen.",
        impact: "Das bewirkt dein Tarif",
        impactHint:
          "Die Automatik nutzt die günstigsten Zeiten für die feste und verbrauchsbasierte Netzladung. Ladestand, Netzladeziel und aktive Monate gelten zusätzlich.",
        saveHint:
          "Übernehmen speichert Preise und mögliche Ladezeiten. Es schaltet die Netzladung nicht ein.",
        pvDetails: "Zusätzlich: Solarprognose für die Ladeplanung",
        pvHint:
          "Nur für verbrauchsbasierte Ladeplanung erforderlich. Wähle die eingerichtete PV-Prognosequelle, damit die Planung den Bedarf bis zum Solarstart berechnen kann.",
        allPrices: "Alle Preise ansehen",
        compactImpact:
          "Bei eingeschalteter Automatik kommen die günstigsten Tarifzeiten für die Netzladung infrage.",
        fixedTimeImpact:
          "Bei eingeschalteter Automatik kann der Speicher täglich ab der festgelegten Uhrzeit laden, unabhängig vom Strompreis. Netzladeziel und aktive Monate gelten weiterhin.",
        allLowTariffsImpact:
          "Bei eingeschalteter Automatik kommen alle Zeitfenster unter dem Standardpreis für die Netzladung infrage.",
        allLowTariffsBadge: "unter Standardpreis",
        allLowTariffsActive:
          "Der aktuelle Arbeitspreis liegt unter dem Standardpreis.",
        allLowTariffsInactive:
          "Aktuell außerhalb der Zeitfenster unter dem Standardpreis.",
        noAllLowTariffsWindows:
          "Kein Zeitfenster unter dem Standardpreis eingerichtet.",
        everyDay: "Täglich",
        remaining: "zu allen übrigen Zeiten",
        overnightLabel: "über Nacht",
        technicalReason: "Technischer Hinweis",
        awaitingTariff: "Die aktuellen Ladezeiten werden aktualisiert.",
        pv: "PV-Start-Sensor (optional)",
        pvRequired: "PV-Start-Sensor (erforderlich)",
        gross:
          "Alle Preise in ct/kWh inklusive Steuern, ohne monatliche Grundgebühr. Beispiel: 30 eingeben für 30 ct/kWh.",
        edit: "Bearbeiten",
        save: "Übernehmen",
        cancel: "Abbrechen",
        saving: "Wird gespeichert …",
        loading: "Wird geladen …",
        add: "+ Zeitfenster hinzufügen",
        remove: "Entfernen",
        window: "Zeitfenster",
        baseHint:
          "Gilt den ganzen Tag, außer zu den unten eingetragenen Zeiten.",
        overnight:
          "Endet ein Fenster vor seiner Startzeit, gilt es über Mitternacht. Fenster dürfen sich nicht überschneiden.",
        details: "Wie werden günstige Ladezeiten ausgewählt?",
        first:
          "Trage zuerst deinen normalen Strompreis ein. Ergänze danach abweichende Preiszeiten und die Einspeisevergütung.",
        missingBase: "Bitte einen Standardpreis eingeben.",
        missingPrice: "Bitte einen Arbeitspreis eingeben.",
        missingFeed:
          "Bitte die Einspeisevergütung eingeben. Ohne Vergütung 0 eintragen.",
        priceFormat: (label: string) =>
          `${label} als Zahl mit höchstens zwei Nachkommastellen eingeben.`,
        priceRange: (label: string, min: number, max: number) =>
          `${label} zwischen ${min} und ${max} ct/kWh eingeben.`,
        timeHint: "Uhrzeiten im 24-Stunden-Format eingeben: 12:30 oder 1230.",
        startError: "Bitte eine vollständige Startzeit eingeben (z. B. 12:30).",
        endError: "Bitte eine vollständige Endzeit eingeben (z. B. 14:30).",
        equalTimeError: "Start und Ende müssen verschieden sein.",
        overlap:
          "Die markierten Zeitfenster überschneiden sich. Bitte die Zeiten prüfen.",
        disconnected:
          "Keine Verbindung zu Home Assistant. Dein Entwurf bleibt erhalten.",
        forbidden:
          "Tarife können nur mit einem Administratorkonto und bei aktivem zeitvariablen Tarif bearbeitet werden.",
        conflict:
          "Der Tarif wurde inzwischen geändert. Dein Entwurf bleibt erhalten. Lade den gespeicherten Tarif, bevor du erneut bearbeitest.",
        reload: "Gespeicherten Tarif laden (Entwurf verwerfen)",
        bridgePvRequired:
          "Die PV-Start-Quelle wird für die aktive verbrauchsbasierte Ladung benötigt. Wähle eine Quelle oder schalte diese Ladeplanung zuerst aus.",
        pvMissing:
          "Der gewählte PV-Start-Sensor wurde nicht gefunden. Wähle einen vorhandenen Sensor oder entferne die Auswahl, wenn die Quelle optional ist.",
        failed:
          "Der Tarif konnte nicht geladen oder gespeichert werden. Bitte erneut versuchen.",
        invalid:
          "Der Tarif wurde nicht gespeichert. Bitte Preise und Zeitfenster prüfen.",
        saved: "Tarif gespeichert.",
        from: "Von",
        to: "Bis",
        price: "Arbeitspreis",
        status: "Status",
        now: "jetzt",
        base: "Standardpreis",
        low: "günstig",
        lowTariffPrice: "Günstigster Tagespreis",
        lowUntil: "Günstige Zeit bis",
        notLow: "Aktuell außerhalb der günstigsten Zeiten.",
        rule: "Der niedrigste täglich vorkommende Strompreis heißt Niedertarif. Alle Zeiten mit diesem Preis sind mögliche Ladezeiten. Auch der Standardpreis zählt, wenn er in Lücken zwischen den Zeitfenstern gilt. Die feste und verbrauchsbasierte Netzladung verwenden ausschließlich diese günstigsten Zeiten.",
        configure:
          "Bisherige separate Netzladezeiten sind bei diesem Tarif unwirksam.",
        noLowTariff:
          "Günstige Ladezeiten sind derzeit nicht verfügbar. Die SOC-Ladung bleibt gesperrt, bis gültige Tarifdaten vorliegen. Prüfe die Preise über Bearbeiten, wenn dieser Hinweis bestehen bleibt.",
        feed: "Einspeisevergütung",
        next: "Nächster Preiswechsel",
        unavailable: "Nicht verfügbar",
        noPrice: "Derzeit ist kein aktueller Strompreis verfügbar.",
      }
    : {
        tariff: props.compact ? "Prices & times" : "Your electricity tariff",
        introduction:
          "Enter the prices from your electricity contract. They apply at the same times every day.",
        currentPrice: "Electricity price now",
        stored: "Electricity price after storage",
        skipped: "unprofitable",
        restrictedRule:
          "This charging method requires the price after storage to be below the standard price.",
        baseSection: "Regular electricity price",
        windowsSection: "Times with a different price",
        windowsHint:
          "For example, a cheaper night rate from 22:00 to 06:00. Only add times when a different price applies instead of the standard price.",
        noWindows:
          "No other price periods yet: the standard price applies all day.",
        feedSection: "Payment for solar electricity",
        feedHint:
          "How much do you receive for each exported kWh? This value is used to calculate savings. Enter 0 if you receive no payment.",
        impact: "What your tariff does",
        impactHint:
          "Automation uses the cheapest times for fixed-target and consumption-based grid charging. Battery level, charging target and active months also apply.",
        saveHint:
          "Apply saves the prices and possible charging times. It does not turn on grid charging.",
        pvDetails: "Additional setup: solar forecast for charging planning",
        pvHint:
          "Only required for consumption-based charging planning. Select your configured PV forecast source so planning can calculate the energy needed until solar production starts.",
        allPrices: "View all prices",
        compactImpact:
          "With automatic grid charging on, the cheapest tariff periods are eligible for charging.",
        fixedTimeImpact:
          "With automatic grid charging on, the battery can charge from the scheduled time each day, regardless of the electricity price. The charge target and active months still apply.",
        allLowTariffsImpact:
          "With automatic grid charging on, all periods below the standard price are eligible for charging.",
        allLowTariffsBadge: "below standard price",
        allLowTariffsActive:
          "The current unit price is below the standard price.",
        allLowTariffsInactive:
          "Currently outside the windows below the standard price.",
        noAllLowTariffsWindows:
          "No time window below the standard price is configured.",
        everyDay: "Every day",
        remaining: "at all remaining times",
        overnightLabel: "overnight",
        technicalReason: "Technical details",
        awaitingTariff: "Current charging times are being updated.",
        pv: "PV start sensor (optional)",
        pvRequired: "PV start sensor (required)",
        gross:
          "All prices in ct/kWh including tax, excluding the monthly standing charge. Example: enter 30 for 30 ct/kWh.",
        edit: "Edit",
        save: "Apply",
        cancel: "Cancel",
        saving: "Saving …",
        loading: "Loading …",
        add: "+ Add time window",
        remove: "Remove",
        window: "Time window",
        baseHint: "Applies all day, except during the times entered below.",
        overnight:
          "A window ending before its start continues past midnight. Windows must not overlap.",
        details: "How are the cheapest charging times selected?",
        first:
          "Start with your regular electricity price. Then add any different price periods and your feed-in payment.",
        missingBase: "Enter a standard price.",
        missingPrice: "Enter an import price.",
        missingFeed: "Enter the feed-in payment. Enter 0 if you receive none.",
        priceFormat: (label: string) =>
          `${label} must be a number with up to two decimal places.`,
        priceRange: (label: string, min: number, max: number) =>
          `${label} must be between ${min} and ${max} ct/kWh.`,
        timeHint: "Enter times in 24-hour format: 12:30 or 1230.",
        startError: "Enter a complete start time (e.g. 12:30).",
        endError: "Enter a complete end time (e.g. 14:30).",
        equalTimeError: "Start and end must differ.",
        overlap:
          "The highlighted time windows overlap. Please check the times.",
        disconnected:
          "Disconnected from Home Assistant. Your draft is preserved.",
        forbidden:
          "Editing tariffs requires an administrator account and an active time-of-use tariff.",
        conflict:
          "The tariff has changed elsewhere. Your draft is preserved. Load the saved tariff before editing again.",
        reload: "Load saved tariff (discard draft)",
        bridgePvRequired:
          "The active consumption-based charging plan requires a PV start source. Choose a source or turn off this charging plan first.",
        pvMissing:
          "The selected PV start sensor was not found. Choose an existing sensor or clear the selection if this source is optional.",
        failed: "The tariff could not be loaded or saved. Please try again.",
        invalid:
          "The tariff was not saved. Please check prices and time windows.",
        saved: "Tariff saved.",
        from: "From",
        to: "To",
        price: "Import price",
        status: "Status",
        now: "now",
        base: "Standard price",
        low: "cheapest",
        lowTariffPrice: "Cheapest daily price",
        lowUntil: "Cheapest period until",
        notLow: "Currently outside the cheapest times.",
        rule: "The lowest price level that actually occurs each day is called the low tariff. Every period at this price is a possible charging time. The standard price also counts when it applies in gaps between windows. Fixed-target and consumption-based grid charging only use these cheapest times.",
        configure:
          "Previously configured separate grid charging times have no effect for this tariff.",
        noLowTariff:
          "The cheapest charging times are currently unavailable. SOC charging remains blocked until valid tariff data is available. Check the prices using Edit if this message persists.",
        feed: "Feed-in remuneration",
        next: "Next price change",
        unavailable: "Unavailable",
        noPrice: "The current electricity price is unavailable.",
      },
);
const specialChargingRule = computed(() =>
  storage.restricted.value
    ? text.value.restrictedRule
    : fixedTimeEnabled.value
      ? text.value.fixedTimeImpact
      : allLowTariffsEnabled.value
        ? text.value.allLowTariffsImpact
        : null,
);
const lowBadge = computed(() =>
  allLowTariffsEnabled.value ? text.value.allLowTariffsBadge : text.value.low,
);
const price = computed(() =>
  dashboard?.entity("sensor", "economics_current_import_price"),
);
const tariffPrice = (value: unknown) => {
  const price = finiteValue(value);
  const formatted = formatSavingsNumber(
    price === null ? null : price * 100,
    props.hass,
    2,
  );
  return formatted === null ? text.value.unavailable : `${formatted} ct/kWh`;
};
const currentPrice = computed(() => {
  const formatted = formatSavingsNumber(
    price.value?.state?.state,
    props.hass,
    2,
  );
  return formatted === null ? text.value.unavailable : `${formatted} ct/kWh`;
});
const timestamp = (value: unknown) =>
  formatSavingsDate(value, props.hass) ?? text.value.unavailable;
const savedProfile = ref<TariffProfile | null>(null);
const lastAttributes = ref<Readonly<Record<string, unknown>>>({});
watch(
  () => price.value?.state?.attributes,
  (value) => {
    if (value) lastAttributes.value = value;
  },
  { immediate: true },
);
const sourceAttributes = computed(
  () =>
    price.value?.state?.attributes ??
    (!dashboard?.connected.value ? lastAttributes.value : {}),
);
const savedSourceFingerprint = ref<string | null>(null);
function clearConfirmedProfile() {
  const profile = savedProfile.value;
  const actual = tariffFingerprint(sourceAttributes.value);
  if (!profile || !actual) return;
  const expected = tariffFingerprint(tariffProfileAttributes(profile));
  // REQ-VUE-TARIFF-EDITOR: ignore stale telemetry but accept newer tariff configuration.
  if (actual === expected || actual !== savedSourceFingerprint.value)
    savedProfile.value = null;
}
watch(sourceAttributes, clearConfirmedProfile);
let disposed = false;
onBeforeUnmount(() => {
  disposed = true;
});
watch(
  [() => dashboard?.ready.value, () => sourceAttributes.value.tariff_type],
  ([ready, type]) => {
    if (ready && !type && !dashboard?.tariff.value)
      void dashboard?.loadTariff().catch(() => {
        // REQ-VUE-TARIFF-EDITOR: missing read access must not create a card.
      });
  },
  { immediate: true },
);
const attributes = computed<Readonly<Record<string, unknown>>>(() => {
  const profile =
    savedProfile.value ??
    (props.compact || !sourceAttributes.value.tariff_type
      ? dashboard?.tariff.value
      : null);
  if (!profile) return sourceAttributes.value;
  const configured = {
    ...sourceAttributes.value,
    ...tariffProfileAttributes(profile),
    active_window: null,
    low_tariff_price_eur_kwh: null,
  };
  // REQ-VUE-TARIFF-EDITOR: only matching telemetry can identify cheap periods.
  return tariffFingerprint(configured) ===
    tariffFingerprint(sourceAttributes.value)
    ? sourceAttributes.value
    : configured;
});
const tariffMetadataMatches = computed(
  () =>
    tariffFingerprint(attributes.value) ===
    tariffFingerprint(sourceAttributes.value),
);
const tariffVisible = computed(
  () => attributes.value.tariff_type === "time_of_use",
);
type TariffWindow = {
  start: string;
  end: string;
  price_eur_kwh: unknown;
  low_tariff?: unknown;
};
const windows = computed<TariffWindow[]>(() =>
  Array.isArray(attributes.value.windows)
    ? attributes.value.windows.filter(
        (window): window is TariffWindow =>
          !!window &&
          typeof window === "object" &&
          typeof window.start === "string" &&
          typeof window.end === "string",
      )
    : [],
);
const reason = computed(() => attributes.value.unavailable_reason);
const hasPrice = computed(
  () =>
    price.value?.available === true &&
    finiteValue(price.value.state?.state) !== null &&
    reason.value == null &&
    !savedProfile.value,
);
const lowTariffAvailable = computed(
  () =>
    hasPrice.value &&
    finiteValue(attributes.value.low_tariff_price_eur_kwh) !== null &&
    typeof attributes.value.low_tariff_active === "boolean" &&
    (attributes.value.low_tariff_active === false ||
      lowTariffUntil.value !== null) &&
    typeof attributes.value.base_price_is_low_tariff === "boolean" &&
    Array.isArray(attributes.value.windows) &&
    windows.value.length === attributes.value.windows.length &&
    windows.value.every(
      (window) =>
        typeof window.low_tariff === "boolean" &&
        finiteValue(window.price_eur_kwh) !== null,
    ),
);
const lowTariffUntil = computed(() =>
  formatSavingsDate(attributes.value.low_tariff_valid_until, props.hass),
);
const lowTariffActive = computed(
  () =>
    lowTariffAvailable.value &&
    attributes.value.low_tariff_active === true &&
    lowTariffUntil.value !== null,
);
const isLow = (window: TariffWindow) => {
  if (allLowTariffsEnabled.value) {
    const standard = finiteValue(attributes.value.base_price_eur_kwh);
    const windowPrice = finiteValue(window.price_eur_kwh);
    return standard !== null && windowPrice !== null && windowPrice < standard;
  }
  return lowTariffAvailable.value && window.low_tariff === true;
};
const baseLow = computed(
  () =>
    !allLowTariffsEnabled.value &&
    lowTariffAvailable.value &&
    attributes.value.base_price_is_low_tariff === true,
);
const status = (current: boolean, low: boolean) =>
  [current ? text.value.now : "", low ? lowBadge.value : ""]
    .filter(Boolean)
    .join(" · ");
const active = computed(() => {
  const value = attributes.value.active_window;
  return value && typeof value === "object"
    ? (value as { start?: unknown; end?: unknown })
    : null;
});
const isActive = (window: TariffWindow) =>
  hasPrice.value &&
  finiteValue(window.price_eur_kwh) !== null &&
  active.value?.start === window.start &&
  active.value?.end === window.end;
// Only replace a price by “now” when the live price and tariff agree.
const inSpotlight = (value: unknown) => {
  const price = finiteValue(value);
  return (
    price !== null &&
    props.currentCents != null &&
    tariffMetadataMatches.value &&
    Math.abs(price * 100 - props.currentCents) < 1e-7
  );
};
const allLowTariffsStatus = computed(() => {
  const eligibleWindows = windows.value.filter(isLow);
  if (!hasPrice.value) return text.value.awaitingTariff;
  if (!eligibleWindows.length) return text.value.noAllLowTariffsWindows;
  return eligibleWindows.some(isActive)
    ? text.value.allLowTariffsActive
    : text.value.allLowTariffsInactive;
});
const baseActive = computed(
  () =>
    hasPrice.value &&
    active.value === null &&
    finiteValue(attributes.value.base_price_eur_kwh) !== null,
);
const clock = (value: string) =>
  formatSavingsDate(
    `2000-01-01T${value.length === 5 ? `${value}:00` : value}Z`,
    props.hass,
    { timeStyle: "short", timeZone: "UTC" },
  ) ?? value.slice(0, 5);

function duration(window: TariffWindow): string | null {
  const start = timeSeconds(window.start);
  const end = timeSeconds(window.end);
  if (start === null || end === null || start === end) return null;
  const elapsed = Math.floor(((end - start + 86400) % 86400) / 60);
  const hours = Math.floor(elapsed / 60);
  const minutes = elapsed % 60;
  const german = dashboard?.language.value === "de";
  return [
    hours &&
      `${hours} ${german ? (hours === 1 ? "Stunde" : "Stunden") : hours === 1 ? "hour" : "hours"}`,
    (minutes || !hours) &&
      `${minutes} ${german ? (minutes === 1 ? "Minute" : "Minuten") : minutes === 1 ? "minute" : "minutes"}`,
  ]
    .filter((part) => typeof part === "string")
    .join(" ");
}

const editing = ref(false);
const pending = ref(false);
// Keep the editor mounted during the initial read, even across a tab change.
watch(
  () => editing.value || pending.value,
  (value) => emit("editing", value),
);
const pendingAction = ref<"loading" | "saving">("loading");
const editor = ref<HTMLElement>();
const editButton = ref<HTMLButtonElement>();
const profile = ref<TariffProfile | null>(null);
const baseInput = ref("");
const feedInput = ref("");
const pvSensor = ref<string | null>(null);
const bridgeEnabled = computed(
  () =>
    dashboard?.entity("switch", "bridge_charge_enabled")?.state?.state === "on",
);
const draftWindows = ref<
  { key: number; start: string; end: string; price: string }[]
>([]);
let windowKey = 0;
const error = ref<string | null>(null);
const showErrors = ref(false);
const pvError = computed(
  () => error.value === "bridgePvRequired" || error.value === "pvMissing",
);
const conflict = ref(false);
const saved = ref(false);
const connectionAvailable = computed(
  () => dashboard?.connected.value === true && dashboard.ready.value,
);
const errorMessage = computed(() =>
  error.value ? text.value[error.value as "failed"] : null,
);
async function focusFirstError() {
  await nextTick();
  const field = editor.value?.querySelector<HTMLElement>(
    '[aria-invalid="true"]',
  );
  const details = field?.closest("details");
  if (details) details.open = true;
  field?.focus();
}
function reportError(cause: unknown) {
  if (disposed) return;
  const code =
    cause && typeof cause === "object" && "code" in cause
      ? cause.code
      : "failed";
  conflict.value = code === "conflict";
  error.value =
    code === "bridge_pv_start_required"
      ? "bridgePvRequired"
      : code === "pv_sensor_missing"
        ? "pvMissing"
        : code === "invalid_tariff" || code === "invalid_format"
          ? "invalid"
          : ["conflict", "disconnected", "forbidden"].includes(String(code))
            ? String(code)
            : "failed";
}
function inputPrice(value: number | null) {
  return value === null
    ? ""
    : value
        .toFixed(2)
        .replace(".", dashboard?.language.value === "de" ? "," : ".");
}
async function openEditor() {
  if (!dashboard || pending.value) return;
  pendingAction.value = "loading";
  pending.value = true;
  error.value = null;
  showErrors.value = false;
  saved.value = false;
  try {
    const result = await dashboard.loadTariff();
    if (disposed) return;
    if (!result.can_edit || result.tariff_type !== "time_of_use")
      throw { code: "forbidden" };
    profile.value = result;
    baseInput.value = inputPrice(result.base_price_ct_kwh);
    feedInput.value = inputPrice(result.feed_in_price_ct_kwh);
    pvSensor.value = result.profiles?.time_of_use.pv_sensor ?? null;
    draftWindows.value = result.windows.map((window) => ({
      key: windowKey++,
      start: inputTime(window.start),
      end: inputTime(window.end),
      price: inputPrice(window.price_ct_kwh),
    }));
    conflict.value = false;
    editing.value = true;
  } catch (cause) {
    reportError(cause);
  } finally {
    pending.value = false;
    await nextTick();
    if (editing.value)
      editor.value?.querySelector<HTMLInputElement>("input")?.focus();
  }
}
function cancel() {
  editing.value = false;
  error.value = null;
  showErrors.value = false;
  conflict.value = false;
  draftWindows.value = [];
  void nextTick(() => editButton.value?.focus());
}
async function addWindow() {
  draftWindows.value.push({ key: windowKey++, start: "", end: "", price: "" });
  await nextTick();
  editor.value
    ?.querySelector<HTMLInputElement>(".tariff-plan__window:last-of-type input")
    ?.focus();
}
async function removeWindow(index: number) {
  draftWindows.value.splice(index, 1);
  await nextTick();
  const windows = editor.value?.querySelectorAll<HTMLElement>(
    ".tariff-plan__window",
  );
  const next =
    windows?.[
      Math.min(index, windows.length - 1)
    ]?.querySelector<HTMLInputElement>("input");
  (
    next ?? editor.value?.querySelector<HTMLButtonElement>(".tariff-plan__add")
  )?.focus();
}
function parsePrice(input: string, field: "base" | "price" | "feed") {
  const { missingBase, missingPrice, missingFeed, priceFormat, priceRange } =
    text.value;
  const raw = input.trim();
  if (!raw) {
    const missing = {
      base: missingBase,
      price: missingPrice,
      feed: missingFeed,
    };
    return { value: null, error: missing[field] };
  }
  const label = text.value[field];
  if (!/^-?\d+(?:[.,]\d{1,2})?$/.test(raw))
    return { value: null, error: priceFormat(label) };
  const value = Number(raw.replace(",", "."));
  const [min, max] = field === "feed" ? [0, 200] : [-200, 500];
  if (!Number.isFinite(value) || value < min || value > max)
    return { value: null, error: priceRange(label, min, max) };
  return { value, error: undefined };
}
const validation = computed(() => {
  const base = parsePrice(baseInput.value, "base");
  const feed = parsePrice(feedInput.value, "feed");
  const windows = draftWindows.value.map((window) => {
    const start = timeSeconds(normalizeTime(window.start));
    const end = timeSeconds(normalizeTime(window.end));
    return {
      start,
      end,
      startError: start === null ? text.value.startError : undefined,
      endError:
        end === null
          ? text.value.endError
          : end === start
            ? text.value.equalTimeError
            : undefined,
      price: parsePrice(window.price, "price"),
    };
  });
  const overlaps = overlappingWindows(windows);
  return { base, feed, windows, overlaps };
});
const errors = computed(() => (showErrors.value ? validation.value : null));
function inputTime(value: string): string {
  return value.length === 8 && value.endsWith(":00")
    ? value.slice(0, 5)
    : value;
}
async function save() {
  if (!dashboard || !profile.value || pending.value || conflict.value) return;
  error.value = null;
  showErrors.value = false;
  // REQ-VUE-TARIFF-EDITOR: include visible edits even without an input event.
  const read = (name: string, fallback: string) =>
    editor.value?.querySelector<HTMLInputElement>(`[name="${name}"]`)?.value ??
    fallback;
  baseInput.value = read("base_price", baseInput.value);
  feedInput.value = read("feed_in_price", feedInput.value);
  for (const window of draftWindows.value) {
    for (const field of ["start", "end", "price"] as const) {
      const value = read(`window_${window.key}_${field}`, window[field]);
      window[field] = field === "price" ? value : normalizeTime(value);
    }
  }
  const { base, feed, windows, overlaps } = validation.value;
  if (
    base.value === null ||
    feed.value === null ||
    windows.some(
      (window) =>
        window.startError || window.endError || window.price.value === null,
    ) ||
    overlaps.size
  ) {
    showErrors.value = true;
    await focusFirstError();
    return;
  }
  pendingAction.value = "saving";
  pending.value = true;
  const sourceFingerprint = tariffFingerprint(sourceAttributes.value);
  try {
    const draft = {
      revision: profile.value.revision,
      base_price_ct_kwh: base.value,
      feed_in_price_ct_kwh: feed.value,
      windows: draftWindows.value.map((window, index) => ({
        start: window.start.length === 5 ? `${window.start}:00` : window.start,
        end: window.end.length === 5 ? `${window.end}:00` : window.end,
        price_ct_kwh: windows[index].price.value!,
      })),
    };
    const result = props.compact
      ? await dashboard.configureTariff({
          revision: draft.revision,
          tariff_type: "time_of_use",
          profile: {
            base_price_ct_kwh: draft.base_price_ct_kwh,
            feed_in_price_ct_kwh: draft.feed_in_price_ct_kwh,
            windows: draft.windows,
            pv_sensor: pvSensor.value,
          },
        })
      : await dashboard.saveTariff(draft);
    if (disposed) return;
    savedProfile.value = result;
    savedSourceFingerprint.value = sourceFingerprint;
    clearConfirmedProfile();
    cancel();
    saved.value = true;
    emit("saved");
  } catch (cause) {
    reportError(cause);
  } finally {
    pending.value = false;
    if (pvError.value) await focusFirstError();
  }
}
watch(connectionAvailable, (connected) => {
  if (!connected && editing.value) error.value = "disconnected";
  else if (connected && error.value === "disconnected") error.value = null;
});
watch(tariffVisible, (visible) => {
  if (!visible && dashboard?.ready.value) cancel();
});
</script>

<template>
  <section
    v-if="tariffVisible"
    class="tariff-plan"
    :class="{ 'tariff-plan--compact': compact, 'sax-card': !compact }"
    :aria-labelledby="`${id}-tariff`"
  >
    <header class="tariff-plan__header">
      <h2 class="card-heading" :id="`${id}-tariff`">
        <DashboardIcon name="tariff" badge />{{ text.tariff }}
      </h2>
      <EditorActions>
        <button
          ref="editButton"
          type="button"
          :disabled="
            blocked || pending || !connectionAvailable || (editing && conflict)
          "
          :aria-expanded="editing"
          :aria-controls="`${id}-editor`"
          @click="editing ? save() : openEditor()"
        >
          {{ pending ? text[pendingAction] : editing ? text.save : text.edit }}
        </button>
        <button
          v-if="editing"
          type="button"
          :disabled="pending"
          @click="cancel"
        >
          {{ text.cancel }}
        </button>
      </EditorActions>
    </header>
    <p v-if="pending" role="status">
      {{ text[pendingAction] }}
    </p>
    <p v-if="!editing && !compact" class="tariff-plan__introduction">
      {{ text.introduction }}
    </p>
    <div v-if="compact && !editing" class="tariff-plan__compact-summary">
      <ul v-if="windows.length" class="tariff-plan__periods">
        <li v-for="(window, index) in windows" :key="index">
          <span
            >{{ text.everyDay }} {{ clock(window.start) }} –
            {{ clock(window.end)
            }}<span v-if="duration(window)"> ({{ duration(window) }})</span
            ><span v-if="window.end < window.start">
              ({{ text.overnightLabel }})</span
            ></span
          >
          <span class="tariff-plan__period-price"
            ><span v-if="isLow(window)" class="tariff-plan__badge">{{
              lowBadge
            }}</span
            ><strong
              v-if="isActive(window) && inSpotlight(window.price_eur_kwh)"
              class="tariff-plan__current"
              >{{ text.now }}</strong
            >
            <strong v-else>{{ tariffPrice(window.price_eur_kwh) }}</strong>
            <small
              v-if="
                showStoragePrices &&
                !(isActive(window) && inSpotlight(window.price_eur_kwh))
              "
              >{{ text.stored }}:
              {{
                storagePrice(
                  windowStorage(window.price_eur_kwh)?.stored_ct_kwh,
                )
              }}<template
                v-if="
                  storage.restricted.value &&
                  windowStorage(window.price_eur_kwh)?.profitable === false
                "
              >
                · {{ text.skipped }}</template
              ></small
            ></span
          >
        </li>
      </ul>
      <p v-else>{{ text.noWindows }}</p>
      <div v-if="!standardPrice" class="tariff-plan__base-row">
        <span
          >{{ text.base }}<small>{{ text.remaining }}</small></span
        >
        <span class="tariff-plan__period-price"
          ><span v-if="baseLow" class="tariff-plan__badge">{{ text.low }}</span
          ><strong>{{ tariffPrice(attributes.base_price_eur_kwh) }}</strong
          ><small v-if="showStoragePrices"
            >{{ text.stored }}:
            {{
              storagePrice(
                windowStorage(attributes.base_price_eur_kwh)?.stored_ct_kwh,
              )
            }}</small
          ></span
        >
      </div>
      <p
        v-if="
          hasPrice && tariffMetadataMatches && attributes.next_price_change_at
        "
        class="tariff-plan__next"
      >
        {{ text.next }} · {{ timestamp(attributes.next_price_change_at) }}
      </p>
      <p v-if="!hasPrice && typeof reason === 'string' && reason">
        {{ text.technicalReason }}: {{ reason }}
      </p>
      <p v-if="fixedTimeEnabled" class="tariff-plan__impact">
        {{ text.fixedTimeImpact }}
      </p>
      <p v-else-if="storage.status.value" class="tariff-plan__period-status">
        {{ storage.status.value }}
      </p>
      <p
        v-else-if="allLowTariffsEnabled && !fixedTimeEnabled"
        class="tariff-plan__period-status"
      >
        {{ allLowTariffsStatus }}
      </p>
      <p
        v-else-if="!fixedTimeEnabled && lowTariffAvailable"
        class="tariff-plan__period-status"
      >
        <template v-if="lowTariffActive"
          >{{ text.lowUntil }} {{ lowTariffUntil }}.</template
        ><template v-else>{{ text.notLow }}</template>
      </p>
      <p
        v-else-if="
          !fixedTimeEnabled && (savedProfile || !tariffMetadataMatches)
        "
        class="tariff-plan__pending-status"
      >
        {{ text.awaitingTariff }}
      </p>
      <p v-else-if="!fixedTimeEnabled" class="tariff-plan__low-unavailable">
        {{ text.noLowTariff }}
      </p>
    </div>
    <p v-if="saved" role="status">{{ text.saved }}</p>
    <p
      v-if="errorMessage && !(pvError && compact && editing)"
      :id="`${id}-error`"
      role="alert"
      class="tariff-plan__error"
    >
      {{ errorMessage }}
    </p>
    <form
      v-if="editing"
      :id="`${id}-editor`"
      ref="editor"
      class="tariff-plan__editor"
      :aria-busy="pending"
      novalidate
      @submit.prevent="save"
    >
      <p v-if="profile?.base_price_ct_kwh === null">{{ text.first }}</p>
      <fieldset :disabled="pending || !connectionAvailable">
        <p class="tariff-plan__hint">{{ text.gross }}</p>
        <div class="tariff-plan__step">
          <h3>{{ text.baseSection }}</h3>
          <TariffEditorField
            v-model="baseInput"
            name="base_price"
            :label="`${text.base} (ct/kWh)`"
            :hint="text.baseHint"
            :error="errors?.base.error"
          />
        </div>
        <div class="tariff-plan__step">
          <h3>{{ text.windowsSection }}</h3>
          <p class="tariff-plan__hint">{{ text.windowsHint }}</p>
          <p :id="`${id}-time-hint`" class="tariff-plan__hint">
            {{ text.timeHint }}
          </p>
          <p v-if="!draftWindows.length" class="tariff-plan__empty">
            {{ text.noWindows }}
          </p>
          <div
            v-for="(window, index) in draftWindows"
            :key="window.key"
            class="tariff-plan__window"
          >
            <span class="tariff-plan__window-name"
              >{{ text.window }} {{ index + 1 }}</span
            >
            <span
              v-if="
                errors?.overlaps.size && index === Math.min(...errors.overlaps)
              "
              :id="`${id}-overlap`"
              class="tariff-plan__error tariff-plan__overlap"
              role="alert"
            >
              {{ text.overlap }}
            </span>
            <TariffEditorField
              v-for="field in ['start', 'end'] as const"
              :key="field"
              v-model="window[field]"
              :name="`window_${window.key}_${field}`"
              :window-label="`${text.window} ${index + 1}`"
              :label="field === 'start' ? text.from : text.to"
              :time-hint-id="`${id}-time-hint`"
              :error="
                errors?.windows[index][
                  field === 'start' ? 'startError' : 'endError'
                ]
              "
              :overlap-id="
                errors?.overlaps.has(index) ? `${id}-overlap` : undefined
              "
            />
            <TariffEditorField
              v-model="window.price"
              :name="`window_${window.key}_price`"
              :window-label="`${text.window} ${index + 1}`"
              :label="`${text.price} (ct/kWh)`"
              :error="errors?.windows[index].price.error"
            />
            <button
              type="button"
              class="tariff-plan__remove"
              :aria-label="`${text.window} ${index + 1}: ${text.remove}`"
              @click="removeWindow(index)"
            >
              {{ text.remove }}
            </button>
          </div>
          <button
            v-if="draftWindows.length < 8"
            type="button"
            class="tariff-plan__add"
            @click="addWindow"
          >
            {{ text.add }}
          </button>
          <p v-if="draftWindows.length" class="tariff-plan__hint">
            {{ text.overnight }}
          </p>
        </div>
        <div class="tariff-plan__step">
          <h3>{{ text.feedSection }}</h3>
          <TariffEditorField
            v-model="feedInput"
            name="feed_in_price"
            :label="`${text.feed} (ct/kWh)`"
            :hint="text.feedHint"
            :error="errors?.feed.error"
          />
        </div>
        <details
          v-if="compact && !profile?.internal_pv"
          class="tariff-plan__details tariff-plan__pv-details"
          :open="bridgeEnabled"
        >
          <summary>{{ text.pvDetails }}</summary>
          <p class="tariff-plan__hint">{{ text.pvHint }}</p>
          <SensorPicker
            v-model="pvSensor"
            :hass="hass"
            :label="bridgeEnabled ? text.pvRequired : text.pv"
            :invalid="pvError"
            :described-by="pvError ? `${id}-error` : undefined"
            @update:model-value="pvError && (error = null)"
          />
          <p
            v-if="pvError"
            :id="`${id}-error`"
            class="tariff-plan__error"
            role="alert"
          >
            {{ errorMessage }}
          </p>
        </details>
        <div class="tariff-plan__impact">
          <strong>{{ text.impact }}</strong>
          <p>{{ specialChargingRule ?? text.impactHint }}</p>
          <p>{{ text.saveHint }}</p>
        </div>
      </fieldset>
      <div class="tariff-plan__actions">
        <EditorActions>
          <button
            type="submit"
            class="tariff-plan__save"
            :disabled="pending || !connectionAvailable || conflict"
          >
            {{ pending ? text[pendingAction] : text.save }}
          </button>
          <button type="button" :disabled="pending" @click="cancel">
            {{ text.cancel }}
          </button></EditorActions
        >
        <button
          v-if="conflict"
          type="button"
          :disabled="pending || !connectionAvailable"
          @click="openEditor"
        >
          {{ text.reload }}
        </button>
      </div>
    </form>
    <div
      v-if="!editing && !compact && !savedProfile"
      class="tariff-plan__overview"
    >
      <p class="tariff-plan__current-price">
        <span>{{ text.currentPrice }}</span
        ><strong>{{ hasPrice ? currentPrice : text.unavailable }}</strong>
      </p>
      <p
        v-if="allLowTariffsEnabled && !fixedTimeEnabled"
        class="tariff-plan__period-status"
      >
        {{ allLowTariffsStatus }}
      </p>
      <p
        v-else-if="!fixedTimeEnabled && lowTariffAvailable"
        class="tariff-plan__low-status"
      >
        <strong>{{ text.lowTariffPrice }}:</strong>
        {{ tariffPrice(attributes.low_tariff_price_eur_kwh) }}.
        <template v-if="lowTariffActive">
          {{ text.lowUntil }} {{ lowTariffUntil }}.
        </template>
        <template v-else>{{ text.notLow }}</template>
      </p>
      <p v-else-if="!fixedTimeEnabled" class="tariff-plan__low-unavailable">
        {{ text.noLowTariff }}
      </p>
    </div>
    <p
      v-if="
        !editing &&
        !compact &&
        hasPrice &&
        attributes.next_price_change_at &&
        !savedProfile
      "
    >
      <strong>{{ text.next }}:</strong>
      {{ timestamp(attributes.next_price_change_at) }}
    </p>
    <details
      v-if="!editing && !compact"
      class="tariff-plan__details tariff-plan__all-prices"
    >
      <summary>{{ text.allPrices }}</summary>
      <div
        class="tariff-plan__scroll"
        tabindex="0"
        role="region"
        :aria-label="text.allPrices"
      >
        <table class="tariff-plan__table">
          <thead>
            <tr>
              <th scope="col">{{ text.status }}</th>
              <th scope="col">{{ text.from }}</th>
              <th scope="col">{{ text.to }}</th>
              <th scope="col">{{ text.price }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(window, index) in windows"
              :key="index"
              :class="{
                'tariff-plan__current': isActive(window),
                'tariff-plan__low': isLow(window),
              }"
            >
              <td>{{ status(isActive(window), isLow(window)) }}</td>
              <td>{{ clock(window.start) }}</td>
              <td>{{ clock(window.end) }}</td>
              <td>{{ tariffPrice(window.price_eur_kwh) }}</td>
            </tr>
            <tr
              :class="{
                'tariff-plan__current': baseActive,
                'tariff-plan__low': baseLow,
              }"
            >
              <td>{{ status(baseActive, baseLow) }}</td>
              <td colspan="2">{{ text.base }}</td>
              <td>{{ tariffPrice(attributes.base_price_eur_kwh) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>{{ text.feed }}:</strong>
        {{ tariffPrice(attributes.feed_in_price_eur_kwh) }}
      </p>
      <p v-if="!hasPrice && !savedProfile">
        {{ text.noPrice
        }}<span v-if="typeof reason === 'string' && reason">
          {{ text.technicalReason }}: {{ reason }}</span
        >
      </p>
    </details>
    <details class="tariff-plan__details">
      <summary>{{ text.details }}</summary>
      <p>{{ specialChargingRule ?? text.rule }}</p>
      <p>{{ text.configure }}</p>
    </details>
  </section>
</template>

<style>
.tariff-plan {
  min-width: 0;
  padding: 24px;
  color: var(--primary-text-color, #212121);
}
.tariff-plan h2 {
  margin: 0 0 20px;
  font-size: 18px;
  font-weight: 500;
  line-height: 1.5;
}
.tariff-plan__introduction {
  color: var(--secondary-text-color, #666);
  margin: 0 0 16px;
}
.tariff-plan__compact-summary {
  margin: 0;
}
.tariff-plan__periods {
  list-style: none;
  padding: 0;
  margin: 12px 0;
}
.tariff-plan__periods li {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  border-top: 1px solid var(--divider-color, #e0e0e0);
  padding: 10px 0;
  line-height: 1.5;
}
.tariff-plan__period-price {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.tariff-plan__badge {
  display: inline-block;
  margin-inline-start: 8px;
  padding: 2px 7px;
  border: 1px solid var(--success-color, #43a047);
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
}
.tariff-plan__periods strong {
  white-space: nowrap;
}
.tariff-plan__step {
  margin: 20px 0;
}
.tariff-plan__step h3 {
  margin: 0 0 10px;
  font-size: 15px;
  line-height: 1.5;
}
.tariff-plan__step > .tariff-plan__field {
  max-width: 460px;
}
.tariff-plan__step > .tariff-plan__field input {
  max-width: 240px;
}
.tariff-plan__step .tariff-plan__hint {
  margin-top: 0;
}
.tariff-plan__impact {
  margin: 16px 0;
  padding: 14px;
  border-radius: 8px;
  background: var(--secondary-background-color, #f5f5f5);
  font-size: 14px;
  line-height: 1.6;
}
.tariff-plan__impact p {
  margin: 6px 0;
}
.tariff-plan__empty {
  color: var(--secondary-text-color, #666);
  font-size: 14px;
}
.tariff-plan__overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 12px;
}
.tariff-plan__overview > p {
  margin: 0;
}
.tariff-plan__current-price {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  background: var(--secondary-background-color, #f5f5f5);
  border-radius: 8px;
}
.tariff-plan__current-price > span {
  font-size: 14px;
  color: var(--secondary-text-color, #666);
}
.tariff-plan__current-price > strong {
  font-size: 26px;
  font-variant-numeric: tabular-nums;
}
.tariff-plan__low-status {
  font-size: 14px;
  padding: 12px 0;
}
.tariff-plan__low-unavailable {
  font-size: 14px;
  border-inline-start: 3px solid var(--warning-color, #ff9800);
  padding-inline-start: 12px;
}
.tariff-plan p {
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.tariff-plan p:last-child {
  margin-bottom: 0;
}
.tariff-plan__scroll {
  overflow-x: auto;
}
.tariff-plan__table {
  border-collapse: collapse;
  width: 100%;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
}
.tariff-plan__table th,
.tariff-plan__table td {
  padding: 10px 8px;
  text-align: left;
  white-space: nowrap;
  border-bottom: 1px solid var(--divider-color, #e0e0e0);
}
.tariff-plan__table th:last-child,
.tariff-plan__table td:last-child {
  text-align: right;
}
.tariff-plan__current {
  font-weight: 600;
  background: var(
    --secondary-background-color,
    color-mix(in srgb, currentColor 8%, transparent)
  );
}
.tariff-plan__header {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.tariff-plan__header h2 {
  margin: 0;
}
.tariff-plan button {
  font: inherit;
  cursor: pointer;
  min-height: 44px;
  padding: 8px 12px;
  color: var(--primary-color, #03a9f4);
  background: transparent;
  border: 1px solid var(--divider-color, #e0e0e0);
  border-radius: 8px;
}
.tariff-plan button:disabled {
  cursor: default;
  opacity: 0.5;
}
.tariff-plan button:focus-visible,
.tariff-plan input:focus-visible,
.tariff-plan summary:focus-visible,
.tariff-plan__scroll:focus-visible {
  outline: 2px solid var(--primary-color, #03a9f4);
  outline-offset: 2px;
}
.tariff-plan__editor {
  margin-bottom: 16px;
}
.tariff-plan__editor fieldset {
  min-width: 0;
  border: 0;
  padding: 0;
  margin: 0;
}
.tariff-plan__field {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
}
.tariff-plan__editor input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 44px;
  border: 1px solid var(--divider-color, #bbb);
  border-radius: 6px;
  padding: 10px;
  font: inherit;
  font-variant-numeric: tabular-nums;
  color: var(--primary-text-color, #212121);
  background: var(--card-background-color, #fff);
}
.tariff-plan__editor small,
.tariff-plan__hint {
  font-size: 13px;
  color: var(--secondary-text-color, #666);
}
.tariff-plan__window {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--divider-color, #e0e0e0);
}
.tariff-plan__overlap {
  grid-column: 1 / -1;
}
.tariff-plan__window-name {
  grid-column: 1 / -1;
  font-weight: 600;
  font-size: 14px;
}
.tariff-plan__window .tariff-plan__field:last-of-type {
  grid-column: 1;
}
.tariff-plan__remove {
  align-self: end;
  justify-self: end;
}
.tariff-plan__add {
  margin-top: 16px;
}
.tariff-plan__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tariff-plan__error {
  color: var(
    --error-color,
    color-mix(in srgb, #db4437 70%, var(--primary-text-color, #212121))
  );
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.tariff-plan__details {
  margin-top: 14px;
  font-size: 14px;
}
.tariff-plan__details summary {
  cursor: pointer;
  color: var(--secondary-text-color, #666);
  padding: 12px 0;
  min-height: 44px;
  box-sizing: border-box;
  line-height: 1.5;
}
@media (max-width: 400px) {
  .tariff-plan__window {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 600px) {
  .tariff-plan {
    padding: 20px;
  }
}
@container sax-content (min-width: 860px) {
  .tariff-plan {
    padding: 18px;
  }
  .tariff-plan h2 {
    margin-bottom: 12px;
    font-size: 16px;
  }
  .tariff-plan p {
    margin-top: 10px;
    line-height: 1.5;
  }
  .tariff-plan__table th,
  .tariff-plan__table td {
    padding: 7px 8px;
  }
}

.tariff-plan.tariff-plan--compact {
  padding: 0;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  background: transparent;
}
.tariff-plan--compact .tariff-plan__header {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--divider-color, #ddd);
  margin-bottom: 14px;
}
.tariff-plan--compact .tariff-plan__header h2 {
  margin: 0;
  font-size: 18px;
}
.tariff-plan--compact .tariff-plan__header button {
  flex-shrink: 0;
}
.tariff-plan--compact .tariff-plan__low-status {
  margin: 0;
  padding: 0;
  text-align: right;
}
.tariff-plan__low-status > span {
  display: block;
  color: var(--secondary-text-color, #666);
}
.tariff-plan__low-status > strong {
  display: block;
  font-size: 20px;
  font-weight: 500;
}
.tariff-plan__base-row,
.tariff-plan__feed-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: 10px 0;
  border-top: 1px solid var(--divider-color, #ddd);
}
.tariff-plan__base-row small {
  display: block;
  color: var(--secondary-text-color, #666);
  font-size: 13px;
}
.tariff-plan__feed-row > span {
  color: var(--secondary-text-color, #666);
}
.tariff-plan__feed-row strong {
  font-weight: 500;
  white-space: nowrap;
}
.tariff-plan--compact .tariff-plan__periods {
  margin: 0;
}
.tariff-plan--compact .tariff-plan__period-status {
  font-size: 13px;
  color: var(--secondary-text-color, #666);
}
.tariff-plan--compact .tariff-plan__impact {
  margin: 10px 0 0;
  padding: 8px 10px;
}
.tariff-plan--compact > .tariff-plan__details {
  margin-top: 8px;
  border-top: 1px solid var(--divider-color, #ddd);
}
</style>
