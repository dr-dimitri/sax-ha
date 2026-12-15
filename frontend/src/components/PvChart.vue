<script setup lang="ts">
import { computed, ref } from "vue";
import type { PvSnapshot } from "../pv-forecast";
import { formatSavingsDate, formatSavingsNumber } from "../savings";
import type { HomeAssistant } from "../types";
import DashboardIcon from "./DashboardIcon.vue";

const props = defineProps<{
  data: PvSnapshot;
  hass: HomeAssistant;
  de: boolean;
}>();
const day = ref(0);
const days = computed(() => props.data.forecast?.days ?? []);
const labels = computed(() =>
  props.de ? ["Heute", "Morgen"] : ["Today", "Tomorrow"],
);
function time(ms: number, offset = false) {
  return formatSavingsDate(new Date(ms).toISOString(), props.hass, {
    timeZone: props.data.time_zone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    ...(offset && { timeZoneName: "shortOffset" }),
  });
}
const chart = computed(() => {
  const start = Date.parse(days.value[day.value]);
  const end = Date.parse(days.value[day.value + 1]);
  const width = end - start;
  const rows = (props.data.forecast?.hours ?? []).flatMap((row) => {
    const from = Date.parse(row.start);
    const left = Math.max(start, from),
      right = Math.min(end, from + 3600000);
    if (right <= left) return [];
    return [
      {
        left,
        right,
        kw: row.kw,
        x: (100 * (left - start)) / width,
        width: (100 * (right - left)) / width,
      },
    ];
  });
  const peak = rows.reduce<(typeof rows)[number] | null>(
    (max, row) => ((row.kw ?? 0) > (max?.kw ?? 0) ? row : max),
    null,
  );
  const max = Math.max(1, Math.ceil(peak?.kw ?? 0));
  const ticks = Array.from({ length: 5 }, (_, i) =>
    time(start + (i * width) / 4),
  );
  return {
    rows,
    peak,
    max,
    ticks,
    complete:
      rows.at(-1)?.right === end &&
      rows.every(
        (row, i) =>
          row.kw !== null && row.left === (i ? rows[i - 1].right : start),
      ),
  };
});
</script>

<template>
  <section class="sax-card pv-chart">
    <div class="pv-chart-head">
      <h2 class="card-heading">
        <DashboardIcon name="chart" />{{ de ? "PV-Leistung" : "PV power" }}
      </h2>
      <div class="pv-days">
        <button
          type="button"
          v-for="(label, i) in labels"
          :key="i"
          :aria-pressed="day === i"
          @click="day = i"
        >
          {{ label }}
        </button>
      </div>
    </div>
    <p v-if="!chart.complete">
      {{
        de
          ? "Für diesen Tag fehlen Stundenwerte."
          : "Hourly data is incomplete for this day."
      }}
    </p>
    <template v-else>
      <div class="pv-plot" aria-hidden="true">
        <span>{{ chart.max }} kW</span
        ><span>{{ formatSavingsNumber(chart.max / 2, hass, 1) }}</span
        ><span>0</span>
        <div class="pv-bars">
          <div
            v-for="row in chart.rows"
            :key="row.left"
            :title="
              time(row.left, true) +
              ' · ' +
              formatSavingsNumber(row.kw, hass) +
              ' kW'
            "
            :style="{
              left: row.x + '%',
              width: row.width + '%',
              height: (100 * (row.kw ?? 0)) / chart.max + '%',
            }"
          ></div>
        </div>
        <div class="pv-axis">
          <span v-for="(tick, i) in chart.ticks" :key="i">{{ tick }}</span>
        </div>
      </div>
      <p v-if="chart.peak" class="pv-peak">
        {{ de ? "Höchste Leistung" : "Peak power" }}
        <strong>{{ formatSavingsNumber(chart.peak.kw, hass) }} kW</strong> ·
        {{ time(chart.peak.left) }} – {{ time(chart.peak.right) }}
      </p>
      <details>
        <summary>{{ de ? "Stundenwerte" : "Hourly values" }}</summary>
        <table>
          <thead>
            <tr>
              <th>{{ de ? "Beginn" : "Start" }}</th>
              <th>{{ de ? "Leistung" : "Power" }}</th>
              <th>{{ de ? "Ertrag" : "Yield" }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in chart.rows" :key="row.left">
              <td>{{ time(row.left, true) }}</td>
              <td>{{ formatSavingsNumber(row.kw, hass) }} kW</td>
              <td>
                {{
                  formatSavingsNumber(
                    ((row.kw ?? 0) * (row.right - row.left)) / 3600000,
                    hass,
                  )
                }}
                kWh
              </td>
            </tr>
          </tbody>
        </table>
      </details>
    </template>
    <p class="pv-hint">
      {{ de ? "Wetterdaten von" : "Weather data by" }}
      <a
        target="_blank"
        rel="noopener noreferrer"
        href="https://open-meteo.com/"
        >Open-Meteo</a
      >
      ·
      <a
        target="_blank"
        rel="noopener noreferrer"
        href="https://creativecommons.org/licenses/by/4.0/"
        >CC BY 4.0</a
      >
    </p>
  </section>
</template>

<style>
.pv-chart-head,
.pv-days,
.pv-axis {
  display: flex;
  align-items: center;
}
.pv-chart-head {
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
}
.pv-chart-head h2 {
  margin: 0;
}
.pv-days {
  gap: 4px;
}
.pv-chart .pv-days button[aria-pressed="true"] {
  color: var(--text-primary-color);
  background: var(--sax-green);
}
.pv-plot {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-rows: 1fr 1fr 1fr auto;
  column-gap: 10px;
  height: 184px;
  margin-top: 22px;
  color: var(--sax-muted);
  font-size: 12px;
}
.pv-plot > span {
  grid-column: 1;
  text-align: right;
}
.pv-plot > span:nth-child(2) {
  align-self: center;
}
.pv-plot > span:nth-child(3) {
  align-self: end;
}
.pv-bars {
  grid-column: 2;
  grid-row: 1/4;
  position: relative;
  background: linear-gradient(
    to bottom,
    transparent calc(50% - 0.5px),
    var(--sax-border) 50%,
    transparent calc(50% + 0.5px)
  );
  border-block: 1px solid var(--sax-border);
  margin: 7px 0;
}
.pv-bars > div {
  position: absolute;
  bottom: 0;
  background: linear-gradient(#ffbd46, #e38819);
  border-inline: 1px solid var(--sax-surface);
  border-radius: 4px 4px 0 0;
}
.pv-axis {
  grid-column: 2;
  justify-content: space-between;
}
.pv-chart summary {
  min-height: 44px;
  line-height: 44px;
  cursor: pointer;
  color: var(--sax-green);
  font-weight: 550;
}
.pv-chart table {
  width: 100%;
  text-align: right;
  border-collapse: collapse;
  font-size: 13px;
}
.pv-chart :is(td, th) {
  padding: 6px 0;
  border-bottom: 1px solid var(--sax-border);
}
.pv-chart :is(td, th):first-child {
  text-align: left;
}
.pv-peak {
  margin: 16px 0 0;
}
</style>
