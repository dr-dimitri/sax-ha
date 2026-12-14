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
const fixed = computed(() => dashboard?.tariff.value?.fixed_time_charging);
const choices = computed(() =>
  ruleChoices(german.value, dashboard?.tariff.value?.base_price_ct_kwh),
);
const text = computed(() =>
  german.value
    ? {
        months: "Aktive Monate",
        globalSummary: "Gesamtgrenze",
        saved: "Ladeweise",
        hours: "Maximale Ladezeit je 24 Stunden",
        price: "Höchster Preis zum Laden (ct/kWh)",
        neutralSummary: "Speicher schonen unter",
        neutralBand: "und oberhalb der Ladepreisgrenze",
        neutralInactive: "Speicher schonen: ohne Wirkung.",
        neutralUnavailable: "Grenze zum Schonen des Speichers nicht verfügbar.",
        unavailable: "Ladeweise nicht verfügbar.",
        readonly: "Keine Berechtigung zum Ändern der Ladeweise.",
        disconnected: "Keine Verbindung zu Home Assistant.",
        pending: "Ladeweise wird übernommen …",
        targetSummary: "Netzladeziel",
      }
    : {
        months: "Active months",
        globalSummary: "Overall limit",
        saved: "Charging method",
        hours: "Maximum charging time per 24 hours",
        price: "Maximum price for charging (ct/kWh)",
        neutralSummary: "Preserve battery energy below",
        neutralBand: "and above the charging price cap",
        neutralInactive: "Preserving battery energy: no effect.",
        neutralUnavailable: "Battery preservation threshold unavailable.",
        unavailable: "Charging method unavailable.",
        readonly: "You do not have permission to change the charging method.",
        disconnected: "Disconnected from Home Assistant.",
        pending: "Applying charging method …",
        targetSummary: "Grid charge target",
      },
);
const strategy = computed(() =>
  dashboard?.entity("select", "price_charge_strategy"),
);
type Strategy = "smart" | "relative" | "absolute" | "off";
const methods: Strategy[] = ["smart", "relative", "absolute", "off"];
const selected = computed(() => {
  if (fixed.value?.enabled && dashboard?.connected.value) return "fixed_time";
  const value = strategy.value?.state?.state;
  return strategy.value?.available && methods.includes(value as Strategy)
    ? (value as Strategy)
    : null;
});
const status = computed(() => {
  if (!dashboard?.connected.value) return text.value.disconnected;
  if (!strategy.value?.available) return text.value.unavailable;
  if (!strategy.value.metadata.can_control) return text.value.readonly;
  return strategy.value.pending ? text.value.pending : "";
});
const limit = computed(() => dashboard?.entity("number", "max_soc"));
const fixedLimit = computed(() =>
  dashboard?.entity("number", "timed_charge_max_soc"),
);
const chargeParameter = computed(() =>
  dashboard?.entity(
    "number",
    selected.value === "absolute"
      ? "price_charge_max_price"
      : "price_charge_hours",
  ),
);
const neutralSummary = computed(() => {
  const neutral = dashboard?.entity("number", "price_charge_neutral_price");
  const cap = dashboard?.entity("number", "price_charge_max_price");
  const neutralValue = finiteValue(neutral?.state?.state);
  const capValue = finiteValue(cap?.state?.state);
  if (
    !neutral?.available ||
    neutralValue === null ||
    (selected.value === "absolute" && (!cap?.available || capValue === null))
  )
    return text.value.neutralUnavailable;
  if (
    selected.value === "absolute" &&
    capValue !== null &&
    neutralValue <= capValue
  )
    return text.value.neutralInactive;
  return `${text.value.neutralSummary} ${neutral.displayValue}${selected.value === "absolute" ? ` ${text.value.neutralBand}` : ""}.`;
});
</script>
<template>
  <div class="dynamic-charging-settings">
    <div v-show="!editing" class="dynamic-charging-summary">
      <dl class="electricity-summary-rows">
        <div>
          <dt>{{ text.saved }}</dt>
          <dd>
            {{ selected ? choices[selected][0] : text.unavailable }}
          </dd>
        </div>
        <div v-if="selected === 'fixed_time' && automatic !== true">
          <dt>{{ german ? "Täglicher Ladestart" : "Daily charging start" }}</dt>
          <dd>{{ displayTime(fixed?.start ?? undefined) ?? "—" }}</dd>
        </div>
      </dl>
      <div v-if="selected && selected !== 'off'" class="electricity-targets">
        <div class="electricity-target">
          <span>{{
            selected === "fixed_time"
              ? text.targetSummary
              : german
                ? "Netz und Solar"
                : "Grid and solar"
          }}</span
          ><strong>{{
            selected === "fixed_time"
              ? fixedLimit?.available
                ? fixedLimit.displayValue
                : "—"
              : limit?.available
                ? limit.displayValue
                : "—"
          }}</strong>
        </div>
        <div class="electricity-target">
          <span>{{
            selected === "fixed_time"
              ? text.globalSummary
              : selected === "absolute"
                ? text.price.replace(" (ct/kWh)", "")
                : text.hours
          }}</span
          ><strong>{{
            selected === "fixed_time"
              ? limit?.available
                ? limit.displayValue
                : "—"
              : chargeParameter?.available
                ? chargeParameter.displayValue
                : "—"
          }}</strong>
        </div>
      </div>
      <dl
        v-if="selected === 'fixed_time'"
        class="electricity-summary-rows fixed-time-month-summary"
      >
        <div>
          <dt>{{ text.months }}</dt>
          <dd>{{ monthSummary }}</dd>
        </div>
      </dl>
    </div>
    <p
      v-if="
        !editing && selected && selected !== 'off' && selected !== 'fixed_time'
      "
      class="electricity-muted dynamic-charging-neutral-summary"
    >
      {{ neutralSummary }}
    </p>
    <p v-if="strategy?.error" class="electricity-error" role="alert">
      {{ strategy.error }}
    </p>
    <p v-else-if="status" role="status" aria-live="polite">{{ status }}</p>

    <ChargingRuleEditor
      v-if="visited"
      v-show="editing"
      ref="editor"
      :hass="hass"
      tariff-type="dynamic"
      :selected="selected"
      :control="strategy"
      :automatic="automatic"
      @apply="emit('apply')"
    />
  </div>
</template>
