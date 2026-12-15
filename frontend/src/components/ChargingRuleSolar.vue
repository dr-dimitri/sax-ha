<script setup lang="ts">
import { computed, inject, nextTick, ref, useId } from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import type { HomeAssistant, TariffConfiguration } from "../types";
import SensorPicker from "./SensorPicker.vue";

const props = defineProps<{
  hass?: HomeAssistant;
  dynamic: boolean;
  disabled: boolean;
}>();
const emit = defineEmits<{ edit: []; apply: []; reveal: [] }>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const de = computed(() => dashboard?.language.value === "de");
const id = useId();
const root = ref<HTMLElement>();
const factor = ref<HTMLInputElement>();
const confirmed = computed(
  () =>
    dashboard?.tariff.value?.profiles?.[
      props.dynamic ? "dynamic" : "time_of_use"
    ],
);
const internal = computed(() => dashboard?.tariff.value?.internal_pv);
const source = ref<string | null>();
const share = ref<string>();
const sensor = computed(() =>
  source.value === undefined ? confirmed.value?.pv_sensor : source.value,
);
const confirmedShare = computed(
  () => dashboard?.tariff.value?.profiles?.dynamic.pv_factor,
);
const invalid = ref<"source" | "share" | null>(null);
function edit() {
  invalid.value = null;
  emit("edit");
}
function reset() {
  invalid.value = null;
  source.value = undefined;
  share.value = undefined;
}
function fail(field: "source" | "share") {
  invalid.value = field;
  emit("reveal");
  void nextTick(() =>
    (field === "source"
      ? root.value?.querySelector("select")
      : factor.value
    )?.focus(),
  );
  return null;
}
// REQ-VUE-ELECTRICITY-TARIFF: Reuse the active profile and its revision.
// An untouched solar source must never cause a tariff rewrite.
function prepare(required: boolean): TariffConfiguration["profile"] | null {
  if (
    !props.dynamic &&
    !internal.value &&
    !sensor.value &&
    (required || source.value !== undefined)
  )
    return fail("source");
  const profiles = dashboard?.tariff.value?.profiles;
  if (!profiles) return undefined;
  const changed = sensor.value !== confirmed.value?.pv_sensor;
  if (!props.dynamic)
    return changed
      ? { ...profiles.time_of_use, pv_sensor: sensor.value ?? null }
      : undefined;
  const value = factor.value?.value;
  if (value === undefined && !changed) return undefined;
  const percent =
    value === undefined ? profiles.dynamic.pv_factor : Number(value);
  if (
    value === "" ||
    !Number.isInteger(percent) ||
    percent < 0 ||
    percent > 100
  )
    return fail("share");
  if (!changed && percent === confirmedShare.value) return undefined;
  return {
    ...profiles.dynamic,
    pv_sensor: sensor.value ?? null,
    pv_factor: percent,
  };
}
defineExpose({ prepare, reset, fail });
</script>
<template>
  <div class="rule-solar-source" ref="root">
    <p v-if="internal" class="electricity-muted">
      {{
        de
          ? "Die interne PV-Prognose ist aktiv. Die Quelle kannst du im Reiter „PV-Prognose“ wechseln."
          : "The internal PV forecast is active. Change the source in the PV forecast tab."
      }}
    </p>
    <SensorPicker
      v-else
      :hass="hass"
      :model-value="sensor ?? null"
      :label="
        dynamic
          ? de
            ? 'PV-Ertrag morgen (kWh oder Wh)'
            : 'Solar energy tomorrow (kWh or Wh)'
          : de
            ? 'PV-Prognose für den Solarstart'
            : 'Forecast for the start of solar production'
      "
      name="rule_pv_sensor"
      :disabled="disabled"
      :invalid="invalid === 'source'"
      :described-by="id"
      @update:model-value="
        source = $event;
        edit();
      "
    />
    <p
      v-if="!internal"
      :id="id"
      :class="invalid === 'source' ? 'electricity-error' : 'electricity-muted'"
      :role="invalid === 'source' ? 'alert' : undefined"
    >
      {{
        invalid === "source" || (!dynamic && !sensor)
          ? de
            ? "PV-Prognose fehlt. Wähle hier eine externe Quelle oder richte die interne Prognose im Reiter „PV-Prognose“ ein."
            : "Solar forecast missing. Choose an external source here or set up the internal forecast in the PV forecast tab."
          : dynamic
            ? sensor
              ? de
                ? "Die Planung zieht den gewählten Anteil des morgigen Ertrags vom Bedarf ab."
                : "The plan deducts the selected share of tomorrow’s solar yield from demand."
              : de
                ? "Ohne Prognose wird kein Solarertrag abgezogen."
                : "Without a forecast, no solar yield is deducted."
            : de
              ? "Verwende die Zeitreihe der PV-Leistung aus pv_forecast."
              : "Use the power forecast time series from pv_forecast."
      }}
    </p>
    <template v-if="dynamic && (internal || sensor)">
      <label
        >{{
          de ? "Anrechenbarer PV-Anteil (%)" : "PV share to account for (%)"
        }}
        <input
          ref="factor"
          name="rule_pv_factor"
          type="number"
          min="0"
          max="100"
          step="1"
          :value="share ?? confirmedShare"
          :disabled="disabled"
          :aria-invalid="invalid === 'share'"
          :aria-describedby="
            invalid === 'share' ? id + '-share' : internal ? undefined : id
          "
          @input="
            share = ($event.target as HTMLInputElement).value;
            edit();
          "
          @keydown.enter.prevent="emit('apply')"
      /></label>
      <p
        v-if="invalid === 'share'"
        :id="id + '-share'"
        role="alert"
        class="electricity-error"
      >
        {{
          de
            ? "Gib einen ganzen PV-Anteil von 0 bis 100 % ein."
            : "Enter a whole solar share from 0 to 100%."
        }}
      </p>
    </template>
  </div>
</template>
<style>
.rule-solar-source {
  display: grid;
  gap: 6px;
  min-width: 0;
  font-size: 14px;
}
.rule-solar-source label {
  font-weight: 500;
  display: grid;
  gap: 6px;
}
.rule-solar-source input {
  min-height: 44px;
  max-width: 100%;
  border: 1px solid var(--sax-border);
  background: var(--sax-surface);
  border-radius: 8px;
  font: inherit;
  color: inherit;
  padding: 8px;
}
</style>
