<script setup lang="ts">
import { computed, inject, ref, useId, watch } from "vue";
import ChargingNumberFields from "./ChargingNumberFields.vue";
import FixedTimeChargingInput from "./FixedTimeChargingInput.vue";
import { useFixedTimeCharging } from "../fixed-time-charging";
import { useChargingMonths } from "../charging-months";
import MonthSelection from "./MonthSelection.vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import { finiteValue } from "../savings";
import type { HomeAssistant, StorageCharging } from "../types";

const props = defineProps<{ editing: boolean; hass?: HomeAssistant }>();
const emit = defineEmits<{ apply: [] }>();
const numbers = ref<InstanceType<typeof ChargingNumberFields>>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const fixedTime = useFixedTimeCharging(dashboard);
const timeInput = ref<InstanceType<typeof FixedTimeChargingInput>>();
type Method = "fixed" | "bridge";
const methodDraft = ref<Method | "all_low_tariffs" | null>(null);
const defaultStorage: StorageCharging = {
  use_efficiency: false,
  efficiency_percent: 88,
  only_profitable: false,
};
const confirmedStorage = computed(() => {
  const saved = dashboard?.tariff.value?.storage_charging ?? defaultStorage;
  return !saved.use_efficiency && saved.only_profitable
    ? { ...saved, only_profitable: false }
    : saved;
});
const storageDraft = ref<StorageCharging>({ ...confirmedStorage.value });
const storageRevision = ref<string>();
const efficiencyInput = ref<HTMLInputElement>();
const invalidEfficiency = ref(false);
function resetStorage() {
  storageRevision.value = undefined;
  invalidEfficiency.value = false;
  storageDraft.value = { ...confirmedStorage.value };
}
watch(confirmedStorage, () => {
  if (storageRevision.value === undefined) resetStorage();
});
function editStorage() {
  storageRevision.value ??= dashboard?.tariff.value?.revision;
  invalidEfficiency.value = false;
}

function setUseEfficiency(event: Event) {
  const enabled = (event.target as HTMLInputElement).checked;
  storageDraft.value.use_efficiency = enabled;
  if (!enabled) storageDraft.value.only_profitable = false;
}

const pending = computed(
  () =>
    fixedTime.pending.value ||
    numbers.value?.pending ||
    bridge.value?.pending ||
    false,
);
const saving = computed(
  () => fixedTime.pending.value || numbers.value?.pending || false,
);
async function submit(): Promise<boolean> {
  if (saving.value) return false;
  if (storageRevision.value !== undefined) {
    const draft = { ...storageDraft.value };
    if (!(
      Number.isFinite(draft.efficiency_percent) &&
      draft.efficiency_percent >= 1 &&
      draft.efficiency_percent <= 100
    )) {
      if (draft.use_efficiency) {
        invalidEfficiency.value = true;
        efficiencyInput.value?.focus();
        return false;
      }
      draft.efficiency_percent = confirmedStorage.value.efficiency_percent;
    }
    if (
      editorMethod.value === "fixed_time" &&
      !fixedTime.validate(timeInput.value?.value())
    ) {
      timeInput.value?.focus();
      return false;
    }
    const settings = numbers.value?.prepare() ?? null;
    if (settings === null) return false;
    if (
      !(await fixedTime.configure(methodDraft.value ?? undefined, settings, {
        revision: storageRevision.value,
        storage_charging: draft,
      }))
    ) {
      if (fixedTime.error.value === "conflict")
        storageRevision.value = dashboard?.tariff.value?.revision;
      return false;
    }
    methodDraft.value = null;
    resetStorage();
    return true;
  }
  if (editorMethod.value === "all_low_tariffs") {
    if (!allLowTariffsAvailable.value) return false;
    const settings = numbers.value?.prepare() ?? null;
    if (settings === null) return false;
    if (selected.value !== "all_low_tariffs" || Object.keys(settings).length) {
      if (!(await fixedTime.configure("all_low_tariffs", settings)))
        return false;
    }
    methodDraft.value = null;
    return true;
  }
  if (editorMethod.value === "fixed_time") {
    if (!fixedTime.validate(timeInput.value?.value())) {
      timeInput.value?.focus();
      return false;
    }
    const settings = numbers.value?.prepare() ?? null;
    return settings !== null && fixedTime.submit(settings);
  }
  return (await numbers.value?.submit()) ?? true;
}
function reset(): boolean {
  if (saving.value || !fixedTime.reset() || numbers.value?.reset() === false)
    return false;
  methodDraft.value = null;
  resetStorage();
  return true;
}
defineExpose({
  submit,
  reset,
  pending: saving,
});
const german = computed(() => dashboard?.language.value === "de");
const feedbackId = `sax-tou-method-${useId()}`;
const visited = ref(props.editing);
watch(
  () => props.editing,
  (editing) => {
    if (editing) visited.value = true;
  },
);
const text = computed(() =>
  german.value
    ? {
        saved: "Ladeart",
        start: "Start nur unter",
        startAtZero: "Start bei",
        mode: "Ladeart",
        fixed: "Festes Netzladeziel",
        fixed_time: "Ab fester Uhrzeit",
        all_low_tariffs: "In allen Niedrigtarifen",
        bridge: "Nur Bedarf bis Solarstrom",
        target: "Netzladeziel",
        fixedTarget: "Netzladeziel (%)",
        bridgeTarget: "Maximales Netzladeziel (%)",
        minimumEnergy: "Mindestlademenge",
        noMinimum: "Keine",
        minimumHint: "0 kWh für reine Bedarfsladung oder mindestens 0,5 kWh.",
        socBuffer: "SOC-Puffer",
        bufferHint:
          "Akkustand, der bis zum PV-Start möglichst erhalten bleiben soll.",
        pvRequired: "PV-Prognose fehlt · unter „Preise & Zeiten“ ergänzen.",
        months: "Aktive Monate",
        allYear: "Ganzjährig",
        noMonths:
          "Keine ausgewählt · Automatische Netzladung ganzjährig inaktiv",
        unknownMonths: "Monatsauswahl nicht vollständig bekannt",
        threshold: "Ladestart unter (%)",
        maxSoc: "Max SOC",
        global: "Max SOC (%)",
        unavailable: "Ladeart nicht verfügbar.",
        valueUnavailable: "Nicht verfügbar",
        readonly: "Keine Berechtigung zum Ändern der Ladeart.",
        disconnected: "Keine Verbindung zu Home Assistant.",
        pending: "Ladeart wird übernommen …",
        failed:
          "Die Änderung ist fehlgeschlagen. Dein Entwurf bleibt erhalten.",
        conflict:
          "Der Tarif wurde inzwischen geändert. Dein Entwurf bleibt erhalten.",
      }
    : {
        saved: "Charging method",
        start: "Start only below",
        startAtZero: "Start at",
        mode: "Charging method",
        fixed: "Fixed grid charge target",
        fixed_time: "Start at a fixed time",
        all_low_tariffs: "In all low-tariff windows",
        bridge: "Only what is needed until solar power",
        target: "Grid charge target",
        fixedTarget: "Grid charge target (%)",
        bridgeTarget: "Maximum grid charge target (%)",
        minimumEnergy: "Minimum charging energy",
        noMinimum: "None",
        minimumHint:
          "Enter 0 kWh to charge according to need, or at least 0.5 kWh.",
        socBuffer: "SOC buffer",
        bufferHint: "Battery level to preserve until solar production starts.",
        pvRequired: "Solar forecast missing · add it under Prices & times.",
        months: "Active months",
        allYear: "All year",
        noMonths: "None selected · Automatic grid charging inactive all year",
        unknownMonths: "Month selection is not fully known",
        threshold: "Start threshold (%)",
        maxSoc: "Max SOC",
        global: "Max SOC (%)",
        unavailable: "Charging method unavailable.",
        valueUnavailable: "Unavailable",
        readonly: "You do not have permission to change the charging method.",
        disconnected: "Disconnected from Home Assistant.",
        pending: "Applying charging method …",
        failed: "The change failed. Your draft is preserved.",
        conflict: "The tariff has changed elsewhere. Your draft is preserved.",
      },
);
const bridge = computed(() =>
  dashboard?.entity("switch", "bridge_charge_enabled"),
);
const methods: Method[] = ["fixed", "bridge"];
const selected = computed<Method | "fixed_time" | "all_low_tariffs" | null>(
  () => {
    if (fixedTime.active.value && dashboard?.connected.value)
      return "fixed_time";
    if (
      dashboard?.connected.value &&
      dashboard.tariff.value?.all_low_tariffs_enabled === true
    )
      return "all_low_tariffs";
    if (!bridge.value?.available) return null;
    if (bridge.value.state?.state === "off") return "fixed";
    if (bridge.value.state?.state === "on") return "bridge";
    return null;
  },
);
const editorMethod = computed(
  () =>
    methodDraft.value ??
    (fixedTime.selected.value ? "fixed_time" : selected.value),
);
const allLowTariffsAvailable = computed(() => {
  const tariff = dashboard?.tariff.value;
  return (
    fixedTime.canConfigure.value &&
    tariff?.tariff_type === "time_of_use" &&
    tariff.base_price_ct_kwh != null &&
    tariff.feed_in_price_ct_kwh != null
  );
});
const blocked = computed(
  () => !bridge.value?.canControl || pending.value || selected.value === null,
);
const status = computed(() => {
  if (fixedTime.pending.value || bridge.value?.pending)
    return text.value.pending;
  if (!dashboard?.connected.value) return text.value.disconnected;
  if (!selected.value) return text.value.unavailable;
  if (!bridge.value?.metadata.can_control) return text.value.readonly;
  return "";
});
const target = computed(() =>
  dashboard?.entity("number", "timed_charge_max_soc"),
);
const threshold = computed(() =>
  dashboard?.entity("number", "timed_charge_min_soc"),
);
const globalLimit = computed(() => dashboard?.entity("number", "max_soc"));
const minimumEnergy = computed(() =>
  dashboard?.entity("number", "bridge_charge_min_energy_kwh"),
);
const socBuffer = computed(() =>
  dashboard?.entity("number", "bridge_charge_soc_buffer"),
);
const numberFields = computed(() => [
  ...(editorMethod.value === "fixed"
    ? [{ key: "timed_charge_min_soc", label: text.value.threshold }]
    : []),
  ...(editorMethod.value
    ? [
        {
          key: "timed_charge_max_soc",
          label:
            editorMethod.value !== "bridge"
              ? text.value.fixedTarget
              : text.value.bridgeTarget,
        },
      ]
    : []),
  { key: "max_soc", label: text.value.global },
  ...(editorMethod.value === "bridge"
    ? [
        {
          key: "bridge_charge_min_energy_kwh",
          label: `${text.value.minimumEnergy} (kWh)`,
          hint: text.value.minimumHint,
        },
        {
          key: "bridge_charge_soc_buffer",
          label: `${text.value.socBuffer} (%)`,
          hint: text.value.bufferHint,
        },
      ]
    : []),
]);
const targetLabel = computed(() =>
  selected.value === "bridge"
    ? text.value.bridgeTarget.replace(" (%)", "")
    : text.value.target,
);
const targetValue = computed(() =>
  target.value?.available
    ? target.value.displayValue
    : text.value.valueUnavailable,
);
const hasForecast = computed(
  () => !!dashboard?.tariff.value?.profiles?.time_of_use.pv_sensor,
);
const { monthKeys, monthSummary } = useChargingMonths(dashboard);
async function choose(method: Method): Promise<void> {
  if (blocked.value) return;
  if (storageRevision.value !== undefined) {
    if (fixedTime.reset()) methodDraft.value = method;
    return;
  }
  if (selected.value === method) {
    if (fixedTime.reset()) methodDraft.value = null;
    return;
  }
  if (selected.value === "all_low_tariffs") {
    if (await fixedTime.configure(method)) methodDraft.value = null;
  } else {
    methodDraft.value = null;
    await fixedTime.leave(method, () =>
      dashboard!.perform(
        "switch",
        "bridge_charge_enabled",
        method === "bridge",
      ),
    );
  }
}
function chooseFixedTime(): void {
  if (blocked.value || !fixedTime.canConfigure.value) return;
  methodDraft.value = null;
  fixedTime.choose();
}
function chooseAllLowTariffs(): void {
  if (!blocked.value && allLowTariffsAvailable.value && fixedTime.reset())
    methodDraft.value = "all_low_tariffs";
}
</script>

<template>
  <div class="tou-charging-settings">
    <fieldset
      v-if="editing"
      class="tou-storage-settings"
      :disabled="!fixedTime.canConfigure.value || pending"
      @input="editStorage"
      @change="editStorage"
    >
      <legend>{{ german ? "Speicherverluste" : "Storage losses" }}</legend>
      <label
        ><input
          type="checkbox"
          :checked="storageDraft.use_efficiency"
          @change="setUseEfficiency"
        />{{
          german
            ? "Speicherwirkungsgrad berücksichtigen"
            : "Use storage efficiency"
        }}</label
      >
      <label v-if="storageDraft.use_efficiency"
        >{{
          german ? "Wirkungsgrad des Speichers (%)" : "Storage efficiency (%)"
        }}
        <input
          type="number"
          ref="efficiencyInput"
          v-model.number="storageDraft.efficiency_percent"
          min="1"
          max="100"
          step="any"
          :aria-invalid="invalidEfficiency || undefined"
          @keydown.enter.prevent="emit('apply')"
        />
      </label>
      <p v-if="invalidEfficiency" role="alert">
        {{
          german
            ? "Bitte einen Wirkungsgrad zwischen 1 und 100 % eingeben."
            : "Enter an efficiency between 1 and 100%."
        }}
      </p>
      <label
        ><input
          type="checkbox"
          :disabled="!storageDraft.use_efficiency"
          v-model="storageDraft.only_profitable"
        />{{ german ? "Nur wenn rentabel" : "Only when profitable" }}</label
      >
    </fieldset>
    <div class="tou-charging-summary">
      <dl class="electricity-summary-rows">
        <div>
          <dt>{{ text.saved }}</dt>
          <dd>{{ selected ? text[selected] : text.unavailable }}</dd>
        </div>
      </dl>
      <div
        v-if="selected"
        class="electricity-targets tou-charging-soc-row"
        :class="{ 'tou-charging-soc-row--bridge': selected !== 'fixed' }"
      >
        <div
          v-if="selected === 'fixed'"
          class="electricity-target tou-charging-threshold"
        >
          <span>{{
            finiteValue(threshold?.state?.state) === 0
              ? text.startAtZero
              : text.start
          }}</span
          ><strong>{{
            threshold?.available
              ? threshold.displayValue
              : text.valueUnavailable
          }}</strong>
        </div>
        <div class="electricity-target tou-charging-target">
          <span>{{ targetLabel }}</span
          ><strong>{{ targetValue }}</strong>
        </div>
        <div class="electricity-target tou-charging-global">
          <span>{{ text.maxSoc }}</span
          ><strong>{{
            globalLimit?.available
              ? globalLimit.displayValue
              : text.valueUnavailable
          }}</strong>
        </div>
      </div>
      <dl v-if="selected === 'bridge'" class="electricity-summary-rows">
        <div>
          <dt>{{ text.minimumEnergy }}</dt>
          <dd>
            {{
              minimumEnergy?.available
                ? finiteValue(minimumEnergy.state?.state) === 0
                  ? text.noMinimum
                  : minimumEnergy.displayValue
                : text.valueUnavailable
            }}
          </dd>
        </div>
        <div>
          <dt>{{ text.socBuffer }}</dt>
          <dd>
            {{
              socBuffer?.available
                ? socBuffer.displayValue
                : text.valueUnavailable
            }}
          </dd>
        </div>
      </dl>
      <dl class="electricity-summary-rows tou-charging-month-summary">
        <div>
          <dt>{{ text.months }}</dt>
          <dd>{{ monthSummary }}</dd>
        </div>
      </dl>
    </div>
    <div :id="feedbackId" class="tou-charging-feedback">
      <p
        v-if="fixedTime.error.value && editorMethod !== 'fixed_time'"
        class="tou-charging-error"
        role="alert"
      >
        {{ fixedTime.error.value === "conflict" ? text.conflict : text.failed }}
      </p>
      <p
        v-if="editing && bridge?.error"
        class="tou-charging-error"
        role="alert"
      >
        {{ bridge.error }}
      </p>
      <p
        v-if="status && (editing || !bridge?.pending)"
        role="status"
        aria-live="polite"
      >
        {{ status }}
      </p>
    </div>
    <div v-if="visited" v-show="editing" class="tou-charging-editor">
      <h3>{{ text.mode }}</h3>
      <div
        class="tou-charging-methods"
        role="group"
        :aria-label="text.mode"
        :aria-describedby="feedbackId"
        :aria-busy="pending"
      >
        <button
          v-for="method in methods"
          :key="method"
          type="button"
          :data-method="method"
          :aria-pressed="editorMethod === method"
          :disabled="blocked"
          @click="choose(method)"
        >
          <strong>{{ text[method] }}</strong>
        </button>
        <button
          type="button"
          data-method="fixed_time"
          :aria-pressed="editorMethod === 'fixed_time'"
          :disabled="blocked || !fixedTime.canConfigure.value"
          @click="chooseFixedTime"
        >
          <strong>{{ text.fixed_time }}</strong>
        </button>
        <button
          type="button"
          data-method="all_low_tariffs"
          :aria-pressed="editorMethod === 'all_low_tariffs'"
          :disabled="blocked || !allLowTariffsAvailable"
          @click="chooseAllLowTariffs"
        >
          <strong>{{ text.all_low_tariffs }}</strong>
        </button>
      </div>
      <FixedTimeChargingInput
        v-if="editorMethod === 'fixed_time'"
        ref="timeInput"
        :model-value="fixedTime.start.value"
        :disabled="blocked || !fixedTime.canConfigure.value"
        :error="fixedTime.error.value"
        @update:model-value="fixedTime.edit"
        @apply="emit('apply')"
      />
      <p
        v-if="editorMethod === 'bridge' && !hasForecast"
        class="tou-charging-hint"
      >
        {{ text.pvRequired }}
      </p>
      <div class="tou-charging-limits">
        <ChargingNumberFields
          ref="numbers"
          :fields="numberFields"
          :soc-threshold-applies="editorMethod === 'fixed'"
          :disabled="fixedTime.pending.value"
          @apply="emit('apply')"
        />
      </div>
      <h3>{{ text.months }}</h3>
      <MonthSelection :entity-keys="monthKeys" always-expanded />
    </div>
  </div>
</template>

<style>
.tou-storage-settings {
  border: 0;
  padding: 0;
  margin: 8px 0 16px;
}
.tou-storage-settings legend {
  font-weight: 600;
}
.tou-storage-settings label {
  display: flex;
  gap: 8px;
  align-items: center;
  min-height: 44px;
}
.tou-storage-settings input[type="number"] {
  width: 6em;
  padding: 6px;
  font: inherit;
}

.tou-charging-settings {
  min-width: 0;
}
.tou-charging-settings .tou-charging-soc-row {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.tou-charging-settings .tou-charging-soc-row--bridge {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.tou-charging-soc-row > .electricity-target {
  padding: 8px;
}
.tou-charging-soc-row > .electricity-target > strong {
  margin-top: auto;
  font-size: clamp(18px, 4cqi, 24px);
}
.tou-charging-limits .entity-control {
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  padding: 12px 0;
}
.tou-charging-summary,
.tou-charging-threshold,
.tou-charging-month-summary {
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.tou-charging-hint {
  color: var(--secondary-text-color, #666);
  font-size: 14px;
  line-height: 1.6;
}
.tou-charging-error {
  color: var(--error-color, #b00020);
}
.tou-charging-methods {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 16px 0;
}
.tou-charging-methods button {
  min-height: 44px;
  min-width: 0;
  border: 1px solid var(--divider-color, #ddd);
  border-radius: 8px;
  background: var(--card-background-color, #fff);
  color: var(--primary-text-color, #212121);
  padding: 12px;
  text-align: left;
  font: inherit;
  cursor: pointer;
}
.tou-charging-methods button[aria-pressed="true"] {
  border: 2px solid var(--primary-color, #03a9f4);
  background: var(--secondary-background-color, #f5f5f5);
  padding: 11px;
}
.tou-charging-methods strong {
  display: block;
  line-height: 1.5;
}
.tou-charging-methods button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.tou-charging-methods button:focus-visible {
  outline: 3px solid var(--primary-color, #03a9f4);
  outline-offset: 3px;
}
@media (max-width: 700px) {
  .tou-charging-methods {
    grid-template-columns: minmax(0, 1fr);
  }
}
@container sax-content (max-width: 360px) {
  .tou-charging-soc-row > .electricity-target {
    padding-inline: 6px;
    hyphens: auto;
  }
  .tou-charging-settings:lang(de)
    .tou-charging-soc-row:not(.tou-charging-soc-row--bridge) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, 0.9fr);
  }
}
</style>
