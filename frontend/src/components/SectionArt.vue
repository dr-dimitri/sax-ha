<script setup lang="ts">
import { useId } from "vue";
import type { PagePath } from "../tabs";

defineProps<{ page: Exclude<PagePath, "allgemein"> }>();
const id = "section-" + useId();
const paint = (key: string) => "url(#" + id + "-" + key + ")";
</script>
<template>
  <svg
    class="section-art"
    viewBox="0 0 106 86"
    fill="none"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient :id="id + '-mint'" x1="0" x2=".6" y2="1">
        <stop stop-color="#83f4d0" />
        <stop offset=".48" stop-color="#16c89c" />
        <stop offset="1" stop-color="#008778" />
      </linearGradient>
      <linearGradient :id="id + '-edge'" x1="0" x2="0" y2="1">
        <stop stop-color="#0eba9a" />
        <stop offset="1" stop-color="#005c59" />
      </linearGradient>
      <linearGradient :id="id + '-violet'" x1="0" x2=".7" y2="1">
        <stop stop-color="#d5cdff" />
        <stop offset=".55" stop-color="#967df7" />
        <stop offset="1" stop-color="#6551bf" />
      </linearGradient>
      <linearGradient :id="id + '-light'" x2=".45" y2="1">
        <stop stop-color="#fff" />
        <stop offset="1" stop-color="#b5f3ed" />
      </linearGradient>
      <linearGradient :id="id + '-gold'" x1="0" x2=".8" y2="1">
        <stop stop-color="#fff9bc" />
        <stop offset=".45" stop-color="#ffd461" />
        <stop offset="1" stop-color="#f49b26" />
      </linearGradient>
      <linearGradient :id="id + '-rim'">
        <stop stop-color="#e78b26" />
        <stop offset=".28" stop-color="#ffdb6f" />
        <stop offset=".72" stop-color="#f7a536" />
        <stop offset="1" stop-color="#ca6920" />
      </linearGradient>
      <radialGradient :id="id + '-shadow'">
        <stop stop-color="#007466" stop-opacity=".26" />
        <stop offset="1" stop-color="#007466" stop-opacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="53" cy="73" rx="50" ry="12" :fill="paint('shadow')" />
    <g v-if="page === 'laden'">
      <path d="M56 59v2c0 14 23 14 23-1V41" stroke="#09665e" stroke-width="6" />
      <path d="M56 58c0 15 22 15 22 1V41" stroke="#61dbc4" stroke-width="2" />
      <path
        d="M14 23q0-5 5-7l19-9q4-2 9 0l19 8q5 2 5 7v36q0 5-5 8L47 76q-4 2-9 0L18 66q-4-2-4-7Z"
        :fill="paint('edge')"
      />
      <path
        d="M14 22q0-6 6-4l19 8q5 2 5 8v39q0 5-6 3L18 66q-4-2-4-7Z"
        :fill="paint('mint')"
      />
      <path
        d="M16 17 38 7q4-2 9 0l20 8q5 2 0 5L47 30q-4 2-9 0L17 21q-4-2-1-4Z"
        :fill="paint('light')"
        stroke="#dcfff8"
        stroke-width="1.5"
      />
      <path d="m22 22 17 7q4 2 4 7v37" stroke="#bffff1" stroke-width="1.5" />
      <path d="M33 11v7a9 4.5 0 0 0 18 0v-7" :fill="paint('edge')" />
      <ellipse
        cx="42"
        cy="11"
        rx="9"
        ry="4.5"
        :fill="paint('light')"
        stroke="#7abaaa"
      />
      <path d="m31 35-11 13 8 3-2 11 11-14-8-3Z" fill="#f3fffd" />
      <g transform="rotate(18 81 30)">
        <path d="M76 28V18m12 10V18" stroke="#558783" stroke-width="4" />
        <path d="M72 27h20v7a10 10 0 0 1-20 0Z" :fill="paint('mint')" />
        <rect
          x="69"
          y="25"
          width="26"
          height="6"
          rx="3"
          :fill="paint('light')"
          stroke="#64b7a8"
        />
      </g>
    </g>
    <g v-else-if="page === 'netzdienliches-laden'">
      <circle cx="69" cy="29" r="18" :fill="paint('gold')" />
      <path
        d="M69 3v3m13 1-2 3m12 7-3 2m7 10h-4M56 7l2 3M46 17l3 2"
        stroke="#f8b33c"
        stroke-width="3.5"
      />
      <path
        d="m29 54-3 14 26 10 25-11v-9M50 54l2 19"
        stroke="#589f9e"
        stroke-width="5"
      />
      <path d="M10 52v5l50 18 34-24v-5" :fill="paint('edge')" />
      <path
        d="m10 52 24-32 60 26-34 24Z"
        :fill="paint('edge')"
        stroke="#85d7ce"
        stroke-width="2"
      />
      <path d="m12 51 22-29 54 24-28 22Z" :fill="paint('mint')" />
      <path d="m34 22 56 24-17 13-54-18Z" fill="white" opacity=".17" />
      <path
        d="m23 56 25-30m-13 35 28-28m-15 33 30-26M22 36l55 22"
        stroke="#e1fffe"
        stroke-width="1.6"
      />
    </g>
    <g v-else-if="page === 'ersparnis'">
      <path d="m15 43 23-22 16 11 24-22" stroke="#006d5c" stroke-width="8" />
      <path d="m15 41 23-22 16 11L78 8" stroke="#33d3aa" stroke-width="7" />
      <path d="m62 7 21-4-3 21Z" :fill="paint('mint')" />
      <g
        v-for="stack in [0, 1]"
        :key="stack"
        :transform="stack ? 'translate(33,8)' : 'translate(69,0)'"
      >
        <g
          v-for="i in stack ? 2 : 4"
          :key="i"
          :transform="'translate(0,' + (72 - i * 10) + ')'"
        >
          <path
            d="M-21 0v8a21 8 0 0 0 42 0V0"
            :fill="paint('rim')"
            stroke="#d88a21"
          />
          <ellipse
            rx="21"
            ry="8"
            :fill="paint('gold')"
            stroke="#fff4af"
            stroke-width="1.6"
          />
          <ellipse rx="15" ry="5" stroke="#efa631" stroke-width="1.2" />
        </g>
      </g>
    </g>
    <g v-else>
      <g
        v-for="sheet in page === 'tarifvergleich' ? 2 : 1"
        :key="sheet"
        :transform="
          page === 'stromtarif'
            ? 'translate(12 0)'
            : sheet === 2
              ? 'translate(35 3) rotate(13 40 43)'
              : 'translate(2 3) rotate(-12 40 43)'
        "
      >
        <path
          d="M16 10q0-5 5-5h32l14 14v47q0 5-5 5H21q-5 0-5-5Z"
          :fill="paint(sheet === 1 ? 'violet' : 'mint')"
          stroke="#746ac8"
          stroke-opacity=".35"
        />
        <path d="M53 5v10q0 4 4 4h10" fill="#fff" opacity=".78" />
        <path
          d="M27 21h15M27 32h27M27 42h19M27 55h12"
          stroke="white"
          stroke-opacity=".9"
          stroke-width="4"
        />
      </g>
      <g v-if="page === 'stromtarif'">
        <circle cx="74" cy="59" r="20" :fill="paint('rim')" />
        <circle
          cx="71"
          cy="57"
          r="19"
          :fill="paint('gold')"
          stroke="#fff5a9"
          stroke-width="2"
        />
        <path
          d="M77 48a9 10 0 1 0 0 18m-16-11h13m-13 5h11"
          stroke="#a5590e"
          stroke-width="3.5"
        />
      </g>
      <g v-else>
        <circle
          cx="58"
          cy="60"
          r="18"
          :fill="paint('edge')"
          stroke="#a6ffeb"
          stroke-width="2"
        />
        <path d="m49 60 6 6 12-13" stroke="white" stroke-width="4" />
      </g>
    </g>
  </svg>
</template>

<style>
.section-art {
  width: 84px;
  height: auto;
  flex: none;
  pointer-events: none;
}
@container sax-content (max-width: 679px) {
  .section-art {
    width: 62px;
  }
}
@container sax-content (max-width: 345px) {
  .section-art {
    width: 48px;
  }
}
</style>
