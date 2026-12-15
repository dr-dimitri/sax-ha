<script setup lang="ts">
import { computed, inject, ref, watch } from "vue";
import { SAX_DASHBOARD_KEY, type DashboardEntity } from "../ha";
import {
  finiteValue,
  formatSavingsNumber,
  useSavingsStatistics,
} from "../savings";
import { displayTime } from "../time";
import type { HomeAssistant } from "../types";
import { useBatteryStyle } from "../batteryStyle";
import EntityGauge from "./EntityGauge.vue";
import EnergyFlow from "./EnergyFlow.vue";
import { displayPower, watts } from "../energy-flow";
import BatteryLevel from "./BatteryLevel.vue";
import DashboardIcon from "./DashboardIcon.vue";
import MetricReading from "./MetricReading.vue";
import type { PagePath } from "../tabs";
import EntityControl from "./EntityControl.vue";

const props = defineProps<{
  hass?: HomeAssistant;
  entryId?: string;
  basePath?: string;
}>();
defineEmits<{ navigate: [event: MouseEvent, target: string] }>();
const dashboard = inject(SAX_DASHBOARD_KEY)!;
const { variant, cycle, temporary } = useBatteryStyle(() => props.entryId);
const de = computed(() => dashboard.language.value === "de");
const text = computed(() =>
  de.value
    ? {
        change: "Speicherbild wechseln",
        styles: {
          ring: "Leuchtring",
          glass: "Glasgehäuse",
          segments: "Lichtsegmente",
        },
        temporary: "Der Browser konnte die Bildauswahl nicht speichern.",
        low: "Niedrig",
        medium: "Mittel",
        high: "Hoch",
        charging: "Lädt mit",
        discharging: "Entlädt mit",
        idle: "Weder Ladung noch Entladung",
        limit: "Ladegrenze",
        feed: "Einspeisung",
        draw: "Netzbezug",
        grid: "Netzleistung",
        temperature: "Zelltemperatur",
        tariff: "Strompreis",
        pause: "Ladepause",
        off: "Aus",
        active: "Jetzt aktiv",
        today: "Bilanz heute",
        missing: "Nicht verfügbar",
        loading: "Wird geladen …",
        unknown: "Unbekannt",
        partial: "Daten unvollständig",
        setup: "Tarif einrichten",
        disabled: "Deaktiviert",
      }
    : {
        change: "Change battery image",
        styles: {
          ring: "Light ring",
          glass: "Glass case",
          segments: "Light segments",
        },
        temporary: "The browser could not save the image choice.",
        low: "Low",
        medium: "Medium",
        high: "High",
        charging: "Charging at",
        discharging: "Discharging at",
        idle: "No power flow",
        limit: "Charge limit",
        feed: "Grid export",
        draw: "Grid import",
        grid: "Grid power",
        temperature: "Cell temperature",
        tariff: "Electricity price",
        pause: "Charging pause",
        off: "Off",
        active: "Active now",
        today: "Net savings today",
        missing: "Unavailable",
        loading: "Loading …",
        unknown: "Unknown",
        partial: "Incomplete data",
        setup: "Set up tariff",
        disabled: "Disabled",
      },
);
const imageLabel = computed(
  () => text.value.change + " · " + text.value.styles[variant.value],
);
const sensor = (key: string) => computed(() => dashboard.entity("sensor", key));
const soc = sensor("soc");
const grid = sensor("smartmeter_power");
const temp = sensor("storage_max_cell_temp");
const limit = computed(() => dashboard.entity("number", "max_soc"));
const editor = ref<HTMLDetailsElement>();
function closeLimit() {
  const details = editor.value;
  if (!details?.open) return;
  if (
    details.matches(":focus-within") ||
    document.activeElement === document.body
  )
    details.querySelector("summary")?.focus({ preventScroll: true });
  details.open = false;
}
watch(
  [editor, () => limit.value?.pending || limit.value?.error],
  ([details, feedback]) => {
    if (feedback && details) details.open = true;
  },
);
const charging = sensor("charge_power");
const discharging = sensor("discharge_power");
const price = sensor("economics_current_import_price");
const net = sensor("economics_net_savings");
const status = sensor("economics_status");
const disabled = computed(
  () => status.value?.available && status.value.state?.state === "disabled",
);
const pause = computed(() =>
  dashboard.entity("switch", "grid_serving_enabled"),
);
const active = computed(() =>
  dashboard.entity("binary_sensor", "grid_serving_active"),
);
const start = computed(() => dashboard.entity("time", "grid_serving_start"));
const end = computed(() => dashboard.entity("time", "grid_serving_end"));
const numeric = (entity: DashboardEntity | null) =>
  entity?.available ? finiteValue(entity.state?.state) : null;
const reading = (entity: DashboardEntity) =>
  entity.available && numeric(entity) === null
    ? text.value.unknown
    : entity.displayValue;
const level = computed(() => numeric(soc.value));
const displayLevel = computed(() => {
  const value = level.value;
  if (value === null || value < 0 || value > 100) return "–";
  return (
    formatSavingsNumber(value, props.hass, Number.isInteger(value) ? 0 : 1) ??
    "–"
  );
});
const gridValue = computed(() => numeric(grid.value));
const gridLabel = computed(() => {
  const value = gridValue.value;
  return value === null || value === 0
    ? text.value.grid
    : value < 0
      ? text.value.feed
      : text.value.draw;
});
function power(entity: DashboardEntity): string {
  const value = numeric(entity);
  if (value === null) return reading(entity);
  const w = watts(entity.state);
  return w === null ? entity.displayValue : displayPower(w, props.hass);
}
const flow = computed(() => {
  const charge = numeric(charging.value),
    discharge = numeric(discharging.value);
  if (charge !== null && charge > 0 && !(discharge !== null && discharge > 0))
    return text.value.charging + " " + power(charging.value!);
  if (discharge !== null && discharge > 0 && !(charge !== null && charge > 0))
    return text.value.discharging + " " + power(discharging.value!);
  if (charge === 0 && discharge === 0) return text.value.idle;
  // REQ-VUE-GENERAL: preserve the readings when the direction is ambiguous.
  return [charging.value, discharging.value]
    .filter((entity): entity is DashboardEntity => Boolean(entity))
    .map((entity) => entity.name + " " + reading(entity))
    .join(" · ");
});
function clock(entity: DashboardEntity | null) {
  return displayTime(entity?.available ? entity.state?.state : undefined);
}
const pauseTime = computed(() => {
  const enabled = pause.value?.available ? pause.value.state?.state : null;
  if (enabled === "off") return text.value.off;
  if (enabled !== "on") return text.value.missing;
  const from = clock(start.value),
    to = clock(end.value);
  return from && to ? from + " – " + to : text.value.missing;
});
// REQ-VUE-GENERAL: use the same Recorder calendar period as the savings page.
const statistics = useSavingsStatistics(
  () => props.hass,
  () => props.entryId,
  () => (disabled.value ? undefined : net.value?.metadata.entity_id),
);
const today = computed(() => {
  if (disabled.value) return text.value.disabled;
  const result = statistics.data.value;
  if (statistics.loading.value) return text.value.loading;
  if (
    !net.value?.available ||
    result?.status !== "ok" ||
    result.entity_id !== net.value.metadata.entity_id
  )
    return text.value.missing;
  const amount = formatSavingsNumber(result.periods.day.change, props.hass);
  return amount === null ? text.value.missing : amount + " €";
});
const shortcuts = computed(() => {
  const items: {
    path: PagePath;
    icon: "tariff" | "sun" | "savings";
    label: string;
    value: string;
    note?: string | null;
  }[] = [];
  if (price.value) {
    const value = formatSavingsNumber(numeric(price.value), props.hass);
    items.push({
      path: "stromtarif",
      icon: "tariff",
      label: text.value.tariff,
      value:
        value !== null
          ? value + " ct/kWh"
          : disabled.value
            ? text.value.setup
            : reading(price.value),
    });
  }
  if (pause.value)
    items.push({
      path: "netzdienliches-laden",
      icon: "sun",
      label: text.value.pause,
      value: pauseTime.value,
      note:
        active.value?.available && active.value.state?.state === "on"
          ? text.value.active
          : null,
    });
  if (net.value)
    items.push({
      path: "ersparnis",
      icon: "savings",
      label: text.value.today,
      value: today.value,
      note:
        !disabled.value &&
        !statistics.loading.value &&
        status.value &&
        status.value.state?.state !== "active" &&
        today.value !== text.value.missing
          ? text.value.partial
          : null,
    });
  return items;
});
const hasBattery = computed(
  () => soc.value || grid.value || temp.value || limit.value || flow.value,
);
const href = (path: PagePath) =>
  (props.basePath ?? "/sax-power-vue") + "/" + path;
</script>
<template>
  <div class="overview" v-if="hasBattery || shortcuts.length">
    <div v-if="hasBattery" class="storage-summary sax-card">
      <div class="storage-main">
        <div class="storage-info">
          <details v-if="soc" class="storage-soc">
            <summary>
              <span>{{ soc.name }}<DashboardIcon name="next" /></span>
              <MetricReading
                class="storage-level"
                :class="{ 'storage-level--missing': level === null }"
                :value="reading(soc)"
              />
            </summary>
            <EntityGauge
              entity-key="soc"
              :maximum="100"
              :segments="[
                { from: 0, color: 'red', label: text.low },
                { from: 20, color: 'yellow', label: text.medium },
                { from: 50, color: 'green', label: text.high },
              ]"
            />
          </details>
          <div v-if="flow" class="storage-flow">
            <DashboardIcon name="power" />{{ flow }}
          </div>
          <details v-if="limit" class="storage-limit" ref="editor">
            <summary>
              {{ text.limit }} {{ reading(limit) }}<DashboardIcon name="next" />
            </summary>
            <EntityControl
              class="sax-card"
              domain="number"
              entity-key="max_soc"
              @applied="closeLimit"
            />
          </details>
          <div class="storage-facts" v-if="temp">
            <span
              ><DashboardIcon name="temperature" />{{ text.temperature }}</span
            ><MetricReading :value="reading(temp)" />
          </div>
        </div>
        <EnergyFlow
          v-if="grid || soc || flow"
          :hass="hass"
          :grid-label="gridLabel"
          :grid-reading="grid ? power(grid) : '–'"
        >
          <BatteryLevel
            v-if="level !== null"
            width="324"
            height="294"
            :value="level"
            :variant="variant"
            :display="displayLevel"
          />
          <g v-else>
            <rect
              x="76"
              y="46"
              width="172"
              height="203"
              rx="26"
              fill="var(--sax-surface)"
              stroke="var(--sax-muted)"
              stroke-width="3"
            />
            <text
              x="162"
              y="165"
              text-anchor="middle"
              fill="currentColor"
              font-size="54"
              >–</text
            >
          </g>
        </EnergyFlow>
        <button
          v-if="level !== null"
          type="button"
          class="battery-cycle"
          :aria-label="imageLabel"
          :title="imageLabel"
          @click="cycle"
        >
          <DashboardIcon name="cycle" />
        </button>
      </div>
      <p v-if="temporary" class="battery-warning" role="status">
        {{ text.temporary }}
      </p>
    </div>
    <div v-if="shortcuts.length" class="overview-links">
      <a
        v-for="item in shortcuts"
        class="sax-card"
        :key="item.path"
        :href="href(item.path)"
        @click="$emit('navigate', $event, href(item.path))"
      >
        <DashboardIcon :name="item.icon" badge />
        <span class="overview-value"
          ><span>{{ item.label }}</span
          ><MetricReading :value="item.value" /><span v-if="item.note">{{
            item.note
          }}</span></span
        >
        <DashboardIcon name="next" />
      </a>
    </div>
  </div>
</template>
<style>
.overview {
  --inset: clamp(18px, 3cqi, 36px);
  display: grid;
  gap: 18px;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
}
.overview > *,
.storage-info,
.storage-facts > *,
.overview-value {
  min-width: 0;
}
.storage-summary {
  display: flex;
  flex-direction: column;
  background: linear-gradient(
    112deg,
    color-mix(in srgb, #00bb85 5%, var(--sax-surface)),
    color-mix(in srgb, #00b09c 19%, var(--sax-surface))
  );
  border-color: color-mix(in srgb, #00bb85 14%, var(--sax-border));
}
.storage-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  position: relative;
  padding: 8px var(--inset);
  gap: 12px;
}
.storage-main::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    repeating-linear-gradient(26deg, transparent 0 23px, #559a8e18 23px 24px),
    repeating-linear-gradient(-26deg, transparent 0 23px, #559a8e18 23px 24px);
  mask-image: linear-gradient(90deg, transparent 28%, #000);
  pointer-events: none;
}
.storage-info {
  width: 34%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 5px;
}
.storage-soc {
  max-width: 100%;
}
.storage-soc summary {
  cursor: pointer;
  list-style: none;
  overflow-wrap: anywhere;
}
.storage-soc summary::-webkit-details-marker {
  display: none;
}
.storage-soc summary > span {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 17px;
  font-weight: 500;
}
.storage-soc summary svg {
  width: 16px;
  transform: rotate(90deg);
}
.storage-soc[open] summary svg {
  transform: rotate(-90deg);
}
.storage-soc[open] .storage-level {
  font-size: 30px;
}
.storage-level {
  display: block;
  margin-top: 8px;
  font-size: clamp(40px, 6.8cqi, 80px);
  letter-spacing: -0.06em;
  line-height: 1.05;
  font-weight: 550;
}
.storage-level--missing {
  font-size: 23px;
  letter-spacing: -0.03em;
}
.storage-flow,
.storage-facts span,
.storage-limit summary,
.device-details summary,
.device-caption {
  display: flex;
  align-items: center;
  gap: 7px;
}
.storage-flow {
  /* REQ-VUE-ENERGY-FLOW: each separate reading can wrap in the side column. */
  min-block-size: 4lh;
  line-height: 1.25;
  overflow-wrap: anywhere;
  max-width: 100%;
  color: var(--sax-green);
  font-size: 16px;
  font-weight: 500;
}
.storage-flow svg {
  fill: currentColor;
  width: 17px;
}
.storage-limit {
  max-width: 100%;
}
.storage-limit summary,
.device-details summary {
  cursor: pointer;
  font-weight: 500;
  min-height: 44px;
  list-style: none;
}
.storage-limit summary::-webkit-details-marker,
.device-details summary::-webkit-details-marker {
  display: none;
}
.storage-limit summary {
  width: fit-content;
  padding: 0 12px;
  border-radius: 12px;
  background: var(--sax-surface);
  border: 1px solid var(--sax-border);
}
.storage-limit summary svg {
  width: 16px;
}
.storage-limit[open] summary svg,
.device-details[open] summary > svg:last-child {
  transform: rotate(90deg);
}
.storage-limit[open] .entity-control {
  margin-top: 12px;
}
.storage-main:has(.storage-limit[open]) {
  padding: 18px var(--inset);
}
.storage-main:has(.storage-limit[open]) .storage-info {
  width: 100%;
}
.battery-cycle {
  position: absolute;
  top: 3px;
  right: 3px;
  display: grid;
  place-items: center;
  background: transparent;
  color: var(--sax-muted);
  border: 0;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  padding: 0;
  cursor: pointer;
  font: inherit;
}
.battery-cycle:hover,
.battery-cycle:focus-visible {
  background: color-mix(in srgb, var(--sax-green) 10%, transparent);
  color: var(--sax-green);
}
.battery-cycle svg {
  width: 18px;
  height: 18px;
}
.battery-warning {
  margin: 0 var(--inset) 12px;
}
.storage-main:has(.storage-limit[open]) :is(.energy-flow, .battery-cycle) {
  display: none;
}
.storage-facts {
  margin-top: 17px;
}
.storage-facts span,
.overview-value span {
  color: var(--sax-muted);
  font-size: 14px;
  letter-spacing: 0;
}
.storage-facts .dashboard-icon {
  width: 17px;
}
.storage-facts strong,
.overview-value strong {
  display: block;
  margin-top: 3px;
  font-size: clamp(22px, 2.7cqi, 29px);
  font-weight: 500;
  letter-spacing: -0.035em;
}
.overview-links {
  display: grid;
  grid-auto-rows: 1fr;
  gap: 14px;
}
.overview-links a {
  display: flex;
  align-items: center;
  gap: clamp(12px, 1.8cqi, 22px);
  padding: 16px clamp(14px, 2.4cqi, 26px);
  text-decoration: none;
  color: inherit;
  min-height: 88px;
}
.overview-links a:hover,
.storage-limit summary:hover,
.device-details summary:hover {
  background: color-mix(in srgb, var(--sax-green) 5%, var(--sax-surface));
}
.overview-links a > svg:last-child,
.device-details summary > svg:last-child {
  color: var(--sax-muted);
  margin-left: auto;
}
@container sax-content (min-width:1010px) {
  .overview:has(> :nth-child(2)) {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  }
}
@container sax-content (min-width:680px) and (max-width:1009px) {
  .overview-links {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }
  .overview-links a {
    padding: 10px;
    gap: 8px;
  }
  .overview-value strong {
    font-size: 20px;
  }
}
@container sax-content (max-width:679px) {
  .overview {
    gap: 12px;
  }
  .storage-main {
    padding-top: 18px;
    flex-direction: column;
    align-items: stretch;
  }
  .energy-flow {
    width: 100%;
    align-self: center;
    flex: auto;
  }
  .storage-info {
    width: 100%;
    gap: 2px 7px;
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
  }
  .storage-info:has(.storage-limit[open], .storage-soc[open]) {
    display: flex;
    align-items: start;
  }
  .storage-soc {
    grid-column: 1;
    grid-row: 1;
    padding-right: 4px;
  }
  .storage-flow {
    min-block-size: 2lh;
    grid-row: 2;
    grid-column: 1/-1;
  }
  .storage-limit {
    grid-column: 2;
    grid-row: 1;
    margin: 24px 0 0;
  }
  .storage-facts {
    margin: 0;
    grid-column: 1/-1;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .storage-level:not(.storage-level--missing) {
    font-size: clamp(36px, 11cqi, 54px);
  }
  .storage-soc summary > span,
  .storage-flow {
    font-size: 14px;
  }
  .storage-limit summary {
    font-size: 14px;
    padding: 4px 8px;
    gap: 3px;
  }
  .storage-facts strong {
    font-size: 16px;
    margin: 0;
  }
  .overview-links {
    gap: 9px;
  }
  .overview-links a {
    padding: 11px 16px;
    min-height: 76px;
  }
  .overview-value strong {
    font-size: 20px;
  }
}
@container sax-content (max-width:340px) {
  .storage-info {
    display: flex;
    align-items: start;
  }
  .storage-limit {
    margin-top: 0;
  }
}
@container sax-content (max-width:360px) {
  .storage-facts span svg {
    display: none;
  }
  .storage-flow {
    font-size: 13px;
    gap: 4px;
  }
}
</style>
