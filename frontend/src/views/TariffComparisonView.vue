<script setup lang="ts">
import DashboardIcon from "../components/DashboardIcon.vue";
import { computed, nextTick, ref, useId, watch } from "vue";
import type { Language } from "../tabs";
import type { HomeAssistant } from "../types";
import TariffComparisonCostChart from "../components/TariffComparisonCostChart.vue";
import TariffComparisonField from "../components/TariffComparisonField.vue";
import TariffComparisonPrintReport from "../components/TariffComparisonPrintReport.vue";
import printStyles from "../tariff-comparison-print.css?inline";
import {
  calculateTariffComparison,
  validateAnnualConsumption,
  type ComparisonTariffError,
  type ComparisonTariffWindowInput,
} from "../tariff-comparison";
import {
  MAX_COMPARISON_TARIFFS,
  useTariffComparisonStorage,
  type SavedComparison,
  type SavedComparisonTariff,
} from "../tariff-comparison-storage";

const props = defineProps<{
  language: Language;
  hass?: HomeAssistant;
  storageScope?: string;
}>();

const messages = {
  de: {
    annualConsumption: "Jahresverbrauch (kWh)",
    addTariff: "Tarif hinzufügen",
    tariffLimit: (limit: number) => `Maximal ${limit} Tarife pro Vergleich.`,
    storage: {
      loading: "Gespeicherte Tarife werden geladen …",
      pending: "Änderungen werden gespeichert …",
      saving: "Änderungen werden gespeichert …",
      saved: "Auf Home Assistant gespeichert.",
      offline: "Offline. Dein Entwurf bleibt geöffnet.",
      loadError: "Der Tarifvergleich konnte nicht geladen werden.",
      saveError: "Der Tarifvergleich konnte nicht gespeichert werden.",
      conflict:
        "Auf Home Assistant wurde ein anderer Stand gespeichert. Wähle, welchen Stand du verwenden möchtest.",
    },
    retry: "Erneut versuchen",
    keepDraft: "Eigenen Entwurf speichern",
    loadStored: "Gespeicherte Tarife laden",
    reset: "Zurücksetzen",
    tariff: "Tarif",
    name: "Tarifname",
    type: "Tarifart",
    fixed: "Fixpreis",
    timeOfUse: "Zeitvariabel",
    price: "Arbeitspreis (ct/kWh)",
    standardPrice: "Standardpreis (ct/kWh)",
    baseFee: "Grundgebühr (€)",
    baseFeePeriod: "Zeitraum der Grundgebühr",
    monthly: "Pro Monat",
    yearly: "Pro Jahr",
    bonus: "Einmaliger Bonus (€)",
    removeTariff: "Tarif entfernen",
    pricesHint:
      "Preise inklusive Steuern eingeben. Zahlen ohne Tausendertrennzeichen eingeben.",
    windowsHint:
      "Die Zeitfenster gelten täglich. Gib eine Uhrzeit wie 22, 2230 oder 22:30 ein. Die Anteile beziehen sich auf den Jahresverbrauch. Für den übrigen Verbrauch gilt der Standardpreis.",
    window: "Zeitfenster",
    addWindow: "Zeitfenster hinzufügen",
    copyWindow: "Zeitfenster kopieren",
    copy: "Kopieren",
    removeWindow: "Zeitfenster entfernen",
    remove: "Entfernen",
    start: "Beginn",
    end: "Ende",
    share: "Anteil (%)",
    comparison: "Jahreskosten im Vergleich",
    costChart: "Kostenverlauf",
    exportPdf: "Als PDF exportieren",
    preparingPdf: "Druckansicht wird vorbereitet …",
    printTitle: "SAX Power – Tarifvergleich",
    printAction: "Drucken oder als PDF speichern",
    popupBlocked: "Erlaube Pop-ups für Home Assistant und versuche es erneut.",
    printFailed: "Die Druckansicht konnte nicht geöffnet werden.",
    noValidTariffs:
      "Vervollständige einen Tarif, um seinen Kostenverlauf zu sehen.",
    costItem: "Kostenpunkt",
    standardShare: "Verbrauch zum Standardpreis",
    annualEnergyCost: "Verbrauchskosten pro Jahr",
    annualBaseFee: "Grundgebühr pro Jahr",
    firstYearBonus: "Bonus im ersten Jahr",
    firstYearCost: "Kosten im ersten Jahr",
    annualCost: "Kosten pro Folgejahr",
    incomplete: "Eingaben prüfen",
    noTariffs:
      "Gib den Jahresverbrauch ohne Tausendertrennzeichen ein (z. B. 3500) und füge einen Tarif hinzu.",
    errors: {
      required: "Bitte fülle dieses Feld aus.",
      invalidNumber: "Bitte gib eine gültige Zahl ein.",
      negative: "Der Wert muss mindestens 0 sein.",
      outOfRange: "Der Wert ist zu groß.",
      invalidTime: "Bitte gib eine gültige Uhrzeit ein, z. B. 22 oder 22:30.",
      sameTime: "Beginn und Ende müssen unterschiedlich sein.",
      overlap: "Dieses Zeitfenster überschneidet sich mit einem anderen.",
      shareTooHigh: "Der Verbrauchsanteil darf höchstens 100 % betragen.",
      totalShareTooHigh:
        "Die Verbrauchsanteile aller Zeitfenster dürfen zusammen höchstens 100 % betragen.",
      missingWindow: "Füge mindestens ein Zeitfenster hinzu.",
    },
  },
  en: {
    annualConsumption: "Annual consumption (kWh)",
    addTariff: "Add tariff",
    tariffLimit: (limit: number) => `Up to ${limit} tariffs per comparison.`,
    storage: {
      loading: "Loading saved tariffs …",
      pending: "Saving changes …",
      saving: "Saving changes …",
      saved: "Saved to Home Assistant.",
      offline: "Offline. Your draft stays open.",
      loadError: "The tariff comparison could not be loaded.",
      saveError: "The tariff comparison could not be saved.",
      conflict:
        "A different version was saved to Home Assistant. Choose which version to use.",
    },
    retry: "Try again",
    keepDraft: "Save my draft",
    loadStored: "Load saved tariffs",
    reset: "Reset",
    tariff: "Tariff",
    name: "Tariff name",
    type: "Tariff type",
    fixed: "Fixed price",
    timeOfUse: "Time of use",
    price: "Unit price (ct/kWh)",
    standardPrice: "Standard price (ct/kWh)",
    baseFee: "Standing charge (€)",
    baseFeePeriod: "Standing charge period",
    monthly: "Per month",
    yearly: "Per year",
    bonus: "One-time bonus (€)",
    removeTariff: "Remove tariff",
    pricesHint:
      "Enter prices including taxes and numbers without thousands separators.",
    windowsHint:
      "Time windows apply every day. Enter times such as 22, 2230 or 22:30. Each share is a percentage of annual consumption. Remaining consumption is billed at the standard price.",
    window: "Time window",
    addWindow: "Add time window",
    copyWindow: "Copy time window",
    copy: "Copy",
    removeWindow: "Remove time window",
    remove: "Remove",
    start: "Start",
    end: "End",
    share: "Share (%)",
    comparison: "Annual cost comparison",
    costChart: "Cost trends",
    exportPdf: "Export as PDF",
    preparingPdf: "Preparing print view …",
    printTitle: "SAX Power – Tariff comparison",
    printAction: "Print or save as PDF",
    popupBlocked: "Allow pop-ups for Home Assistant and try again.",
    printFailed: "The print view could not be opened.",
    noValidTariffs:
      "Complete a tariff to see how its costs change with consumption.",
    costItem: "Cost item",
    standardShare: "Consumption at standard price",
    annualEnergyCost: "Annual energy cost",
    annualBaseFee: "Annual standing charge",
    firstYearBonus: "First-year bonus",
    firstYearCost: "First-year cost",
    annualCost: "Cost per subsequent year",
    incomplete: "Check inputs",
    noTariffs:
      "Enter annual consumption without thousands separators (e.g. 3500) and add a tariff.",
    errors: {
      required: "Fill in this field.",
      invalidNumber: "Enter a valid number.",
      negative: "The value must be at least 0.",
      outOfRange: "The value is too large.",
      invalidTime: "Enter a valid time, e.g. 22 or 22:30.",
      sameTime: "Start and end times must differ.",
      overlap: "This time window overlaps another one.",
      shareTooHigh: "The share of consumption must be at most 100%.",
      totalShareTooHigh:
        "The shares of all time windows together must be at most 100%.",
      missingWindow: "Add at least one time window.",
    },
  },
} as const;

type WindowDraft = ComparisonTariffWindowInput & { id: string };
type TariffDraft = Omit<SavedComparisonTariff, "windows"> & {
  id: string;
  windows: WindowDraft[];
};

const text = computed(() => messages[props.language]);
const locale = computed(() => (props.language === "de" ? "de-DE" : "en-GB"));
const euro = computed(
  () =>
    new Intl.NumberFormat(locale.value, { style: "currency", currency: "EUR" }),
);
const percent = computed(
  () =>
    new Intl.NumberFormat(locale.value, {
      style: "percent",
      maximumFractionDigits: 6,
    }),
);
const id = `sax-compare-${useId()}`;
const view = ref<HTMLElement>();
const addButton = ref<HTMLButtonElement>();
let serial = 0;
let tariffNumber = 0;
const annualConsumption = ref("");
const drafts = ref<TariffDraft[]>([]);
const limitReached = computed(
  () => drafts.value.length >= MAX_COMPARISON_TARIFFS,
);
const showCostChart = ref(false);
const printContent = ref<HTMLElement>();
const preparingPdf = ref(false);
const exportError = ref<"popupBlocked" | "printFailed">();

function restoreDraft(saved: SavedComparison): void {
  tariffNumber = Math.max(0, ...saved.tariffs.map((tariff) => tariff.number));
  annualConsumption.value = saved.annualConsumption;
  drafts.value = saved.tariffs.map(({ windows, ...tariff }) => ({
    ...tariff,
    id: `${id}-tariff-${++serial}`,
    windows: windows.map((window) => ({
      ...window,
      id: `${id}-window-${++serial}`,
    })),
  }));
  showCostChart.value = false;
  exportError.value = undefined;
}

const storage = useTariffComparisonStorage(
  () => props.hass,
  props.storageScope,
  () => ({
    annualConsumption: annualConsumption.value,
    tariffs: drafts.value.map(({ id, windows, ...tariff }) => ({
      ...tariff,
      windows: windows.map(({ id, ...window }) => window),
    })),
  }),
  restoreDraft,
);
const storageStatus = storage.status;
const storageError = computed(() =>
  ["loadError", "saveError", "conflict"].includes(storageStatus.value),
);
watch([annualConsumption, drafts], storage.changed, {
  deep: true,
  flush: "sync",
});

const comparisons = computed(() =>
  drafts.value.map((tariff) => ({
    tariff,
    name: tariff.name.trim() || `${text.value.tariff} ${tariff.number}`,
    result: calculateTariffComparison(annualConsumption.value, tariff),
  })),
);
const validComparisons = computed(() =>
  comparisons.value.flatMap(({ tariff, name, result }) =>
    result.valid ? [{ id: tariff.id, tariff, name, result }] : [],
  ),
);
const chartTariffs = computed(() =>
  validComparisons.value.map(({ id, name, result }) => ({
    id,
    name,
    firstYearAtZero: result.firstYearAtZero,
    standardAtZero: result.standardAtZero,
    annualCostPerKwh: result.annualCostPerKwh,
    costAtConsumption: result.costAtConsumption,
  })),
);
const chartConsumption = computed(() =>
  Number(annualConsumption.value.replace(",", ".")),
);
const consumptionId = `${id}-consumption`;
const consumptionError = computed(() =>
  errorText(validateAnnualConsumption(annualConsumption.value)),
);
const rows = [
  "standardShare",
  "annualEnergyCost",
  "annualBaseFee",
  "firstYearBonus",
  "firstYearCost",
  "annualCost",
] as const;
const priceFields = ["price", "baseFee", "bonus"] as const;
const windowFields = ["start", "end", "price", "share"] as const;

function errorText(error?: ComparisonTariffError): string | undefined {
  return error ? text.value.errors[error] : undefined;
}

function focusField(field: string): void {
  void nextTick(() =>
    view.value?.querySelector<HTMLElement>(`#${field}`)?.focus(),
  );
}

function addTariff(): void {
  if (limitReached.value) return;
  const tariffId = `${id}-tariff-${++serial}`;
  drafts.value.push({
    id: tariffId,
    name: "",
    number: ++tariffNumber,
    type: "fixed",
    price: "",
    baseFee: "",
    baseFeePeriod: "monthly",
    bonus: "",
    windows: [],
  });
  focusField(`${tariffId}-name`);
}

function addWindow(
  tariff: TariffDraft,
  {
    index = tariff.windows.length,
    source,
    focus = true,
  }: { index?: number; source?: WindowDraft; focus?: boolean } = {},
): void {
  const windowId = `${id}-window-${++serial}`;
  tariff.windows.splice(index, 0, {
    id: windowId,
    start: "",
    end: "",
    price: source?.price ?? "",
    share: source?.share ?? "",
  });
  if (focus) focusField(`${windowId}-start`);
}

function changeType(tariff: TariffDraft): void {
  if (tariff.type === "time-of-use" && !tariff.windows.length) {
    addWindow(tariff, { focus: false });
  }
}

function removeTariff(tariff: TariffDraft): void {
  const index = drafts.value.indexOf(tariff);
  drafts.value.splice(index, 1);
  const nearby = drafts.value[index] ?? drafts.value[index - 1];
  if (nearby) focusField(`${nearby.id}-name`);
  else {
    showCostChart.value = false;
    exportError.value = undefined;
    addButton.value?.focus();
  }
}

function removeWindow(tariff: TariffDraft, index: number): void {
  tariff.windows.splice(index, 1);
  focusField(`${tariff.id}-add-window`);
}

function reset(): void {
  drafts.value = [];
  showCostChart.value = false;
  exportError.value = undefined;
  tariffNumber = 0;
  addButton.value?.focus();
}

async function exportPdf(): Promise<void> {
  if (preparingPdf.value || !validComparisons.value.length) return;
  exportError.value = undefined;
  const popup = window.open("", "_blank");
  if (!popup) {
    exportError.value = "popupBlocked";
    return;
  }
  preparingPdf.value = true;
  try {
    await nextTick();
    const report = printContent.value?.firstElementChild;
    if (popup.closed) return;
    if (!report) {
      exportError.value = "printFailed";
      popup.close();
      return;
    }

    const printDocument = popup.document;
    printDocument.title = text.value.printTitle;
    printDocument.documentElement.lang = props.language;
    const viewport = printDocument.createElement("meta");
    viewport.name = "viewport";
    viewport.content = "width=device-width, initial-scale=1";
    const style = printDocument.createElement("style");
    style.textContent = printStyles;
    printDocument.head.append(viewport, style);
    const print = printDocument.createElement("button");
    print.type = "button";
    print.className = "tariff-print-action";
    print.textContent = text.value.printAction;
    print.addEventListener("click", () => popup.print());
    printDocument.body.replaceChildren(
      print,
      printDocument.importNode(report, true),
    );
    popup.opener = null;
    popup.focus();
    popup.print();
  } catch {
    exportError.value = "printFailed";
    popup.close();
  } finally {
    preparingPdf.value = false;
  }
}
</script>

<template>
  <div ref="view" class="tariff-comparison-view">
    <div class="comparison-tools sax-card">
      <div class="toolbar">
        <TariffComparisonField
          :id="consumptionId"
          v-model="annualConsumption"
          class="consumption"
          :label="text.annualConsumption"
          :error="consumptionError"
        />
        <div class="actions">
          <button
            ref="addButton"
            type="button"
            class="primary"
            :disabled="limitReached"
            :aria-describedby="limitReached ? `${id}-limit` : undefined"
            @click="addTariff"
          >
            <DashboardIcon name="plus" />{{ text.addTariff }}
          </button>
          <button
            v-if="drafts.length"
            type="button"
            :aria-expanded="showCostChart"
            :aria-controls="`${id}-cost-chart`"
            :disabled="!showCostChart && !chartTariffs.length"
            @click="showCostChart = !showCostChart"
          >
            <DashboardIcon name="chart" />{{ text.costChart }}
          </button>
          <button
            v-if="drafts.length"
            type="button"
            :disabled="preparingPdf || !validComparisons.length"
            :aria-busy="preparingPdf"
            @click="exportPdf"
          >
            <DashboardIcon name="download" />{{
              preparingPdf ? text.preparingPdf : text.exportPdf
            }}
          </button>
          <button type="button" :disabled="!drafts.length" @click="reset">
            {{ text.reset }}
          </button>
        </div>
      </div>
      <p v-if="!drafts.length" class="hint">{{ text.noTariffs }}</p>
      <p v-else class="hint">{{ text.pricesHint }}</p>
      <p v-if="limitReached" :id="`${id}-limit`" class="hint" role="status">
        {{ text.tariffLimit(MAX_COMPARISON_TARIFFS) }}
      </p>
      <div
        v-if="storageStatus !== 'local' && storageStatus !== 'ready'"
        class="storage"
      >
        <p
          :class="storageError ? 'error' : 'hint'"
          :role="storageError ? 'alert' : 'status'"
        >
          {{ text.storage[storageStatus] }}
        </p>
        <div v-if="storageError" class="actions">
          <button type="button" @click="storage.retry">
            {{ storageStatus === "conflict" ? text.keepDraft : text.retry }}
          </button>
          <button
            v-if="storageStatus === 'conflict'"
            type="button"
            @click="storage.acceptStored"
          >
            {{ text.loadStored }}
          </button>
        </div>
      </div>
      <p v-if="exportError" class="error" role="alert">
        {{ text[exportError] }}
      </p>
    </div>
    <div v-if="preparingPdf" ref="printContent" hidden>
      <TariffComparisonPrintReport
        :language="language"
        :annual-consumption="chartConsumption"
        :tariffs="validComparisons"
        :incomplete-count="drafts.length - validComparisons.length"
      />
    </div>

    <div
      v-if="drafts.length"
      v-show="showCostChart"
      class="comparison-chart sax-card"
      :id="`${id}-cost-chart`"
    >
      <TariffComparisonCostChart
        v-if="showCostChart && chartTariffs.length"
        :language="language"
        :annual-consumption="chartConsumption"
        :tariffs="chartTariffs"
      />
      <p v-else-if="showCostChart" class="hint" role="status">
        {{ text.noValidTariffs }}
      </p>
    </div>

    <div v-if="drafts.length" class="tariffs">
      <article
        v-for="{ tariff, name, result } in comparisons"
        :key="tariff.id"
        class="tariff sax-card"
        :aria-labelledby="`${tariff.id}-heading`"
      >
        <div class="card-header">
          <h2 class="card-heading" :id="`${tariff.id}-heading`">
            <DashboardIcon name="tariff" badge />{{ name }}
          </h2>
          <button type="button" @click="removeTariff(tariff)">
            {{ text.removeTariff }}
          </button>
        </div>
        <div class="fields">
          <div class="field">
            <label :for="`${tariff.id}-name`">{{ text.name }}</label>
            <input :id="`${tariff.id}-name`" v-model="tariff.name" />
          </div>
          <div class="field">
            <label :for="`${tariff.id}-type`">{{ text.type }}</label>
            <select
              :id="`${tariff.id}-type`"
              v-model="tariff.type"
              @change="changeType(tariff)"
            >
              <option value="fixed">{{ text.fixed }}</option>
              <option value="time-of-use">{{ text.timeOfUse }}</option>
            </select>
          </div>
          <template v-for="field in priceFields" :key="field">
            <TariffComparisonField
              :id="`${tariff.id}-${field}`"
              v-model="tariff[field]"
              :label="
                field === 'price' && tariff.type === 'time-of-use'
                  ? text.standardPrice
                  : text[field]
              "
              :error="
                result.valid ? undefined : errorText(result.errors[field])
              "
            />
            <div v-if="field === 'baseFee'" class="field">
              <label :for="`${tariff.id}-base-fee-period`">{{
                text.baseFeePeriod
              }}</label>
              <select
                :id="`${tariff.id}-base-fee-period`"
                v-model="tariff.baseFeePeriod"
              >
                <option value="monthly">{{ text.monthly }}</option>
                <option value="yearly">{{ text.yearly }}</option>
              </select>
            </div>
          </template>
        </div>

        <template v-if="tariff.type === 'time-of-use'">
          <p class="hint">{{ text.windowsHint }}</p>
          <fieldset
            v-for="(window, index) in tariff.windows"
            :key="window.id"
            class="window"
          >
            <legend>{{ text.window }} {{ index + 1 }}</legend>
            <div class="window-row">
              <div class="fields window-fields">
                <TariffComparisonField
                  v-for="field in windowFields"
                  :id="`${window.id}-${field}`"
                  :key="field"
                  v-model="window[field]"
                  :label="text[field]"
                  :time="field === 'start' || field === 'end'"
                  :error="
                    result.valid
                      ? undefined
                      : errorText(result.errors.windowFields[index]?.[field])
                  "
                />
              </div>
              <div class="actions window-actions">
                <button
                  type="button"
                  :aria-label="text.copyWindow"
                  @click="
                    addWindow(tariff, { index: index + 1, source: window })
                  "
                >
                  {{ text.copy }}
                </button>
                <button
                  type="button"
                  :aria-label="text.removeWindow"
                  @click="removeWindow(tariff, index)"
                >
                  {{ text.remove }}
                </button>
              </div>
            </div>
          </fieldset>
          <p v-if="!result.valid && result.errors.windows" class="error">
            {{ text.errors[result.errors.windows] }}
          </p>
          <button
            :id="`${tariff.id}-add-window`"
            type="button"
            @click="addWindow(tariff)"
          >
            {{ text.addWindow }}
          </button>
        </template>
      </article>
    </div>

    <div
      v-if="drafts.length"
      class="comparison sax-card"
      role="region"
      :aria-labelledby="`${id}-results`"
      tabindex="0"
    >
      <table>
        <caption :id="`${id}-results`">
          <span class="card-heading"
            ><DashboardIcon name="balance" badge />{{ text.comparison }}</span
          >
        </caption>
        <thead>
          <tr>
            <th scope="col">{{ text.costItem }}</th>
            <th
              v-for="{ tariff, name, result } in comparisons"
              :key="tariff.id"
              scope="col"
            >
              {{ name }}
              <small v-if="!result.valid">{{ text.incomplete }}</small>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in rows"
            :key="row"
            :class="{ total: row === 'firstYearCost' || row === 'annualCost' }"
          >
            <th scope="row">{{ text[row] }}</th>
            <td v-for="{ tariff, result } in comparisons" :key="tariff.id">
              <template v-if="!result.valid">—</template>
              <template v-else-if="row === 'standardShare'">{{
                tariff.type === "fixed"
                  ? "—"
                  : percent.format(result.standardShare / 100)
              }}</template>
              <template v-else-if="row === 'firstYearBonus'">{{
                euro.format(result.bonus ? -result.bonus : 0)
              }}</template>
              <template v-else>{{ euro.format(result[row]) }}</template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.tariff-comparison-view {
  display: grid;
  gap: 16px;
  margin-top: 12px;
  grid-template-columns: minmax(0, 1fr);
}

.comparison-tools {
  display: grid;
  gap: 10px;
}
.comparison-tools,
.comparison-chart,
.comparison {
  padding: 16px;
}
.toolbar button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
}
.toolbar .dashboard-icon {
  width: 18px;
  height: 18px;
}
.storage {
  display: grid;
  gap: 4px;
}

.toolbar,
.actions,
.card-header {
  display: flex;
  align-items: start;
  flex-wrap: wrap;
  gap: 8px;
}

.toolbar {
  align-items: end;
  justify-content: space-between;
  gap: 12px;
}

.toolbar:has(:deep(.error)) {
  align-items: start;
}

.tariffs,
.fields {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
  align-items: start;
}

.fields {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.card-header {
  justify-content: space-between;
  align-items: center;
}

.card-header h2 {
  overflow-wrap: anywhere;
  margin: 0;
}

.tariff,
.window {
  display: grid;
  gap: 12px;
  min-width: 0;
  margin: 0;
}

.tariff {
  container: comparison-tariff / inline-size;
  padding: 16px;
}

.window {
  border: 1px solid var(--divider-color, #ddd);
  border-radius: 10px;
  padding: 2px 8px 8px;
}

.window-row {
  display: grid;
  gap: 6px;
}

.window-fields,
.window-actions {
  gap: 6px;
}

@supports (grid-template-rows: subgrid) {
  .window-fields > :deep(.field) {
    grid-template-rows: subgrid;
    grid-row: span 3;
  }
}

.window-fields :deep(input) {
  padding-inline: 6px;
}

.window-actions button {
  padding-inline: 8px;
}

.tariff button {
  justify-self: start;
}

.field {
  display: grid;
  min-width: 0;
  gap: 4px;
}

.field label,
:deep(.field label),
legend {
  font-weight: 500;
}

.consumption {
  flex: 0 1 220px;
}

input,
:deep(.field input),
select,
button {
  min-height: 44px;
  max-width: 100%;
  padding: 6px 10px;
  border: 1px solid var(--divider-color, #aaa);
  border-radius: 6px;
  color: inherit;
  background: var(--card-background-color, #fff);
  font: inherit;
}

input,
:deep(.field input),
select {
  width: 100%;
  min-width: 0;
  border-color: var(--input-idle-line-color, var(--secondary-text-color, #666));
}

button {
  cursor: pointer;
}

button.primary {
  border-color: var(--primary-color, #03a9f4);
  background: var(--primary-color, #03a9f4);
  color: var(--text-primary-color, #fff);
  font-weight: 600;
}

button:disabled {
  cursor: default;
  opacity: 0.6;
}

.hint,
.error,
:deep(.field .error) {
  margin: 0;
  line-height: 1.5;
}

.hint,
small {
  color: var(--secondary-text-color, #666);
}

.error,
:deep(.field .error) {
  color: var(--error-color, #a23a2d);
}

:deep(.field input[aria-invalid="true"]) {
  border-color: var(--error-color, #a23a2d);
}

.comparison {
  max-width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}

caption {
  padding: 0 0 8px;
  text-align: start;
  font-size: 18px;
  font-weight: 500;
}

th,
td {
  padding: 8px 12px;
  border-bottom: 1px solid var(--divider-color, #ddd);
  text-align: end;
}

th:first-child {
  min-width: 8rem;
  text-align: start;
}

thead th {
  min-width: 8rem;
}

td {
  white-space: nowrap;
}

small {
  display: block;
  font-weight: 400;
}

.total {
  background: var(--secondary-background-color, #f4f4f4);
  font-weight: 600;
}

@container comparison-tariff (min-width: 26rem) {
  .window-fields {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@container comparison-tariff (min-width: 35rem) {
  .window-row {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
  }
}

@container sax-content (max-width: 430px) {
  .fields:not(.window-fields) {
    grid-template-columns: minmax(0, 1fr);
  }

  th,
  td {
    padding-inline: 8px;
  }

  thead th {
    min-width: 5.5rem;
  }

  th:first-child {
    min-width: 8.5rem;
  }
}
</style>
