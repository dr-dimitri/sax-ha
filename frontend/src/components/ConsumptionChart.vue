<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import { formatters, type Night, STEP } from "../consumption";
import type { Language } from "../tabs";

const props = defineProps<{
  nights: Night[];
  language: Language;
  zone: string;
}>();
const de = computed(() => props.language === "de");
const f = computed(() => formatters(props.language, props.zone));
const single = computed(() => props.nights.length === 1);
const solar = computed(() => (single.value ? props.nights[0].solar : null));
const unit = computed(() => (single.value ? "W" : "kWh"));
const points = computed(() => {
  if (!single.value)
    return props.nights.map((n) => ({
      label: f.value.day(n.date),
      actual: n.actual,
      forecast: n.predicted,
    }));
  return props.nights[0].slots.map((s) => ({
    label: f.value.clock(s.start),
    actual: s.actual === null ? null : (s.actual * 3600000) / s.seconds,
    forecast:
      s.predicted === null
        ? null
        : (s.predicted * 3600000) / (s.seconds || STEP),
  }));
});
const chart = ref<HTMLDivElement>();
const width = ref(850);
const active = ref<number | null>(null);
const id = useId();
const top = 32,
  left = 54,
  bottom = 217;
const right = computed(() => width.value - 12);
const span = computed(() => right.value - left);
watch(chart, (target, _, cleanup) => {
  if (target && typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(([entry]) => {
      width.value = Math.max(245, Math.round(entry.contentRect.width));
    });
    observer.observe(target);
    cleanup(() => observer.disconnect());
  }
});
watch(points, () => (active.value = null));
const hasData = computed(() =>
  points.value.some((p) => p.actual !== null || p.forecast !== null),
);
const step = computed(() => {
  const max = Math.max(
    ...points.value.map((p) => Math.max(p.actual ?? 0, p.forecast ?? 0)),
    single.value ? 100 : 0.1,
  );
  const base = 10 ** Math.floor(Math.log10(max / 4));
  return Math.ceil(max / 4 / base) * base;
});
function x(i: number) {
  return left + (span.value * i) / points.value.length;
}
function y(value: number) {
  return bottom - (value * (bottom - top)) / (step.value * 4);
}
function segments(series: "actual" | "forecast") {
  const parts: { start: number; end: number; line: string }[] = [];
  let current: (typeof parts)[number] | undefined;
  points.value.forEach((point, i) => {
    const value = point[series];
    if (value === null) {
      current = undefined;
      return;
    }
    if (!current) {
      current = { start: x(i), end: x(i), line: "M" + x(i) + " " + y(value) };
      parts.push(current);
    } else current.line += " L" + x(i) + " " + y(value);
    current.end = x(i + 1);
    current.line += " H" + current.end;
  });
  return parts;
}
const actual = computed(() => segments("actual"));
const estimate = computed(() => segments("forecast"));
const solarX = computed(() =>
  solar.value === null ? 0 : x((solar.value - props.nights[0].start) / STEP),
);
const labels = computed(() => {
  const length = points.value.length;
  const stride = single.value
    ? width.value < 540
      ? 24
      : 12
    : Math.max(1, Math.ceil(length / Math.max(2, Math.floor(span.value / 95))));
  return points.value.flatMap((p, i) =>
    i % stride === 0 &&
    (single.value || i === length - 1 || length - i >= stride / 2)
      ? [
          {
            x: single.value ? x(i) : x(i + 0.5),
            label: single.value ? p.label : p.label.slice(0, 5),
          },
        ]
      : [],
  );
});
function move(e: PointerEvent) {
  const pos = e.clientX - (chart.value?.getBoundingClientRect().left ?? 0);
  active.value = Math.min(
    points.value.length - 1,
    Math.max(0, Math.floor(((pos - left) / span.value) * points.value.length)),
  );
}
function select(delta: number) {
  active.value = Math.min(
    points.value.length - 1,
    Math.max(0, (active.value ?? 0) + delta),
  );
}
const highlight = computed(() =>
  active.value === null ? null : points.value[active.value],
);
const value = (n: number | null) =>
  n === null ? "—" : single.value ? Math.round(n) + " W" : f.value.kwh(n);
const detail = computed(() => {
  const point = highlight.value;
  return point
    ? [
        point.label,
        (de.value ? "Ist " : "Actual ") + value(point.actual),
        (de.value ? "Prognose " : "Forecast ") + value(point.forecast),
      ].join(" · ")
    : "";
});
</script>

<template>
  <div class="consumption-chart">
    <div class="consumption-legend">
      <span><i />{{ de ? "Gemessen" : "Measured" }}</span>
      <span><i />{{ de ? "Prognose" : "Forecast" }}</span>
      <span v-if="solar !== null"
        ><i />{{ de ? "Solarstrom ab" : "Solar power from" }}
        {{ f.clock(solar) }}</span
      >
    </div>
    <div
      v-if="hasData"
      ref="chart"
      class="consumption-plot"
      role="slider"
      tabindex="0"
      :aria-label="
        de
          ? 'Messwerte und Prognose im Verlauf'
          : 'Measured and forecast values over time'
      "
      :aria-valuemin="0"
      :aria-valuemax="points.length - 1"
      :aria-valuenow="active ?? 0"
      :aria-valuetext="detail || points[0].label"
      @pointermove="move"
      @pointerdown="move"
      @pointerleave="active = null"
      @blur="active = null"
      @focus="select(0)"
      @keydown.left.prevent="select(-1)"
      @keydown.right.prevent="select(1)"
      @keydown.home.prevent="active = 0"
      @keydown.end.prevent="active = points.length - 1"
      @keydown.esc="active = null"
    >
      <svg :viewBox="'0 0 ' + width + ' 249'" width="100%" aria-hidden="true">
        <defs>
          <linearGradient :id="id" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stop-color="var(--sax-green)" stop-opacity=".2" />
            <stop
              offset="1"
              stop-color="var(--sax-green)"
              stop-opacity=".015"
            />
          </linearGradient>
        </defs>
        <rect
          v-if="solar !== null"
          :x="solarX"
          :y="top"
          :width="Math.max(0, right - solarX)"
          :height="bottom - top"
          fill="#ecaa25"
          opacity=".09"
        />
        <g fill="currentColor" font-size="12">
          <text :x="left - 8" y="14" text-anchor="end">{{ unit }}</text>
          <g v-for="i in [0, 1, 2, 3, 4]" :key="i">
            <line
              :x1="left"
              :x2="right"
              :y1="y(i * step)"
              :y2="y(i * step)"
              stroke="currentColor"
              :opacity="i === 0 ? 0.34 : 0.14"
            />
            <text :x="left - 8" :y="y(i * step) + 4" text-anchor="end">
              {{ +(i * step).toFixed(3) }}
            </text>
          </g>
          <text
            v-for="item in labels"
            :key="item.x"
            :x="item.x"
            y="240"
            text-anchor="middle"
          >
            {{ item.label }}
          </text>
        </g>
        <path
          v-for="part in actual"
          :key="'fill' + part.start"
          :d="part.line + ' V' + bottom + ' H' + part.start + ' Z'"
          :fill="'url(#' + id + ')'"
        />
        <g
          fill="none"
          stroke-width="2.25"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <path
            v-for="part in actual"
            :key="part.start"
            :d="part.line"
            stroke="var(--sax-green)"
          />
          <path
            v-for="part in estimate"
            :key="'p' + part.start"
            :d="part.line"
            stroke="var(--forecast)"
            stroke-dasharray="6 5"
          />
        </g>
        <g v-if="solar !== null" stroke="var(--sunrise)" fill="var(--sunrise)">
          <line
            :x1="solarX"
            :x2="solarX"
            :y1="top - 4"
            :y2="bottom"
            stroke-width="1.5"
            stroke-dasharray="4 4"
          />
          <circle :cx="solarX" cy="16" r="5" />
          <path
            :d="
              'M' +
              solarX +
              ' 5v3m0 16v3m-11-11h3m16 0h3m-19-8 2.5 2.5m11 11 2.5 2.5m0-16-2.5 2.5m-11 11-2.5 2.5'
            "
            stroke-width="1.6"
          />
        </g>
        <g v-if="active !== null && highlight" class="consumption-marker">
          <line
            :x1="x(active + 0.5)"
            :x2="x(active + 0.5)"
            :y1="top"
            :y2="bottom"
            stroke="currentColor"
          />
          <circle
            v-for="v in ['actual', 'forecast'] as const"
            :key="v"
            :cx="x(active + 0.5)"
            :cy="y(highlight[v] ?? 0)"
            :r="highlight[v] === null ? 0 : 4"
            :fill="v === 'actual' ? 'var(--sax-green)' : 'var(--forecast)'"
          />
        </g>
      </svg>
      <div v-if="detail" class="consumption-tip">{{ detail }}</div>
    </div>
    <p v-else class="consumption-empty">
      {{
        de
          ? "Für diesen Zeitraum liegen noch keine Daten vor."
          : "No data for this period yet."
      }}
    </p>
  </div>
</template>
<style>
.consumption-chart {
  --forecast: color-mix(
    in srgb,
    #8b70f3 72%,
    var(--primary-text-color, #152e32)
  );
  --sunrise: color-mix(
    in srgb,
    #ee9800 75%,
    var(--primary-text-color, #152e32)
  );
}
.consumption-legend,
.consumption-legend span {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.consumption-legend {
  gap: 10px 24px;
  margin: 12px 0 6px;
  font-size: 14px;
}
.consumption-legend i {
  width: 24px;
  border-top: 3px solid var(--sax-green);
}
.consumption-legend span:nth-child(2) i {
  border-top: 3px dashed var(--forecast);
}
.consumption-legend span:nth-child(3) i {
  border: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--sunrise);
}
.consumption-plot {
  position: relative;
  cursor: crosshair;
  color: var(--sax-muted);
  touch-action: pan-y;
}
.consumption-plot svg {
  display: block;
}
.consumption-plot:focus-visible {
  outline: 2px solid var(--sax-green);
  outline-offset: 3px;
  border-radius: 6px;
}
.consumption-tip {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  background: var(--sax-surface);
  border: 1px solid var(--sax-border);
  border-radius: 8px;
  box-shadow: var(--sax-shadow);
  padding: 5px 10px;
  width: max-content;
  max-width: 100%;
  text-align: center;
  pointer-events: none;
}
.consumption-empty {
  padding: 32px 0;
  text-align: center;
  color: var(--sax-muted);
}
</style>
