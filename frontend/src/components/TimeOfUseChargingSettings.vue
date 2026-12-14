<script setup lang="ts">
import { computed, inject } from "vue";
import ChargingRuleEditor from "./ChargingRuleEditor.vue";
import type { HomeAssistant } from "../types";
import { ruleChoices, useRuleEditor } from "../charging-rule";
import { useChargingMonths } from "../charging-months";
import { SAX_DASHBOARD_KEY } from "../ha";
import { finiteValue } from "../savings";
import { displayTime } from "../time";
const props = defineProps<{
  editing: boolean;
  hass?: HomeAssistant;
  automatic?: boolean | null;
}>();
const emit = defineEmits<{ apply: [] }>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const { visited, controls } = useRuleEditor(() => props.editing);
defineExpose(controls);
const { monthSummary } = useChargingMonths(dashboard);
const german = computed(() => dashboard?.language.value === "de");
const storage = computed(() => dashboard?.tariff.value?.storage_charging);
const fixed = computed(() => dashboard?.tariff.value?.fixed_time_charging);
const choices = computed(() =>
  ruleChoices(german.value, dashboard?.tariff.value?.base_price_ct_kwh),
);
const text = computed(() =>
  german.value
    ? {
        saved: "Ladeart",
        start: "Start nur unter",
        startAtZero: "Start bei",
        target: "Netzladeziel",
        bridgeTarget: "Maximales Netzladeziel (%)",
        minimumEnergy: "Mindestlademenge",
        noMinimum: "Keine",
        socBuffer: "SOC-Puffer",
        months: "Aktive Monate",
        maxSoc: "Gesamtgrenze",
        unavailable: "Ladeart nicht verfügbar.",
        valueUnavailable: "Nicht verfügbar",
        readonly: "Keine Berechtigung zum Ändern der Ladeart.",
        disconnected: "Keine Verbindung zu Home Assistant.",
        pending: "Ladeart wird übernommen …",
      }
    : {
        saved: "Charging method",
        start: "Start only below",
        startAtZero: "Start at",
        target: "Grid charge target",
        bridgeTarget: "Maximum grid charge target (%)",
        minimumEnergy: "Minimum charging energy",
        noMinimum: "None",
        socBuffer: "SOC buffer",
        months: "Active months",
        maxSoc: "Overall limit",
        unavailable: "Charging method unavailable.",
        valueUnavailable: "Unavailable",
        readonly: "You do not have permission to change the charging method.",
        disconnected: "Disconnected from Home Assistant.",
        pending: "Applying charging method …",
      },
);
const bridge = computed(() =>
  dashboard?.entity("switch", "bridge_charge_enabled"),
);

const selected = computed<
  "fixed" | "bridge" | "fixed_time" | "all_low_tariffs" | null
>(() => {
  if (fixed.value?.enabled && dashboard?.connected.value) return "fixed_time";
  if (
    dashboard?.connected.value &&
    dashboard.tariff.value?.all_low_tariffs_enabled === true
  )
    return "all_low_tariffs";
  if (!bridge.value?.available) return null;
  if (bridge.value.state?.state === "off") return "fixed";
  if (bridge.value.state?.state === "on") return "bridge";
  return null;
});
const status = computed(() => {
  if (bridge.value?.pending) return text.value.pending;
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
</script>
<template>
  <div class="tou-charging-settings">
    <div v-show="!editing" class="tou-charging-summary">
      <dl class="electricity-summary-rows">
        <div>
          <dt>{{ text.saved }}</dt>
          <dd>{{ selected ? choices[selected][0] : text.unavailable }}</dd>
        </div>
        <div v-if="selected === 'fixed_time' && automatic !== true">
          <dt>{{ german ? "Täglicher Ladestart" : "Daily charging start" }}</dt>
          <dd>{{ displayTime(fixed?.start ?? undefined) ?? "—" }}</dd>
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
        <div v-if="storage?.use_efficiency">
          <dt>{{ german ? "Wirkungsgrad" : "Storage efficiency" }}</dt>
          <dd>
            {{
              storage.efficiency_percent.toLocaleString(german ? "de" : "en")
            }}
            %
            <span v-if="storage.only_profitable">
              ·
              {{ german ? "Nur wenn rentabel" : "Only when profitable" }}</span
            >
          </dd>
        </div>
      </dl>
    </div>
    <div class="tou-charging-feedback">
      <p v-if="editing && bridge?.error" class="electricity-error" role="alert">
        {{ bridge.error }}
      </p>
      <p v-if="status" role="status" aria-live="polite">{{ status }}</p>
    </div>

    <ChargingRuleEditor
      v-if="visited"
      v-show="editing"
      ref="editor"
      :hass="hass"
      tariff-type="time_of_use"
      :selected="selected"
      :control="bridge"
      :automatic="automatic"
      @apply="emit('apply')"
    />
  </div>
</template>
<style>
.tou-charging-settings {
  min-width: 0;
}
.tou-charging-summary {
  line-height: 1.5;
  overflow-wrap: anywhere;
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
