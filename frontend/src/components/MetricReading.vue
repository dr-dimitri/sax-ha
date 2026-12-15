<script setup lang="ts">
import { computed } from "vue";
const props = defineProps<{ value: string }>();
// REQ-VUE-GENERAL: keep the localized HA value intact, including its separator.
const parts = computed(() =>
  props.value.match(/^(.*\d)(\s*(?:%|€|[mkM]?W|°[CF]|ct\/kWh|kWh))$/),
);
</script>
<template>
  <strong class="metric-reading"
    >{{ parts?.[1] ?? value }}<small v-if="parts">{{ parts[2] }}</small
    ><slot
  /></strong>
</template>
<style>
.metric-reading small {
  font-size: max(14px, 0.64em);
  font-weight: 450;
  letter-spacing: 0;
}
</style>
