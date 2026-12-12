<script setup lang="ts">
import { computed, useId } from "vue";
const props = defineProps<{ value: number }>();
const id = "battery-" + useId();
// REQ-VUE-GENERAL: bound only the illustration. The label keeps the actual reading.
const level = computed(() => Math.max(0, Math.min(100, props.value)));
const offset = computed(() => 150 * (1 - level.value / 100));
const surface = computed(() => 51 + offset.value);
</script>
<template>
  <svg
    class="battery-level"
    viewBox="0 0 250 270"
    aria-hidden="true"
    :class="{
      'battery-level--low': level < 20,
      'battery-level--medium': level >= 20 && level < 50,
    }"
  >
    <defs>
      <linearGradient :id="id + '-shell'" x2="1" y2="0.35">
        <stop stop-color="#faffff" stop-opacity=".83" />
        <stop offset=".18" stop-color="#b2e5df" stop-opacity=".36" />
        <stop offset=".47" stop-color="#fcffff" stop-opacity=".74" />
        <stop offset=".51" stop-color="#d8fffa" stop-opacity=".74" />
        <stop offset=".56" stop-color="#87c1c2" stop-opacity=".53" />
        <stop offset=".9" stop-color="#aaebde" stop-opacity=".56" />
        <stop offset="1" stop-color="#fff" stop-opacity=".85" />
      </linearGradient>
      <linearGradient :id="id + '-energy'">
        <stop stop-color="#10bc96" />
        <stop offset=".04" stop-color="#28d5ab" />
        <stop offset=".37" stop-color="#1ddcaf" />
        <stop offset=".48" stop-color="#63efc5" />
        <stop offset=".52" stop-color="#08b996" />
        <stop offset=".65" stop-color="#009e80" />
        <stop offset=".96" stop-color="#008774" />
        <stop offset="1" stop-color="#01b08b" />
      </linearGradient>
      <linearGradient :id="id + '-depth'" x2="0" y2="1">
        <stop stop-color="#ccfff1" stop-opacity=".44" />
        <stop offset=".56" stop-color="#05c793" stop-opacity="0" />
        <stop offset="1" stop-color="#006d65" stop-opacity=".68" />
      </linearGradient>
      <linearGradient :id="id + '-level'" x2="1" y2=".55">
        <stop stop-color="#bcffe6" />
        <stop offset=".5" stop-color="#83fbd9" />
        <stop offset="1" stop-color="#3ee2b4" />
      </linearGradient>
      <linearGradient :id="id + '-post'">
        <stop stop-color="#6c9797" />
        <stop offset=".27" stop-color="#c5e1e3" />
        <stop offset=".45" stop-color="#efffff" />
        <stop offset=".57" stop-color="#9ebdbf" />
        <stop offset=".9" stop-color="#598886" />
        <stop offset="1" stop-color="#b9dddb" />
      </linearGradient>
      <radialGradient :id="id + '-shadow'">
        <stop stop-color="#0e6154" stop-opacity=".44" />
        <stop offset="1" stop-color="#218c7f" stop-opacity="0" />
      </radialGradient>
      <path
        :id="id + '-rim'"
        d="M53 44 114 14Q125 9 136 14L197 44Q211 51 197 58L136 88Q125 93 114 88L53 58Q39 51 53 44Z"
      />
      <path
        :id="id + '-edge'"
        d="M46 51Q46 54.5 53 58L114 88Q125 93 136 88L197 58Q204 54.5 204 51"
      />
      <path
        :id="id + '-fill'"
        :d="`M46 ${surface}V201Q46 204.5 53 208L114 238Q125 243 136 238L197 208Q204 204.5 204 201V${surface}Z`"
      />
    </defs>
    <ellipse
      cx="125"
      cy="210"
      rx="125"
      ry="57"
      :fill="'url(#' + id + '-shadow)'"
    />
    <use :href="'#' + id + '-rim'" y="156" fill="#13765f" opacity=".19" />
    <use
      :href="'#' + id + '-rim'"
      y="150"
      fill="#197468"
      stroke="#effffb"
      stroke-width="2"
    />
    <path
      d="M46 51V201Q46 204.5 53 208L114 238Q125 243 136 238L197 208Q204 204.5 204 201V51Z"
      :fill="'url(#' + id + '-shell)'"
      stroke="#efffff"
      stroke-width="2"
    />
    <g v-if="level > 0">
      <use :href="'#' + id + '-fill'" :fill="'url(#' + id + '-energy)'" />
      <use :href="'#' + id + '-fill'" :fill="'url(#' + id + '-depth)'" />
      <use
        :href="'#' + id + '-rim'"
        :y="offset"
        :fill="'url(#' + id + '-level)'"
        stroke="#baffea"
        stroke-width="1.5"
      />
      <g fill="none" stroke="#d7fff1" stroke-width="1.4" opacity=".57">
        <use
          v-for="line in 9"
          :key="line"
          :href="'#' + id + '-edge'"
          :y="15 * line"
          v-show="line * 15 > offset + 2"
        />
      </g>
    </g>
    <use
      :href="'#' + id + '-rim'"
      :fill="'url(#' + id + '-shell)'"
      stroke="#f8ffff"
      stroke-width="2.5"
    />
    <path
      d="M49 54V200M124 91V239M201 55V201"
      stroke="#fff"
      stroke-width="2.5"
      opacity=".52"
    />
    <use
      :href="'#' + id + '-edge'"
      y="6"
      stroke="#f5fffe"
      stroke-width="1.5"
      fill="none"
      opacity=".9"
    />
    <g transform="translate(125 50)">
      <ellipse rx="28" ry="14" cy="2" fill="#376464" opacity=".15" />
      <path
        d="M-23 -10V0A23 11 0 0 0 23 0V-10"
        :fill="'url(#' + id + '-post)'"
      />
      <ellipse
        rx="23"
        ry="11"
        cy="-10"
        fill="#e1f4f4"
        stroke="#fff"
        stroke-width="1.5"
      />
      <ellipse rx="18" ry="8" cy="-10" fill="#d0e7e7" />
    </g>
  </svg>
</template>
<style>
.battery-level--low {
  filter: hue-rotate(-164deg);
}
.battery-level--medium {
  filter: hue-rotate(-112deg);
}
</style>
