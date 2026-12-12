<script setup lang="ts">
import { computed, useId } from "vue";
import type { BatteryStyle } from "../batteryStyle";
const props = defineProps<{
  value: number;
  variant: BatteryStyle;
  display: string;
}>();
const id = "battery-" + useId();
const paint = (key: string) => "url(#" + id + "-" + key + ")";
// REQ-VUE-GENERAL: bound only the illustration. The label keeps the actual reading.
const level = computed(() => Math.max(0, Math.min(100, props.value)));
const ring = computed(() => props.variant === "ring");
const segments = computed(() => props.variant === "segments");
const projection = {
  glass: "matrix(.96 -.12 0 .99 87 54)",
  segments: "matrix(1.055 0 0 1.055 56.5 34)",
  ring: "matrix(.96 .12 0 .99 45 30)",
};
const surface = computed(() => 212 - 2.08 * level.value);
const side = computed(() => Math.min(172, Math.max(0, surface.value - 22)));
</script>
<template>
  <svg
    class="battery-level"
    :data-variant="variant"
    :class="{
      'battery-level--low': level < 20,
      'battery-level--medium': level >= 20 && level < 50,
    }"
    viewBox="0 0 324 294"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="id + '-shell'" x2="1" y2=".33">
        <stop stop-color="#f8ffff" stop-opacity=".85" />
        <stop offset=".04" stop-color="#b9e3ea" stop-opacity=".5" />
        <stop offset=".26" stop-color="#f6ffff" stop-opacity=".75" />
        <stop offset=".55" stop-color="#b7e5ed" stop-opacity=".5" />
        <stop offset=".92" stop-color="#93b9ce" stop-opacity=".42" />
        <stop offset="1" stop-color="#daffff" stop-opacity=".7" />
      </linearGradient>
      <linearGradient :id="id + '-face'" x1="0" x2=".95" y1="0" y2="1">
        <stop stop-color="#f8ffff" stop-opacity=".68" />
        <stop offset=".24" stop-color="#e6fffe" stop-opacity=".33" />
        <stop offset=".46" stop-color="#d8f8ff" stop-opacity=".07" />
        <stop offset=".88" stop-color="#bbdbec" stop-opacity=".21" />
        <stop offset="1" stop-color="#d6fafb" stop-opacity=".55" />
      </linearGradient>
      <linearGradient :id="id + '-edge'" x2="1" y2=".07">
        <stop stop-color="#6792a5" />
        <stop offset=".055" stop-color="#f6ffff" />
        <stop offset=".16" stop-color="#83a6b0" />
        <stop offset=".42" stop-color="#badbe0" />
        <stop offset=".83" stop-color="#71969e" />
        <stop offset=".96" stop-color="#defdff" />
        <stop offset="1" stop-color="#63818e" />
      </linearGradient>
      <linearGradient :id="id + '-top'" x2=".4" y2="1">
        <stop stop-color="#e6fbff" stop-opacity=".72" />
        <stop offset=".54" stop-color="#a8d1dc" stop-opacity=".79" />
        <stop offset="1" stop-color="#efffff" stop-opacity=".88" />
      </linearGradient>
      <linearGradient :id="id + '-rim'" x1=".2" y1=".1" x2=".8" y2="1">
        <stop stop-color="#fff" />
        <stop offset=".19" stop-color="#b9dbe5" />
        <stop offset=".32" stop-color="#fff" />
        <stop offset=".72" stop-color="#78a8af" />
        <stop offset=".87" stop-color="#f3ffff" />
        <stop offset="1" stop-color="#a2cacf" />
      </linearGradient>
      <linearGradient :id="id + '-tint'" x1=".1" y1="0" x2=".28" y2="1">
        <stop style="stop-color: var(--sax-bright)" />
        <stop offset=".15" style="stop-color: var(--sax-charge)" />
        <stop offset=".52" style="stop-color: var(--sax-mid)" />
        <stop offset="1" style="stop-color: var(--sax-deep)" />
      </linearGradient>
      <linearGradient :id="id + '-water'">
        <stop style="stop-color: var(--sax-charge)" />
        <stop offset=".52" style="stop-color: var(--sax-bright)" />
        <stop offset=".98" style="stop-color: var(--sax-charge)" />
      </linearGradient>
      <linearGradient :id="id + '-screen'" x2=".5" y2=".88">
        <stop stop-color="#364a58" />
        <stop offset=".45" stop-color="#182831" />
        <stop offset=".46" stop-color="#0d1a26" />
        <stop offset="1" stop-color="#061421" />
      </linearGradient>
      <linearGradient :id="id + '-flash'" x1="0" y1="0" x2="1" y2=".5">
        <stop stop-color="#fff" stop-opacity=".35" />
        <stop offset=".3" stop-color="#fff" stop-opacity=".08" />
        <stop offset=".31" stop-color="#fff" stop-opacity="0" />
        <stop offset=".61" stop-color="#fff" stop-opacity=".05" />
        <stop offset=".63" stop-color="#fff" stop-opacity=".18" />
        <stop offset=".76" stop-color="#fff" stop-opacity=".04" />
        <stop offset="1" stop-color="#f1ffff" stop-opacity=".34" />
      </linearGradient>
      <radialGradient :id="id + '-floor'">
        <stop style="stop-color: var(--sax-mid)" stop-opacity=".43" />
        <stop offset="1" style="stop-color: var(--sax-mid)" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="id + '-smoke'">
        <stop stop-color="#132f3f" stop-opacity=".91" />
        <stop offset=".8" stop-color="#243d52" stop-opacity=".86" />
        <stop offset="1" stop-color="#50717e" stop-opacity=".71" />
      </radialGradient>
      <filter :id="id + '-glow'" x="-.5" y="-.5" width="2" height="2">
        <feGaussianBlur stdDeviation="4.3" />
      </filter>
      <clipPath :id="id + '-window'">
        <rect x="4" y="4" width="192" height="208" rx="18" />
      </clipPath>
      <clipPath v-if="segments" :id="id + '-lit'">
        <rect x="0" width="200" :y="204 - 1.92 * level" height="204" />
      </clipPath>
      <g
        :id="id + '-monogram'"
        fill="none"
        stroke="currentColor"
        stroke-width="4.7"
      >
        <path
          d="M-32 -2 A9.1 9.1 0 0 1 -14 -2 M-32 2 A9.1 9.1 0 0 0 -14 2 M-9 -2 A9.1 9.1 0 0 1 9 -2 M-9 1 V11 M9 1 V11 M14 -11 A9 9 0 0 0 32 -11 M14 11 A9 9 0 0 1 32 11"
        />
        <path d="M-35 0H35" stroke-width="2.1" />
      </g>
    </defs>
    <ellipse cx="162" cy="254" rx="162" ry="38" :fill="paint('floor')" />

    <g :transform="projection[variant]">
      <g
        :transform="
          segments
            ? 'translate(0 -18)'
            : ring
              ? 'translate(59 -29)'
              : 'translate(-59 -29)'
        "
      >
        <rect
          width="200"
          height="216"
          rx="22"
          :fill="paint('shell')"
          stroke="#d7f0ff"
          stroke-width="2.4"
        />
        <rect
          x="8"
          y="8"
          width="184"
          height="200"
          rx="15"
          stroke="#719aab"
          stroke-width="1.5"
          fill="#6c92a5"
          fill-opacity=".09"
        />
      </g>
      <g v-if="segments">
        <path
          d="M0 22 V4 Q0 -18 22 -18 H178 Q200 -18 200 4 V22Z"
          :fill="paint('top')"
          stroke="#eeffff"
          stroke-width="1.2"
        />
        <path
          d="M1 13 Q1 -9 22 -9 H178 Q199 -9 199 13"
          stroke="#204d66"
          opacity=".5"
          fill="none"
        />
      </g>
      <g v-else :transform="ring ? 'translate(200 0) scale(-1 1)' : undefined">
        <path
          d="M-59 -7Q-59 -29 -37 -29 H119 Q130 -29 139 -24 L192 5 L20 21 L-59 30 Z"
          :fill="paint('top')"
          stroke="#eeffff"
          stroke-width="1.2"
        />
        <path
          d="M-59 -7Q-59 -19 -53 -23 L7 6 Q0 12 0 25 V195 Q0 208 11 214 L-48 185 Q-59 179 -59 165 Z"
          :fill="paint('edge')"
          :fill-opacity="ring ? 0.96 : 0.8"
          stroke="#eeffff"
          stroke-width="1.2"
        />
        <path
          d="M-59 -7Q-59 -29 -37 -29 H119 Q130 -29 139 -24 L192 5 Q188 1 176 1 H22 Q0 1 0 23 Z"
          :fill="paint('shell')"
          opacity=".66"
        />
        <path
          v-if="ring"
          d="M-19 27 V172"
          fill="none"
          stroke="var(--sax-charge)"
          stroke-width="3"
          stroke-linecap="round"
        />
        <g v-else transform="matrix(1 .4915 0 1 -59 -7)">
          <rect
            width="59"
            :height="172 - side"
            :y="side"
            :fill="paint('tint')"
            opacity=".84"
          />
          <path
            v-if="side > 0 && side < 172"
            :d="`M0 ${side} H59`"
            stroke="var(--sax-bright)"
            stroke-width="2"
          />
        </g>
        <g
          v-for="offset in ['-49 -24', '-6 -3']"
          :key="offset"
          :transform="`translate(${offset})`"
          fill="none"
        >
          <path
            d="M180 0H22q-22 0 -22 22v172q0 11 6 16"
            stroke="#204d66"
            stroke-width="1.3"
            opacity=".5"
          />
          <path
            d="M181 0H23q-22 0 -22 22v172q0 11 6 16"
            stroke="#e5ffff"
            stroke-width="1.4"
            opacity=".8"
          />
        </g>
        <path
          v-for="i in 8"
          :key="i"
          :d="`M-42 ${13 + i * 5} l25 12`"
          stroke-linecap="round"
          stroke="#25475d"
          opacity=".54"
          stroke-width="2.1"
        />
        <path
          d="M-52 -22 L6 6"
          stroke="#e5ffff"
          stroke-width="1.4"
          opacity=".9"
        />
      </g>
      <rect
        x="-2"
        y="-2"
        width="204"
        height="220"
        rx="25"
        :fill="paint('shell')"
        stroke="#274b5d"
        stroke-opacity=".44"
        stroke-width="2"
      />
      <g :clip-path="paint('window')">
        <rect
          width="200"
          height="216"
          :fill="paint(ring ? 'smoke' : 'face')"
          opacity=".62"
        />
        <g v-if="ring">
          <circle
            cx="100"
            cy="123"
            r="62"
            fill="none"
            stroke="#a8ccd9"
            stroke-opacity=".28"
            stroke-width="10"
          />
          <path
            v-for="i in 60"
            :key="i"
            :d="i % 5 === 0 ? 'M100 48 v5' : 'M100 50 v3'"
            :transform="`rotate(${i * 6} 100 123)`"
            stroke="#e9fcff"
            :opacity="i % 5 === 0 ? 0.75 : 0.34"
            :stroke-width="i % 5 === 0 ? 1.8 : 1"
          />
          <g
            v-if="level > 0"
            fill="none"
            stroke="var(--sax-charge)"
            transform="rotate(-90 100 123)"
            :stroke-dasharray="`${level} 100`"
          >
            <circle
              cx="100"
              cy="123"
              r="62"
              pathLength="100"
              stroke-width="15"
              opacity=".95"
              :filter="paint('glow')"
            />
            <circle
              cx="100"
              cy="123"
              r="62"
              pathLength="100"
              stroke-width="10"
            />
            <circle
              cx="100"
              cy="123"
              r="62"
              pathLength="100"
              stroke-width="2"
              stroke="var(--sax-bright)"
              opacity=".65"
            />
          </g>
          <circle
            v-if="level > 0"
            cx="100"
            cy="61"
            :transform="`rotate(${level * 3.6} 100 123)`"
            r="4.5"
            fill="#f1ffff"
          />
        </g>
        <g v-else-if="segments">
          <rect width="200" height="216" fill="#214759" opacity=".27" />
          <g v-for="i in 10" :key="i">
            <rect
              x="12"
              :y="12 + (i - 1) * 19.5"
              width="176"
              height="16.5"
              rx="4"
              fill="#264158"
              opacity=".42"
            />
            <rect
              x="12"
              :y="12 + (i - 1) * 19.5"
              width="176"
              height="16.5"
              rx="4"
              :fill="paint('tint')"
              :clip-path="paint('lit')"
            />
            <path
              :d="`M16 ${13 + (i - 1) * 19.5} h168`"
              stroke="#daffff"
              stroke-width="1"
              opacity=".6"
            />
          </g>
          <rect
            x="61"
            y="16"
            width="78"
            height="137"
            rx="15"
            :fill="paint('shell')"
            stroke="#e5ffff"
            stroke-opacity=".67"
          />
        </g>
        <g v-else>
          <g v-if="level > 0" :transform="`translate(0 ${surface})`">
            <rect width="200" height="208" :fill="paint('tint')" />
            <path
              d="M0 0L-59 -29 H141 L200 0Z"
              :fill="paint('water')"
              :opacity="Math.min(0.84, level * 0.09)"
            />
            <path
              d="M0 0 H200"
              stroke="#e3ffff"
              stroke-width="2"
              opacity=".94"
            />
          </g>
          <path
            v-for="i in 9"
            :key="i"
            :d="`M15 ${212 - 20.8 * i} h${i === 5 ? 17 : 8}`"
            stroke="#f5ffff"
            stroke-width="2"
            opacity=".85"
            stroke-linecap="round"
          />
        </g>
        <rect width="200" height="216" :fill="paint('flash')" opacity=".74" />
      </g>
      <rect
        x=".5"
        y=".5"
        width="199"
        height="215"
        rx="22"
        fill="none"
        :stroke="paint('rim')"
        stroke-width="4.5"
      />
      <rect
        x="4"
        y="4"
        width="192"
        height="208"
        rx="18"
        stroke="#f1ffff"
        stroke-opacity=".85"
        stroke-width="1.4"
        fill="none"
      />
      <path
        d="M2 62 V24 Q2 2 23 2 H134 M138 2 H160"
        fill="none"
        stroke="#fff"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <g
        :color="ring ? '#e9fcff' : '#143958'"
        :transform="
          ring ? 'translate(100 34) scale(.71)' : 'translate(100 49) scale(.85)'
        "
      >
        <use :href="'#' + id + '-monogram'" />
      </g>
      <g :transform="ring ? 'translate(100 123)' : 'translate(100 112)'">
        <rect
          x="-25"
          y="-24"
          width="50"
          height="50"
          rx="4"
          fill="#123545"
          opacity=".34"
        />
        <rect
          x="-24.5"
          y="-24.5"
          width="49"
          height="49"
          rx="4"
          :fill="paint('screen')"
          :stroke="paint('rim')"
          stroke-width="1.3"
        />
        <rect
          x="-20.5"
          y="-20"
          width="41"
          height="40"
          rx="2"
          fill="none"
          stroke="#547b89"
          stroke-width=".6"
        />
        <g fill="#c6efef">
          <circle cx="-12" cy="-14" r="1.7" style="fill: var(--sax-charge)" />
          <rect x="-7" y="-15" width="12" height="2" rx="1" />
          <rect x="8" y="-15" width="6" height="2" rx="1" />
        </g>
        <text
          class="battery-display"
          x="0"
          y="6"
          text-anchor="middle"
          fill="#f3ffff"
        >
          {{ display }}
        </text>
        <rect x="-13" y="12" width="26" height="2" rx="1" fill="#516879" />
        <rect
          x="-13"
          y="12"
          :width="0.26 * level"
          height="2"
          rx="1"
          style="fill: var(--sax-charge)"
        />
      </g>
    </g>
  </svg>
</template>
<style>
.battery-level {
  --sax-bright: #bbfff1;
  --sax-charge: #49f5c2;
  --sax-mid: #00c599;
  --sax-deep: #007563;
}
.battery-level--low {
  --sax-bright: #ffbdc4;
  --sax-charge: #ff657a;
  --sax-mid: #e52c51;
  --sax-deep: #8f0f39;
}
.battery-level--medium {
  --sax-bright: #fff3b4;
  --sax-charge: #ffdb53;
  --sax-mid: #f29d11;
  --sax-deep: #b56100;
}
.battery-display {
  font:
    500 16px/1 -apple-system,
    BlinkMacSystemFont,
    Arial,
    sans-serif;
  letter-spacing: -0.7px;
}
</style>
