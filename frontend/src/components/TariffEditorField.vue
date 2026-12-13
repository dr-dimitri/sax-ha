<script setup lang="ts">
import { computed, useId } from "vue";
import { normalizeTime } from "../time";

const props = defineProps<{
  name: string;
  label: string;
  windowLabel?: string;
  hint?: string;
  timeHintId?: string;
  error?: string;
  overlapId?: string;
}>();
const value = defineModel<string>({ required: true });
const id = useId();
const describedBy = computed(
  () =>
    [
      props.timeHintId,
      props.hint && `${id}-hint`,
      props.error && `${id}-error`,
      props.overlapId,
    ]
      .filter(Boolean)
      .join(" ") || undefined,
);

function commit(event: Event) {
  const input = event.target as HTMLInputElement;
  if (props.timeHintId) input.value = normalizeTime(input.value);
  value.value = input.value;
}
</script>

<template>
  <div class="tariff-plan__field">
    <label :for="id">{{ label }}</label>
    <input
      :id="id"
      v-model="value"
      :name="name"
      type="text"
      :class="
        timeHintId
          ? 'tariff-plan__time'
          : windowLabel
            ? 'tariff-plan__price'
            : undefined
      "
      :inputmode="timeHintId ? 'numeric' : 'decimal'"
      :placeholder="timeHintId ? 'HH:MM' : undefined"
      autocomplete="off"
      :aria-label="windowLabel && `${windowLabel}: ${label}`"
      :aria-invalid="!!(error || overlapId)"
      :aria-describedby="describedBy"
      @change="commit"
    />
    <span
      v-if="error"
      :id="`${id}-error`"
      class="tariff-plan__error"
      role="alert"
    >
      {{ windowLabel ? `${windowLabel}: ${error}` : error }}
    </span>
    <small v-if="hint" :id="`${id}-hint`">{{ hint }}</small>
  </div>
</template>
