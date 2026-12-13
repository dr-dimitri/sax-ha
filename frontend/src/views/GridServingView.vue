<script setup lang="ts">
import { computed, inject, ref, useId } from "vue";
import DashboardIcon from "../components/DashboardIcon.vue";
import EntityControl from "../components/EntityControl.vue";
import EntityValue from "../components/EntityValue.vue";
import GridServingForecastSource from "../components/GridServingForecastSource.vue";
import MonthSelection from "../components/MonthSelection.vue";
import StatusCard from "../components/StatusCard.vue";
import TimeWindowControl from "../components/TimeWindowControl.vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import { displayTime } from "../time";
import type { HomeAssistant } from "../types";

const props = defineProps<{ hass?: HomeAssistant; basePath?: string }>();
defineEmits<{ navigate: [event: MouseEvent, target: string] }>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const german = computed(() => dashboard?.language.value === "de");
const id = useId();
const editing = ref(false);
const chargingPath = computed(
  () => (props.basePath ?? "/sax-power-vue") + "/laden",
);
const start = computed(() => dashboard?.entity("time", "grid_serving_start"));
const end = computed(() => dashboard?.entity("time", "grid_serving_end"));
const enabled = computed(() =>
  dashboard?.entity("switch", "grid_serving_enabled"),
);
const threshold = computed(() =>
  dashboard?.entity("number", "grid_serving_forecast_threshold"),
);
const forecast = computed(() =>
  dashboard?.entity("sensor", "grid_serving_forecast"),
);
const active = computed(() =>
  dashboard?.entity("binary_sensor", "grid_serving_active"),
);
const status = computed(() =>
  dashboard?.entity("sensor", "grid_serving_pause_status"),
);
const months = Array.from(
  { length: 12 },
  (_, i) => "grid_serving_month_" + (i + 1),
);
const hasMonths = computed(
  () =>
    !!enabled.value || months.some((key) => dashboard?.entity("switch", key)),
);
const showWindow = computed(() => !!(start.value || end.value));
const missing = computed(() =>
  german.value ? "Nicht verfügbar" : "Unavailable",
);
const windowLabel = computed(() => {
  const from = displayTime(
    start.value?.available ? start.value.state?.state : undefined,
  );
  const to = displayTime(
    end.value?.available ? end.value.state?.state : undefined,
  );
  if (!from && !to) return missing.value;
  return (from ?? "—") + " – " + (to ?? "—") + (german.value ? " Uhr" : "");
});
// REQ-VUE-CHARGING: only confirmed activity warrants “active”. The status
// sensor also carries the full sentence with times and forecast readings.
const pauseStatus = computed(() => {
  const de = german.value;
  if (active.value?.available && active.value.state?.state === "on")
    return de ? "Jetzt aktiv" : "Active now";
  const raw = status.value?.available ? status.value.state?.state : undefined;
  if (!raw) return missing.value;
  if (raw.startsWith("Ladepause ist zwischen "))
    return de ? "Freigabe erteilt" : "Pause permitted";
  if (raw.startsWith("Ladepause inaktiv, da die PV-Prognose"))
    return de ? "PV-Prognose zu niedrig" : "PV forecast below minimum";
  if (!de) {
    if (raw.startsWith("Inaktiv im Monat ")) return "Inactive this month";
    if (raw === "Außerhalb des Zeitfensters") return "Outside the time window";
    if (raw === "Inaktiv") return "Inactive";
    if (raw === "PV-Prognose für heute auswählen")
      return "Select today's PV forecast";
    if (raw === "PV-Prognose nicht verfügbar") return "PV forecast unavailable";
  }
  return status.value?.displayValue;
});
const busy = computed(() =>
  [start.value, end.value, threshold.value].some((e) => e?.pending),
);
</script>
<template>
  <div class="charging-view">
    <p v-if="!dashboard?.ready.value && !dashboard?.error.value" role="status">
      {{ german ? "Die Entitäten werden geladen …" : "Loading entities …" }}
    </p>
    <p
      v-else-if="
        dashboard?.ready.value &&
        !(
          enabled ||
          hasMonths ||
          showWindow ||
          forecast ||
          threshold ||
          status ||
          active
        )
      "
      role="status"
    >
      {{
        german
          ? "Für diese Ansicht sind keine Entitäten verfügbar."
          : "No entities are available for this view."
      }}
    </p>
    <div v-else-if="dashboard?.ready.value || editing" class="status-layout">
      <StatusCard icon="sun" :title="german ? 'Ladepause' : 'Charging pause'">
        <template #control>
          <EntityControl
            v-if="enabled"
            class="status-switch"
            domain="switch"
            entity-key="grid_serving_enabled"
            :label="german ? 'Automatik' : 'Automatic'"
          />
        </template>
        <strong v-if="showWindow && !editing" class="status-metric">{{
          windowLabel
        }}</strong>
        <div
          v-if="status || active"
          role="status"
          :class="editing ? 'status-message' : 'status-caption'"
        >
          <DashboardIcon name="clock" />{{ pauseStatus }}
        </div>
        <template #facts v-if="forecast || (!editing && threshold)">
          <EntityValue
            class="status-fact"
            domain="sensor"
            entity-key="grid_serving_forecast"
            :display="
              forecast && !german
                ? {
                    name: forecast.name.replace(/^PV-Prognose/, 'PV forecast'),
                    displayValue: forecast.displayValue,
                  }
                : undefined
            "
          />
          <EntityValue
            v-if="!editing"
            class="status-fact"
            domain="number"
            entity-key="grid_serving_forecast_threshold"
          />
        </template>
      </StatusCard>
      <div class="status-stack">
        <section class="charging-view__card sax-card">
          <header>
            <h2 class="card-heading">
              <DashboardIcon name="sun" badge />{{
                german ? "Pausenregel" : "Pause rule"
              }}
            </h2>
            <button
              v-if="showWindow || threshold"
              type="button"
              class="pause-edit"
              :disabled="busy"
              :aria-expanded="editing"
              :aria-controls="id"
              @click="editing = !editing"
            >
              {{
                editing
                  ? german
                    ? "Schließen"
                    : "Close"
                  : german
                    ? "Bearbeiten"
                    : "Edit"
              }}
            </button>
          </header>
          <div v-show="editing" :id="id" class="pause-editor">
            <TimeWindowControl v-if="showWindow" kind="grid_serving" />
            <EntityControl
              v-if="threshold"
              domain="number"
              entity-key="grid_serving_forecast_threshold"
            />
          </div>
          <GridServingForecastSource :hass="hass" />
          <div v-if="hasMonths" class="charging-view__rows--months">
            <h3>{{ german ? "Aktive Monate" : "Active months" }}</h3>
            <MonthSelection :entity-keys="months" />
          </div>
        </section>
        <a
          class="status-link sax-card"
          :href="chargingPath"
          @click="$emit('navigate', $event, chargingPath)"
          ><DashboardIcon name="plug" badge /><span>{{
            german ? "Zur Netzladung" : "Grid charging"
          }}</span
          ><DashboardIcon name="next"
        /></a>
      </div>
    </div>
  </div>
</template>
<style>
.charging-view__card {
  padding: 20px;
  align-self: stretch;
}
.charging-view__card header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.charging-view__card h2 {
  margin: 0;
  font-size: 18px;
}
.charging-view__card h3 {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 550;
}
.charging-view__card .grid-serving-source {
  margin: 14px 0;
  gap: 8px;
}
.charging-view__card .grid-serving-source__header {
  align-items: center;
}
.charging-view__card .pause-editor {
  margin-top: 16px;
}
.charging-view__card .pause-editor .entity-control {
  padding: 14px 0 0;
  border-top: 1px solid var(--sax-border);
}
.charging-view__card .pause-edit {
  min-height: 44px;
  background: var(--sax-surface);
  border: 1px solid var(--sax-border);
  border-radius: 10px;
  padding: 8px 12px;
  color: var(--sax-green);
  font: inherit;
  cursor: pointer;
}
.charging-view__card .pause-edit:disabled {
  opacity: 0.6;
  cursor: progress;
}
.status-card__facts .entity-value.status-fact {
  align-items: start;
  gap: 5px;
}
.status-fact .entity-value__state {
  margin-top: auto;
  font-size: clamp(17px, 4cqw, 24px);
}
@container sax-content (min-width:860px) {
  .charging-view .status-layout:has(.pause-edit[aria-expanded="true"]) {
    grid-template-columns: minmax(0, 1fr);
  }
  .charging-view
    .status-layout:has(.pause-edit[aria-expanded="true"])
    .status-card__body {
    padding-block: 14px;
  }
}
@container sax-content (max-width:859px) {
  .charging-view__card {
    padding: 16px;
  }
}
</style>
