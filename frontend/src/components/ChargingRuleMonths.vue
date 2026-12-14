<script setup lang="ts">
import { computed, inject, ref } from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import { useChargingMonths } from "../charging-months";
const dashboard = inject(SAX_DASHBOARD_KEY);
defineProps<{ disabled: boolean }>();
const emit = defineEmits<{ edit: [] }>();
const { monthKeys } = useChargingMonths(dashboard);
const de = computed(() => dashboard?.language.value === "de");
const drafts = ref<Record<string, boolean>>({});
const months = computed(() => {
  const name = new Intl.DateTimeFormat(de.value ? "de" : "en", {
    month: "short",
    timeZone: "UTC",
  });
  return monthKeys.map((key, index) => {
    const item = dashboard?.entity("switch", key);
    const state = item?.state?.state;
    const id = String(index + 1);
    const known = item?.available && (state === "on" || state === "off");
    return {
      id,
      name: name.format(new Date(Date.UTC(2024, index, 1))),
      known,
      writable: known && item?.canControl,
      confirmed: state === "on",
      selected: drafts.value[id] ?? state === "on",
    };
  });
});
const complete = computed(() => months.value.every((m) => m.known));
const empty = computed(
  () => complete.value && months.value.every((m) => !m.selected),
);
const summary = computed(() => {
  const active = months.value.filter((m) => m.selected).length;
  if (!complete.value)
    return de.value ? "Monate unvollständig" : "Months incomplete";
  if (active === 12) return de.value ? "Ganzjährig" : "All year";
  return de.value ? `${active} von 12 Monaten` : `${active} of 12 months`;
});
const presets = computed(() => [
  { label: de.value ? "Ganzjährig" : "All year", test: () => true },
  {
    label: de.value ? "Okt–Mär" : "Oct–Mar",
    test: (i: number) => i >= 10 || i <= 3,
  },
  {
    label: de.value ? "Apr–Sep" : "Apr–Sep",
    test: (i: number) => i >= 4 && i <= 9,
  },
]);
function select(id: string, selected: boolean) {
  const month = months.value[Number(id) - 1]!;
  if (month.confirmed === selected) delete drafts.value[id];
  else drafts.value[id] = selected;
  emit("edit");
}
function prepare(): Record<string, boolean> | null {
  const patch: Record<string, boolean> = {};
  for (const month of months.value) {
    if (!(month.id in drafts.value)) continue;
    if (!month.writable) return null;
    if (month.confirmed !== month.selected) patch[month.id] = month.selected;
  }
  return patch;
}
defineExpose({ prepare, reset: () => (drafts.value = {}), empty, summary });
</script>
<template>
  <fieldset class="month-selection rule-months" :disabled="disabled">
    <legend>{{ de ? "Aktive Monate" : "Active months" }}</legend>
    <div class="rule-presets">
      <button
        v-for="preset in presets"
        :key="preset.label"
        type="button"
        :disabled="!months.every((m) => m.writable)"
        :aria-pressed="
          complete &&
          months.every((m) => m.selected === preset.test(Number(m.id)))
        "
        @click="months.forEach((m) => select(m.id, preset.test(Number(m.id))))"
      >
        {{ preset.label }}
      </button>
    </div>
    <div class="rule-calendar">
      <label v-for="month in months" :key="month.id">
        <input
          type="checkbox"
          role="switch"
          :checked="month.selected && month.known"
          :indeterminate="!month.known"
          :disabled="disabled || !month.writable"
          @change="
            select(month.id, ($event.target as HTMLInputElement).checked)
          "
        />
        {{ month.name }}
      </label>
    </div>
    <p v-if="!complete" role="status">
      {{
        de
          ? "Unbekannte Monate bleiben unverändert."
          : "Unknown months remain unchanged."
      }}
    </p>
  </fieldset>
</template>
<style>
.rule-months.month-selection {
  display: block;
  min-width: 0;
  border: 0;
  margin: 0;
  padding: 0;
}
.rule-months legend {
  font-weight: 600;
  padding: 0;
}
.rule-presets,
.rule-calendar {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  margin-block: 10px;
}
.rule-presets button,
.rule-calendar label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 14px;
  min-height: 44px;
  margin: 0;
  padding: 2px;
  border: 1px solid var(--sax-border);
  border-radius: 9px;
  cursor: pointer;
}
.rule-presets button[aria-pressed="true"],
.rule-calendar label:has(:checked) {
  background: var(--rule-tint);
  color: var(--sax-green);
  border-color: var(--sax-green);
}
.rule-calendar input {
  margin: 0;
  accent-color: var(--sax-green);
  width: 22px;
  height: 22px;
  flex: none;
}
@container sax-content (min-width: 650px) {
  .rule-calendar {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}
</style>
