<script setup lang="ts">
import { computed, inject, ref, useId, watch, nextTick } from "vue";
import EnergySettings from "../components/EnergySettings.vue";
import SetupGuide from "../components/SetupGuide.vue";
import OverviewCards from "../components/OverviewCards.vue";
import DashboardIcon from "../components/DashboardIcon.vue";
import EntityControl from "../components/EntityControl.vue";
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
        energy: "Speicher und Energie",
        device: "System und Betrieb",
        details: "Gerätedetails",
        setup: "Einrichtungsassistent",
        batteryCycles: "Ladezyklen",
        calculated: "Errechnet",
        loading: "Die Entitäten werden geladen …",
        empty: "Für diese Ansicht sind keine Entitäten verfügbar.",
      }
    : {
        energy: "Battery and energy",
        device: "System and operation",
        details: "Device details",
        setup: "Setup assistant",
        batteryCycles: "Battery cycles",
        calculated: "Calculated",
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
  title: "energy" | "device";
  entities: readonly (readonly [EntityDomain, string])[];
}[] = [
  {
    title: "energy",
    entities: [
      ["sensor", "battery_capacity"],
      ["sensor", "energy_charged"],
      ["sensor", "energy_discharged"],
      ["sensor", "battery_cycles"],
      ["binary_sensor", "cell_calibration_active"],
      ["sensor", "next_cell_calibration"],
    ],
  },
  {
    title: "device",
    entities: [
      ["sensor", "sun_serial_number"],
      ["sensor", "sun_version_master"],
      ["sensor", "sun_version_gateway"],
      ["sensor", "storage_event_text"],
      ["sensor", "ic_control_mode_text"],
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
const canConfigure = computed(() => dashboard?.energy.value?.can_edit);
const settings = ref<InstanceType<typeof EnergySettings>>();
const guided = ref(false);
const view = ref<HTMLElement>();
watch(
  () => dashboard?.energy.value?.setup_pending,
  (pending) => {
    if (pending) guided.value = true;
  },
  { immediate: true },
);
function showGuide(show: boolean) {
  guided.value = show;
  void nextTick(() => {
    view.value
      ?.querySelector<HTMLElement>(
        show
          ? ".guide-head h2"
          : ".storage-soc summary, .energy-edit, .device-details summary",
      )
      ?.focus();
    view.value?.scrollIntoView?.({ block: "start" });
  });
}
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
    canConfigure.value ||
    cards.value.length > 0 ||
    [
      "soc",
      "storage_max_cell_temp",
      "charge_power",
      "discharge_power",
      "smartmeter_power",
    ].some((key) => dashboard?.entity("sensor", key)) ||
    dashboard?.entity("number", "max_soc") ||
    dashboard?.entity("sensor", "economics_current_import_price") ||
    dashboard?.entity("sensor", "economics_net_savings") ||
    dashboard?.entity("switch", "grid_serving_enabled"),
);
</script>

<template>
  <div class="general-view" ref="view">
    <SetupGuide
      v-if="guided && canConfigure"
      :hass="hass"
      :base-path="basePath"
      @done="showGuide(false)"
      @navigate="(event, target) => emit('navigate', event, target)"
    />
    <template v-else>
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
      <EnergySettings v-if="canConfigure" ref="settings" :hass="hass" />
      <details
        class="device-details sax-card"
        v-if="cards.length"
        ref="details"
      >
        <summary>
          <DashboardIcon name="device" />{{ text.details
          }}<span v-if="storageEvent" class="device-caption">{{
            storageEvent.displayValue
          }}</span
          ><DashboardIcon name="next" />
        </summary>
        <div class="device-grid">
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
      <button
        v-if="canConfigure && !settings?.editing"
        class="setup-start"
        type="button"
        @click="showGuide(true)"
      >
        {{ text.setup }}<DashboardIcon name="next" />
      </button>
    </template>
  </div>
</template>

<style>
.general-view {
  scroll-margin-top: 130px;
  display: grid;
  min-width: 0;
  gap: 12px;
}
.device-details {
  min-width: 0;
}
.setup-start {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 8px 12px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--sax-green);
  font: inherit;
  font-weight: 550;
  cursor: pointer;
}
.setup-start:hover {
  background: var(--sax-surface);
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
  display: grid;
  min-width: 0;
  border-top: 1px solid var(--divider-color, #dce5e5);
  padding: 16px 0;
}
.general-view__card {
  min-width: 0;
  padding-inline: 24px;
}
.general-view__card + .general-view__card {
  border-inline-start: 1px solid var(--sax-border);
}
.general-view__card h2 {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 550;
  line-height: 1.5;
  color: var(--sax-green, var(--primary-color));
}
.general-view__rows > .entity-value {
  min-height: 36px;
  padding-block: 7px;
}
.general-view__rows > * + * {
  border-top: 1px solid var(--divider-color, #dce5e5);
}
.general-view__rows .entity-control {
  padding: 4px 0 0;
}
.general-view__status {
  margin: 0;
  color: var(--secondary-text-color, #666);
  line-height: 1.6;
}
@container sax-content (min-width:680px) {
  .device-grid:has(> :nth-child(2)) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@container sax-content (max-width:679px) {
  .device-details summary {
    min-height: 58px;
    padding: 10px 14px;
    gap: 8px;
  }
  .general-view__card {
    padding-inline: 14px;
  }
  .general-view__card + .general-view__card {
    border-inline-start: 0;
    border-top: 1px solid var(--sax-border);
    padding-top: 14px;
    margin-top: 8px;
  }
}
@container sax-content (max-width:360px) {
  .device-details summary > svg:first-child {
    display: none;
  }
}
</style>
