<script setup lang="ts">
import { computed, inject } from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import { displayTime } from "../time";
import DashboardIcon from "./DashboardIcon.vue";

defineProps<{ href: string }>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const german = computed(() => dashboard?.language.value === "de");
const summary = computed(() => {
  const enabled = dashboard?.entity("switch", "grid_serving_enabled");
  const active = dashboard?.entity("binary_sensor", "grid_serving_active");
  if (active?.available && active.state?.state === "on")
    return german.value ? "Jetzt aktiv" : "Active now";
  if (enabled?.available && enabled.state?.state === "off")
    return german.value ? "Aus" : "Off";
  const clock = (key: string) => {
    const entity = dashboard?.entity("time", key);
    return displayTime(entity?.available ? entity.state?.state : undefined);
  };
  const start = clock("grid_serving_start"),
    end = clock("grid_serving_end");
  if (!enabled?.available || enabled.state?.state !== "on" || !start || !end)
    return german.value ? "Nicht verfügbar" : "Unavailable";
  return start + " – " + end + (german.value ? " Uhr" : "");
});
</script>
<template>
  <a class="sax-card status-link electricity-pause" :href="href"
    ><DashboardIcon name="sun" badge /><span
      ><small>{{ german ? "Ladepause" : "Charging pause" }}</small
      ><strong>{{ summary }}</strong></span
    ><DashboardIcon name="next"
  /></a>
</template>
