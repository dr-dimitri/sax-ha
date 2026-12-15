<script setup lang="ts">
import { useId } from "vue";
import DashboardIcon from "./DashboardIcon.vue";

defineProps<{
  icon: "battery" | "sun" | "tariff" | "balance" | "chart";
  title: string;
}>();
const id = useId();
</script>

<template>
  <section
    class="sax-card status-card"
    :class="'status-card--' + icon"
    :aria-labelledby="id"
  >
    <div class="status-card__header">
      <h2 :id="id" class="card-heading">
        <DashboardIcon
          :name="
            icon === 'battery' ? 'plug' : icon === 'balance' ? 'savings' : icon
          "
        />{{ title }}
      </h2>
      <slot name="control" />
    </div>
    <div class="status-card__body">
      <div class="status-card__reading"><slot /></div>
      <span class="status-card__art" aria-hidden="true"
        ><DashboardIcon :name="icon"
      /></span>
    </div>
    <div v-if="$slots.facts" class="status-card__facts">
      <slot name="facts" />
    </div>
  </section>
</template>

<style>
.status-layout,
.status-stack {
  display: grid;
  min-width: 0;
  gap: 16px;
  font-variant-numeric: tabular-nums;
}
.status-stack {
  grid-template-rows: 1fr auto;
}
@container sax-content (min-width:860px) {
  .status-layout:has(> :nth-child(2)) {
    grid-template-columns: minmax(0, 1.21fr) minmax(0, 1fr);
  }
}
.status-card {
  --tone: var(--sax-green, #006e5c);
  --glow: #01bca0;
  --art: #3de0b0, #008875 53%, #07595a;
  --inset: clamp(16px, 4.5cqw, 32px);
  display: flex;
  flex-direction: column;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-color: color-mix(in srgb, var(--tone) 24%, var(--sax-surface, #fff));
  background-color: var(--sax-surface, #fff);
  background-image: linear-gradient(
    112deg,
    color-mix(in srgb, var(--glow) 4%, var(--sax-surface, #fff)),
    color-mix(in srgb, var(--glow) 15%, var(--sax-surface, #fff))
  );
  container: status / inline-size;
}
.status-card--tariff {
  --glow: #9167fe;
  --tone: color-mix(in srgb, #9167fe 65%, var(--primary-text-color, #152e32));
  --art: #c7bcff, #8c76ee 53%, #533ba5;
}
.status-card--sun {
  --glow: #ffa628;
  --tone: color-mix(in srgb, #df7900 60%, var(--primary-text-color, #152e32));
  --art: #ffdc76, #efa126 53%, #b15c12;
}
.status-card::before {
  content: "";
  z-index: -1;
  position: absolute;
  inset: 0;
  background:
    repeating-linear-gradient(28deg, transparent 0 23px, var(--tone) 23px 24px),
    repeating-linear-gradient(152deg, transparent 0 23px, var(--tone) 23px 24px);
  mask-image: radial-gradient(ellipse at 93% 25%, #000, transparent 63%);
  opacity: 0.09;
}
.status-card__header,
.status-card__body,
.status-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
.status-card__header {
  padding: var(--inset) var(--inset) 0;
  flex-wrap: wrap;
}
.status-card__header h2 {
  margin: 0;
  font-size: 18px;
  min-height: 44px;
}
.status-card__header svg {
  color: var(--tone);
}
.status-card__body {
  flex: auto;
  padding: clamp(22px, 6cqw, 48px) var(--inset);
}
.status-card__reading {
  min-width: 0;
  overflow-wrap: anywhere;
  flex: auto;
  line-height: 1.45;
}
.status-card__reading p {
  margin: 8px 0 0;
}
.status-metric {
  display: block;
  font-size: clamp(28px, 8cqw, 56px);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.05em;
  text-wrap: balance;
}
.status-message {
  font-size: clamp(21px, 5.1cqw, 34px);
  line-height: 1.24;
  letter-spacing: -0.025em;
  font-weight: 550;
  text-wrap: balance;
}
.status-caption {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--tone);
  font-size: 16px;
  font-weight: 500;
  line-height: 1.45;
  margin-top: 12px;
}
.status-card__art {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  margin: 0 6px 6px 0;
  width: clamp(54px, 16cqw, 106px);
  aspect-ratio: 1;
  border-radius: 27%;
  transform: rotate(9deg) skewY(-2deg);
  color: white;
  background: linear-gradient(150deg, var(--art));
  box-shadow:
    inset 1px 1.5px 2px #ffffffd0,
    inset -2px -3px 5px #0001,
    2px 3px 0 var(--glow),
    3px 6px 0 var(--tone),
    6px 16px 21px color-mix(in srgb, var(--tone) 22%, transparent);
}
.status-card__art::before {
  content: "";
  position: absolute;
  inset: 6%;
  border-radius: 25%;
  border: 1px solid #fff4;
  background: linear-gradient(148deg, #fff3, transparent 49%);
}
.status-card__art svg {
  width: 60%;
  height: 60%;
  filter: drop-shadow(0 1px 1px #0002);
}
.status-card__facts {
  display: flex;
  align-items: stretch;
  flex-wrap: wrap;
  gap: 12px 0;
  background: color-mix(in srgb, var(--sax-surface, #fff) 42%, transparent);
  border-top: 1px solid color-mix(in srgb, var(--tone) 17%, transparent);
  padding: 18px var(--inset);
}
.status-fact {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 5px;
  flex: 1;
  min-width: 0;
  color: var(--sax-muted, #556b70);
  line-height: 1.4;
  padding-right: 14px;
}
.status-fact + .status-fact {
  border-left: 1px solid color-mix(in srgb, var(--tone) 17%, transparent);
  padding: 0 0 0 18px;
}
.status-fact strong,
.status-fact .entity-value__state {
  font-weight: 550;
  font-size: clamp(17px, 4cqw, 24px);
  color: var(--primary-text-color, #152e32);
  letter-spacing: -0.025em;
}
.status-link {
  padding: 16px 20px;
  min-height: 76px;
  text-decoration: none;
  color: inherit;
  font-weight: 550;
  font-size: 16px;
}
.status-link:hover {
  border-color: var(--sax-green);
}
.status-link > span {
  flex: 1;
  min-width: 0;
}
.status-link small {
  display: block;
  color: var(--sax-muted);
  font-size: 14px;
  font-weight: 400;
  margin-bottom: 4px;
}
.status-link strong {
  font-size: 21px;
  font-weight: 550;
  letter-spacing: -0.02em;
}
.status-link > svg:last-child {
  color: var(--sax-muted);
}
:is(.status-card, .rule-footer, .consumption-settings) .status-switch {
  padding: 0;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  font-weight: 550;
}
.status-switch .entity-control__description {
  flex: auto;
}
.status-switch .entity-control__feedback:empty {
  display: none;
}
:is(.status-card, .rule-footer, .consumption-settings)
  .status-switch
  input[type="checkbox"] {
  flex: none;
  appearance: none;
  position: relative;
  width: 44px;
  height: 26px;
  min-height: 26px;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 18px;
  background: var(--sax-muted, #556b70);
  cursor: pointer;
}
:is(.status-card, .rule-footer, .consumption-settings)
  .status-switch
  input:checked {
  background: #007460;
}
:is(.status-card, .rule-footer, .consumption-settings)
  .status-switch
  input:disabled {
  opacity: 0.65;
  cursor: default;
}
.status-switch input::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 1px 3px #0002;
}
.status-switch input:checked::after {
  transform: translateX(18px);
}
.status-switch input:indeterminate::after {
  transform: translateX(9px);
}
@media (forced-colors: active) {
  :is(.status-card, .rule-footer) .status-switch input[type="checkbox"] {
    appearance: auto;
  }
  .status-switch input::after {
    display: none;
  }
}
@container status (max-width:375px) {
  .status-card__header {
    gap: 6px;
  }
  .status-card__header h2 {
    font-size: 16px;
    gap: 6px;
  }
  .status-card__facts {
    padding-block: 14px;
  }
  .status-fact {
    font-size: 14px;
    padding-right: 9px;
  }
  .status-fact + .status-fact {
    padding-left: 10px;
  }
  .status-caption {
    font-size: 14px;
  }
}
@container status (max-width:330px) {
  .status-card__art {
    display: none;
  }
}
</style>
