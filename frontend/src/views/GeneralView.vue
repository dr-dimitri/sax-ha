<script setup lang="ts">
import { computed, inject, ref, useId, watch } from "vue";
import OverviewCards from "../components/OverviewCards.vue";
import DashboardIcon from "../components/DashboardIcon.vue";
import EntityControl from "../components/EntityControl.vue";
import EntityGauge from "../components/EntityGauge.vue";
import EntityValue from "../components/EntityValue.vue";
import { SAX_DASHBOARD_KEY, type DashboardEntity } from "../ha";
import { finiteValue, formatSavingsNumber } from "../savings";
import type { EntityDomain, HomeAssistant } from "../types";

const props = defineProps<{
  hass?: HomeAssistant;
  entryId?: string;
  basePath?: string;
}>();
const emit = defineEmits<{ navigate: [event: MouseEvent, target: string] }>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const id = useId();
const text = computed(() =>
  dashboard?.language.value === "de"
    ? {
        power: "Leistung",
        device: "Gerät",
        details: "Gerätedetails",
        batteryCycles: "Ladezyklen",
        calculated: "Errechnet",
        low: "Niedrig",
        medium: "Mittel",
        high: "Hoch",
        inRange: "Im Bereich",
        loading: "Die Entitäten werden geladen …",
        empty: "Für diese Ansicht sind keine Entitäten verfügbar.",
      }
    : {
        power: "Power",
        device: "Device",
        details: "Device details",
        batteryCycles: "Battery cycles",
        calculated: "Calculated",
        low: "Low",
        medium: "Medium",
        high: "High",
        inRange: "In range",
        loading: "Loading entities …",
        empty: "No entities are available for this view.",
      },
);
// HA can expose either sensor in a user-selected energy unit.
const wattHoursPerUnit = new Map([
  ["mWh", 0.001],
  ["Wh", 1],
  ["kWh", 1_000],
  ["MWh", 1_000_000],
  ["GWh", 1_000_000_000],
  ["TWh", 1_000_000_000_000],
  ["J", 1 / 3600],
  ["kJ", 1_000 / 3600],
  ["MJ", 1_000_000 / 3600],
  ["GJ", 1_000_000_000 / 3600],
  ["cal", 4.184 / 3600],
  ["kcal", 4_184 / 3600],
  ["Mcal", 4_184_000 / 3600],
  ["Gcal", 4_184_000_000 / 3600],
]);

function energyInWh(entity: DashboardEntity | null): number | null {
  const state = entity?.available ? entity.state : undefined;
  const value = finiteValue(state?.state);
  const unit = state?.attributes.unit_of_measurement;
  const scale =
    typeof unit === "string" ? wattHoursPerUnit.get(unit) : undefined;
  return value === null || scale === undefined
    ? null
    : finiteValue(value * scale);
}

const calculatedCycles = computed(() => {
  if (!dashboard) return;
  const reported = dashboard.entity("sensor", "battery_cycles");
  const count = finiteValue(reported?.state?.state);
  if (reported?.available && count !== null && count >= 0) return;

  const charged = energyInWh(dashboard.entity("sensor", "energy_charged"));
  const capacity = energyInWh(dashboard.entity("sensor", "battery_capacity"));
  if (charged === null || charged < 0 || capacity === null || capacity <= 0)
    return;

  const value = formatSavingsNumber(charged / capacity, props.hass, 1);
  if (value !== null) {
    return {
      name: reported?.name ?? text.value.batteryCycles,
      displayValue: `${value} (${text.value.calculated})`,
    };
  }
});

const definitions: {
  title: "power" | "device";
  entities: readonly (readonly [EntityDomain, string])[];
}[] = [
  {
    title: "power",
    entities: [
      ["sensor", "charge_power"],
      ["sensor", "discharge_power"],
      ["sensor", "smartmeter_power"],
    ],
  },
  {
    title: "device",
    entities: [
      ["sensor", "battery_capacity"],
      ["sensor", "energy_charged"],
      ["sensor", "energy_discharged"],
      ["sensor", "battery_cycles"],
      ["sensor", "sun_version_master"],
      ["sensor", "sun_version_gateway"],
      ["sensor", "sun_serial_number"],
      ["sensor", "storage_event_text"],
      ["sensor", "ic_control_mode_text"],
      ["binary_sensor", "cell_calibration_active"],
      ["sensor", "next_cell_calibration"],
      ["switch", "storage_switch"],
    ],
  },
];
const cards = computed(() =>
  definitions
    .map((card) => ({
      ...card,
      entities: card.entities.filter(
        ([domain, key]) =>
          dashboard?.entity(domain, key) ||
          (key === "battery_cycles" && calculatedCycles.value),
      ),
    }))
    .filter((card) => card.entities.length),
);
const hasGauge = computed(() =>
  Boolean(
    dashboard?.entity("sensor", "soc") ||
    dashboard?.entity("sensor", "storage_max_cell_temp"),
  ),
);
const hasDetails = computed(() => hasGauge.value || cards.value.length > 0);
const details = ref<HTMLDetailsElement>();
const storage = computed(() => dashboard?.entity("switch", "storage_switch"));
// REQ-VUE-GENERAL: keep device feedback visible after folding or reopening the view.
watch(
  [details, () => storage.value?.pending || storage.value?.error],
  ([element, feedback]) => {
    if (element && feedback) element.open = true;
  },
);
const storageEvent = computed(() =>
  dashboard?.entity("sensor", "storage_event_text"),
);
const hasEntities = computed(
  () =>
    hasDetails.value ||
    dashboard?.entity("number", "max_soc") ||
    dashboard?.entity("sensor", "economics_current_import_price") ||
    dashboard?.entity("sensor", "economics_net_savings") ||
    dashboard?.entity("switch", "grid_serving_enabled"),
);
</script>

<template>
  <div class="general-view">
    <p
      v-if="!dashboard?.ready.value && !dashboard?.error.value"
      class="general-view__status"
      role="status"
    >
      {{ text.loading }}
    </p>
    <p
      v-else-if="dashboard?.ready.value && !hasEntities"
      class="general-view__status"
      role="status"
    >
      {{ text.empty }}
    </p>
    <OverviewCards
      v-if="hasEntities"
      :hass="hass"
      :entry-id="entryId"
      :base-path="basePath"
      @navigate="(event, target) => emit('navigate', event, target)"
    />
    <details class="device-details" v-if="hasDetails" ref="details">
      <summary>
        <DashboardIcon name="device" />{{ text.details
        }}<span v-if="storageEvent" class="device-caption">{{
          storageEvent.displayValue
        }}</span
        ><DashboardIcon name="next" />
      </summary>
      <div class="device-grid">
        <div v-if="hasGauge" class="general-view__gauges">
          <EntityGauge
            entity-key="soc"
            :maximum="100"
            :segments="[
              { from: 0, color: 'red', label: text.low },
              { from: 20, color: 'yellow', label: text.medium },
              { from: 50, color: 'green', label: text.high },
            ]"
          />
          <EntityGauge
            entity-key="storage_max_cell_temp"
            :maximum="40"
            :segments="[
              { from: 0, color: 'red', label: text.low },
              { from: 5, color: 'green', label: text.inRange },
              { from: 32, color: 'red', label: text.high },
            ]"
          />
        </div>
        <section
          v-for="card in cards"
          :key="card.title"
          class="general-view__card"
          :class="`general-view__card--${card.title}`"
          :aria-labelledby="`${id}-${card.title}`"
        >
          <h2 :id="`${id}-${card.title}`">{{ text[card.title] }}</h2>
          <div class="general-view__rows">
            <template
              v-for="[domain, key] in card.entities"
              :key="`${domain}.${key}`"
            >
              <EntityControl
                v-if="domain === 'switch'"
                :domain="domain"
                :entity-key="key"
                :confirm-switch="
                  domain === 'switch' && key === 'storage_switch'
                "
              />
              <EntityValue
                v-else
                :domain="domain"
                :entity-key="key"
                :display="
                  key === 'battery_cycles' ? calculatedCycles : undefined
                "
              />
            </template>
          </div>
        </section>
      </div>
    </details>
  </div>
</template>

<style>
.general-view {
  display: grid;
  min-width: 0;
  gap: 18px;
}
.device-details {
  min-width: 0;
}
.device-details summary {
  min-height: 64px;
  gap: 14px;
  padding: 12px 24px;
  border-radius: var(--sax-radius);
}
.device-caption {
  margin-left: auto;
  color: var(--sax-muted);
  font-weight: 450;
  text-align: right;
}
.device-details summary > .device-caption + svg:last-child {
  margin-left: 0;
}
.device-grid {
  padding: 0 18px 18px;
}
@container sax-content (max-width:679px) {
  .general-view {
    gap: 12px;
  }
  .device-details summary {
    min-height: 58px;
    padding: 10px 14px;
    gap: 8px;
  }
  .device-grid {
    padding: 0 8px 8px;
  }
}
@container sax-content (max-width:360px) {
  .device-details summary > svg:first-child {
    display: none;
  }
}

.device-grid {
  display: grid;
  gap: 20px;
  margin-top: 0;
  min-width: 0;
}
.general-view__gauges {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 20px;
}
.general-view__card {
  min-width: 0;
  padding: 24px;
  border: var(--ha-card-border-width, 1px) solid
    var(--ha-card-border-color, var(--divider-color, #e0e0e0));
  border-radius: var(--ha-card-border-radius, 12px);
  background: var(--ha-card-background, var(--card-background-color, #fff));
  box-shadow: var(--ha-card-box-shadow, none);
  color: var(--primary-text-color, #212121);
}
.general-view__card h2 {
  margin: 0 0 20px;
  font-size: 18px;
  font-weight: 500;
  line-height: 1.5;
}
.general-view__rows {
  display: grid;
  gap: 16px;
}
.general-view__rows .entity-control {
  border: 0;
  border-radius: 0;
  padding: 0 0 16px;
  border-bottom: 1px solid var(--divider-color, #e0e0e0);
  box-shadow: none;
}
.general-view__rows .entity-control:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}
.general-view__status {
  margin: 0;
  color: var(--secondary-text-color, #666);
  line-height: 1.6;
}
@container sax-content (min-width: 860px) {
  .device-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: 16px;
    margin-top: 0;
  }
  .general-view__gauges {
    grid-column: 1;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .general-view__gauges:has(> :only-child) {
    grid-template-columns: minmax(0, 1fr);
  }
  .general-view__card {
    padding: 18px;
  }
  .general-view__card--power {
    grid-column: 1;
  }
  .general-view__card--device {
    grid-column: 2;
    grid-row: 1 / span 2;
  }
  .device-grid:not(:has(.general-view__gauges)) .general-view__card--device,
  .device-grid:not(:has(.general-view__card--power))
    .general-view__card--device {
    grid-row: 1;
  }
  .device-grid:has(> :only-child),
  .device-grid:not(:has(.general-view__card--device)) {
    grid-template-columns: minmax(0, 1fr);
  }
  .general-view__card:only-child {
    grid-column: auto;
    grid-row: auto;
  }
  .general-view__card h2 {
    margin-bottom: 12px;
    font-size: 16px;
  }
  .general-view__rows {
    gap: 10px;
  }
  .general-view__rows .entity-control {
    padding: 0 0 10px;
  }
  .general-view__rows .entity-control:last-child {
    padding-bottom: 0;
  }
  .general-view__status {
    grid-column: 1 / -1;
  }
}
@media (max-width: 600px) {
  .device-grid {
    gap: 16px;
  }
  .general-view__gauges {
    gap: 16px;
  }
  .general-view__card {
    padding: 20px;
  }
}
</style>
