<script setup lang="ts">
import { computed, inject, ref, watch } from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import type { StorageCharging } from "../types";
defineProps<{ disabled: boolean }>();
const emit = defineEmits<{ apply: []; edit: [] }>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const german = computed(() => dashboard?.language.value === "de");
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
const dirty = ref(false);
const efficiencyInput = ref<HTMLInputElement>();
const invalidEfficiency = ref(false);
function resetStorage() {
  dirty.value = false;
  invalidEfficiency.value = false;
  storageDraft.value = { ...confirmedStorage.value };
}
watch(confirmedStorage, () => {
  if (!dirty.value) resetStorage();
});
function editStorage() {
  dirty.value = true;
  emit("edit");
  invalidEfficiency.value = false;
}

function setUseEfficiency(event: Event) {
  const enabled = (event.target as HTMLInputElement).checked;
  storageDraft.value.use_efficiency = enabled;
  if (!enabled) storageDraft.value.only_profitable = false;
}

function prepare(): StorageCharging | null | undefined {
  const confirmed = confirmedStorage.value;
  const draft = { ...storageDraft.value };
  // REQ-VUE-ELECTRICITY-TARIFF: A browser may commit the visible field
  // on blur without first dispatching an input event.
  if (draft.use_efficiency && efficiencyInput.value)
    draft.efficiency_percent = efficiencyInput.value.valueAsNumber;
  if (!dirty.value && draft.efficiency_percent === confirmed.efficiency_percent)
    return undefined;
  if (
    !Number.isFinite(draft.efficiency_percent) ||
    draft.efficiency_percent < 1 ||
    draft.efficiency_percent > 100
  ) {
    if (draft.use_efficiency) {
      invalidEfficiency.value = true;
      return null;
    }
    draft.efficiency_percent = confirmedStorage.value.efficiency_percent;
  }
  if (
    draft.use_efficiency === confirmed.use_efficiency &&
    draft.only_profitable === confirmed.only_profitable &&
    draft.efficiency_percent === confirmed.efficiency_percent
  )
    return undefined;
  return draft;
}
defineExpose({
  prepare,
  reset: resetStorage,
  focus: () => efficiencyInput.value?.focus(),
  draft: storageDraft,
});
</script>
<template>
  <fieldset
    class="tou-storage-settings"
    :disabled="disabled"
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
.tou-storage-settings input[type="checkbox"] {
  width: 22px;
  height: 22px;
  flex: none;
  margin: 0;
  accent-color: var(--sax-green);
}
.tou-storage-settings input[type="number"] {
  width: 6em;
  padding: 6px;
  font: inherit;
  color: inherit;
  border: 1px solid var(--sax-border);
  background: var(--sax-surface);
  border-radius: 8px;
  min-height: 44px;
}
</style>
