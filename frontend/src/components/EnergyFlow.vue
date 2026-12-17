<script setup lang="ts">
import { computed, inject } from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import {
  BALANCE_TOLERANCE_W,
  displayPower,
  type EnergyBalance,
  type Endpoint,
  type Route,
} from "../energy-flow";
import type { HomeAssistant } from "../types";
import EnergySymbols from "./EnergySymbols.vue";
import MetricReading from "./MetricReading.vue";

const props = defineProps<{
  hass?: HomeAssistant;
  balance: EnergyBalance;
  gridLabel: string;
  gridReading: string;
}>();
const dashboard = inject(SAX_DASHBOARD_KEY)!;
const de = computed(() => dashboard.language.value === "de");
const sources = computed(() => dashboard.energy.value?.sources);
const balance = computed(() => props.balance);
const pv = computed(() => !!sources.value?.pv.length);
const ev = computed(() => !!sources.value?.wallboxes.length);
const expanded = computed(() => pv.value || ev.value);
const labels = computed(() => {
  const returning = (balance.value.ev ?? 0) < 0;
  const many = (sources.value?.wallboxes.length ?? 0) > 1;
  const includesCar =
    balance.value.deviation?.kind === "ev" && balance.value.home !== null;
  const home = de.value ? "Hausverbrauch" : "Home use";
  return {
    pv: de.value ? "PV-Produktion" : "Solar production",
    ev: de.value
      ? (many ? "Wallboxen" : "Wallbox") + (returning ? " · Abgabe" : "")
      : (many ? "Chargers" : "Charger") + (returning ? " · Supply" : ""),
    battery: de.value ? "Speicher" : "Battery",
    grid: props.gridLabel,
    unknown: de.value ? "Quelle unbekannt" : "Unknown source",
    home: includesCar ? (de.value ? "Haus + Auto" : "Home + EV") : home,
  };
});
const nodes = computed(() => {
  const keys: Exclude<Endpoint, "battery">[] = ["grid", "home"];
  if (pv.value) keys.push("pv");
  if (ev.value) keys.push("ev");
  return keys.map((key) => {
    const top = key === "pv" || key === "ev";
    const left = key === "pv" || key === "grid";
    const value = balance.value[key];
    return {
      key,
      top,
      left,
      x: left ? 78 : 402,
      y: top ? 122 : expanded.value ? 330 : 214,
      size: expanded.value ? 112 : 132,
      reading:
        key === "grid"
          ? props.gridReading
          : value === null
            ? "–"
            : displayPower(value, props.hass),
    };
  });
});

// Each curve has a single intermediate vertex for a persistent direction marker.
// Reversed flows share the same geometry, including V2H and V2G.
const curves: Record<string, string> = {
  "pv-grid": "M78 164V220V279",
  "pv-ev": "M115 106H240H366",
  "pv-battery": "M104 153Q133 155 150 161T216 184",
  "battery-ev": "M264 184Q292 171 329 162T375 153",
  "grid-battery": "M97 356Q164 356 197 324T226 272",
  "battery-home": "M254 272Q259 305 287 329T372 351",
  "grid-home": "M109 366H240H369",
  "pv-home": "M102 134C231 134 342 113 342 203S335 318 375 330",
  "grid-ev": "M98 331C152 305 347 364 347 278S342 177 382 158",
  "ev-home": "M402 164V220V284",
};
const triangle: Record<string, string> = {
  "grid-battery": "M100 245Q172 244 197 216T221 164",
  "battery-home": "M259 164Q263 197 289 219T368 241",
  "grid-home": "M108 255H240H366",
};
function geometry(route: Route) {
  // REQ-VUE-ENERGY-FLOW: Start unmatched SAX flows in open space,
  // so the arrow cannot be mistaken for a measured PV or vehicle supply.
  if (route.from === "unknown") {
    const grid = route.to === "grid";
    const x = grid ? 24 : expanded.value ? 110 : 85;
    const y = expanded.value ? 224 : grid ? 106 : 94;
    return {
      d: grid ? `M${x + 6} ${y + 15}l14 31 14 31` : `M${x + 16} ${y}h27h32`,
      reverse: false,
      origin: { x, y },
    };
  }
  const paths = expanded.value ? curves : triangle;
  const forward = paths[route.from + "-" + route.to];
  return {
    d: forward || paths[route.to + "-" + route.from],
    reverse: !forward,
    origin: null,
  };
}
const paths = computed(() =>
  balance.value.routes.map((route) => ({ ...route, ...geometry(route) })),
);
const note = computed(() => {
  const { deviation, estimated } = balance.value;
  if (deviation) {
    const difference = de.value
      ? `Abweichung über ${BALANCE_TOLERANCE_W} W`
      : `Difference over ${BALANCE_TOLERANCE_W} W`;
    if (deviation.kind === "unclear") {
      if (!expanded.value) return difference;
      const cause = de.value ? "Ursache unklar" : "Cause unclear";
      const estimate = de.value ? "Wege geschätzt" : "Estimated flows";
      return [difference, cause, ...(estimated ? [estimate] : [])].join(" · ");
    }
    const number =
      (sources.value?.wallboxes.length ?? 0) > 1 && deviation.kind === "ev"
        ? " " + (deviation.index + 1)
        : "";
    const device =
      deviation.kind === "pv"
        ? de.value
          ? "PV-Wert"
          : "Solar reading"
        : (de.value ? "Wallbox" : "Charger") + number;
    return de.value
      ? `${device} ausgeblendet · ${difference}`
      : `${device} hidden · ${difference}`;
  }
  if (estimated && (!balance.value.pv || !balance.value.home))
    return de.value
      ? "Rechnerische Verteilung auf die Verbraucher"
      : "Estimated distribution among loads";
  if (estimated)
    return de.value
      ? "Rechnerische Verteilung · PV zuerst für das Haus"
      : "Estimated distribution · Solar supplies the home first";
  if (balance.value.home !== null) return "";
  if (!pv.value && sources.value && sources.value.pv_mode === "unmetered")
    return de.value
      ? "Für den Hausverbrauch fehlt die PV-Messung."
      : "A solar reading is needed for home use.";
  return de.value
    ? "Leistungsbilanz unvollständig"
    : "Incomplete power readings";
});
</script>

<template>
  <div class="energy-flow" :class="{ 'energy-flow--expanded': expanded }">
    <div class="energy-stage">
      <svg
        class="energy-diagram"
        :viewBox="expanded ? '0 0 480 452' : '0 0 480 348'"
        aria-hidden="true"
      >
        <EnergySymbols />
        <defs>
          <marker
            v-for="direction in ['forward', 'reverse']"
            :key="direction"
            :id="'flow-' + direction"
            markerUnits="userSpaceOnUse"
            markerWidth="20"
            markerHeight="20"
            refX="10"
            refY="10"
            orient="auto"
          >
            <path
              :d="
                direction === 'forward' ? 'M6 3L14 10L6 17' : 'M14 3L6 10L14 17'
              "
              stroke="currentColor"
              fill="none"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </marker>
        </defs>
        <g
          v-for="route in paths"
          :key="route.from + route.to"
          class="energy-route"
          :class="'energy-route--' + route.from"
          :data-flow="route.from + '-' + route.to"
          :style="{
            '--speed':
              Math.max(0.68, 1.66 - Math.sqrt(route.watts) * 0.014) + 's',
          }"
        >
          <text
            v-if="route.origin"
            :x="route.origin.x"
            :y="route.origin.y"
            fill="currentColor"
            text-anchor="middle"
            dominant-baseline="central"
            stroke="none"
            font-size="26"
            font-weight="600"
          >
            ?
          </text>
          <path :d="route.d" stroke-width="14" opacity=".1" />
          <path :d="route.d" stroke-width="5" opacity=".68" />
          <path :d="route.d" stroke-width="1.5" stroke="white" opacity=".55" />
          <path
            :d="route.d"
            class="energy-pulses"
            :class="{ 'energy-pulses--reverse': route.reverse }"
          />
          <path
            :d="route.d"
            stroke="none"
            :marker-mid="
              route.reverse ? 'url(#flow-reverse)' : 'url(#flow-forward)'
            "
          />
        </g>
        <use
          v-for="node in nodes"
          :key="node.key"
          :href="'#sp-' + node.key"
          :x="node.x - node.size / 2"
          :y="node.y - node.size * 0.4625"
          :width="node.size"
          :height="node.size * 0.925"
        />
        <g
          :transform="
            expanded
              ? 'translate(154 147) scale(.531)'
              : 'translate(131 13) scale(.673)'
          "
        >
          <slot />
        </g>
      </svg>
      <div
        v-for="node in nodes"
        :key="node.key"
        class="energy-reading"
        :class="[
          'energy-' + node.key,
          {
            'energy-reading--top': node.top,
            'energy-reading--left': node.left,
          },
        ]"
      >
        <span>{{ labels[node.key] }}</span
        ><MetricReading :value="node.reading" />
      </div>
    </div>
    <div class="energy-description">
      <span v-for="path in paths" :key="path.from + path.to"
        >{{ labels[path.from] }} → {{ labels[path.to] }}
        {{ displayPower(path.watts, hass) }}.
      </span>
    </div>
    <small class="energy-note" role="status">{{ note }}</small>
  </div>
</template>

<style>
.energy-flow {
  position: relative;
  flex: 1;
  min-width: 0;
  max-width: 540px;
  container-type: inline-size;
}
.energy-stage {
  position: relative;
}
.energy-diagram {
  display: block;
  width: 100%;
  overflow: visible;
}
.energy-reading {
  position: absolute;
  right: 0;
  bottom: 1.5%;
  text-align: center;
  display: grid;
  width: 33%;
  font-size: clamp(12px, 3.3cqi, 16px);
  line-height: 1.22;
  letter-spacing: -0.015em;
  overflow-wrap: anywhere;
}
.energy-reading--top {
  top: 2%;
  bottom: auto;
}
.energy-reading--left {
  left: 0;
  right: auto;
}
.energy-reading span {
  color: var(--primary-text-color, #29474d);
}
.energy-reading strong {
  font-weight: 550;
  font-size: clamp(17px, 5.1cqi, 25px);
  letter-spacing: -0.04em;
}
.energy-reading strong:not(:has(small)) {
  font-size: clamp(13px, 3.7cqi, 18px);
}
.energy-reading .metric-reading small {
  font-size: 0.72em;
}
.energy-note {
  /* REQ-VUE-ENERGY-FLOW: a change in the balance must not move the diagram. */
  display: block;
  min-block-size: 1lh;
  text-align: center;
  font-size: 13px;
  margin-top: 4px;
  color: var(--sax-muted);
  text-wrap: balance;
}
.energy-note:empty {
  visibility: hidden;
}
.energy-description {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.energy-route {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.energy-route--grid {
  color: #217dd5;
}
.energy-route--battery {
  color: #00ab79;
}
.energy-route--pv {
  color: #f2a014;
}
.energy-route--ev {
  color: #9563ea;
}
.energy-route--unknown {
  color: var(--sax-muted);
}
.energy-pulses {
  stroke-width: 9;
  stroke-dasharray: 0.1 62;
  animation: sax-flow var(--speed) linear infinite;
}
.energy-pulses--reverse {
  animation-direction: reverse;
}
@keyframes sax-flow {
  to {
    stroke-dashoffset: -62.1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .energy-pulses {
    display: none;
  }
}
@container (max-width:380px) {
  .energy-flow--expanded .energy-note {
    min-block-size: 2lh;
  }
  .energy-reading {
    width: 39%;
    right: -2%;
  }
  .energy-reading--left {
    left: -2%;
    right: auto;
  }
  .energy-reading--top {
    top: auto;
    bottom: 84%;
  }
  .energy-reading:not(.energy-reading--top) {
    bottom: -3%;
    width: 33.333%;
    font-size: clamp(11px, 3.8cqi, 12px);
  }
  .energy-stage {
    margin-block: 14px;
  }
}
@container (max-width:280px) {
  .energy-flow--expanded .energy-stage {
    margin-top: 24px;
  }
  .energy-reading:not(.energy-reading--top) {
    bottom: -5%;
  }
  .energy-reading strong {
    font-size: 16px;
  }
}
</style>
