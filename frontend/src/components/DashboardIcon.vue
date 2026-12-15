<script setup lang="ts">
const paths = {
  overview: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  battery:
    "M7 6H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3m8-12h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2m7-8v4M12 6l-4 7h5l-3 5",
  tariff: "M5 21V3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2zM9 10h6m-6 4h4",
  balance: "M5 20v-6m7 6V4m7 16V9",
  sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M16.5 12a4.5 4.5 0 1 0-9 0 4.5 4.5 0 1 0 9 0",
  savings:
    "M6 17c-2-1-3-3-3-5 0-4 3-7 8-7h2l5-2-1 5 2 2h2v5h-2l-2 2v3h-3v-2H9v2H6zM9 8h3m3 3h.1M3 12l-2-2",
  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18m-13 5 2.5 2.5L16 13",
  chart: "M3 3v17a1 1 0 0 0 1 1h17M6 15l5-5 4 3 6-7m-5 0h5v5",
  clock: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M12 6.5V12l3.5 2",
  idle: "M4 6h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2m18 4v4M6 12h9",
  house: "M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",
  car: "M3 16v-5l2-1 2-5h10l2 5 2 1v5H3Zm2 0v3m14-3v3M5 10h14m-12 3h1m8 0h1",
  full: "M4 6h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2m18 4v4M7 12l2 2 5-5",
  unknown:
    "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9a3 3 0 1 1 4.5 2.6C12 12.5 12 13 12 14m0 3v.1",
  plug: "M8 3v5m8-5v5M5 8h14M6 8v3a6 6 0 0 0 12 0V8m-6 9v4",
  plus: "M12 5v14M5 12h14",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
  cycle: "M20 11a8 8 0 1 0-2 6.3M20 5v6h-6",
  next: "m9 6 6 6-6 6",
  device:
    "M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  power: "m14 2-11 12h8l-1 8 11-13h-8z",
  grid: "M4 20 20 4M8 4h12v12",
  temperature: "M9 13V5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0M12 17v-6",
} as const;
defineProps<{ name: keyof typeof paths; badge?: boolean }>();
</script>
<template>
  <svg
    class="dashboard-icon"
    :class="badge && ['card-icon', 'card-icon--' + name]"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>
<style>
.dashboard-icon {
  flex: none;
}
.heading-icon {
  margin-inline-end: 7px;
  vertical-align: -0.24em;
  color: var(--sax-green, var(--primary-color, #006e5c));
}
.card-icon {
  box-sizing: border-box;
  width: 44px;
  height: 44px;
  padding: 11px;
  border-radius: 14px;
  color: var(--sax-green, var(--primary-color, #006e5c));
  background: color-mix(
    in srgb,
    currentColor 11%,
    var(--sax-surface, var(--card-background-color, #fff))
  );
}
.card-icon--idle {
  color: var(--sax-muted);
}
.card-icon--car,
.card-icon--tariff {
  color: color-mix(in srgb, #9167fe 65%, var(--primary-text-color, #152e32));
}
.card-icon--unknown,
.card-icon--sun {
  color: color-mix(in srgb, #ef8800 65%, var(--primary-text-color, #152e32));
}
.card-icon--plug,
.card-icon--calendar,
.card-icon--chart {
  color: color-mix(in srgb, #398bff 65%, var(--primary-text-color, #152e32));
}
@container sax-content (max-width: 679px) {
  .card-icon {
    width: 39px;
    height: 39px;
    padding: 8.5px;
  }
}
</style>
