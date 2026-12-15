<script setup lang="ts">
import { computed, inject, nextTick, ref } from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import type { HomeAssistant } from "../types";
import EnergySettings from "./EnergySettings.vue";
import EntityControl from "./EntityControl.vue";
import TimeWindowControl from "./TimeWindowControl.vue";
import ElectricityTariffView from "../views/ElectricityTariffView.vue";
import GridServingForecastSource from "./GridServingForecastSource.vue";
import DashboardIcon from "./DashboardIcon.vue";

defineProps<{ hass?: HomeAssistant; basePath?: string }>();
const emit = defineEmits<{
  done: [];
  navigate: [event: MouseEvent, target: string];
}>();
const dashboard = inject(SAX_DASHBOARD_KEY)!;
const de = computed(() => dashboard.language.value === "de");
const step = ref(0);
const heading = ref<HTMLElement>();
const editor = ref<{ busy: boolean }>();
const closing = ref(false);
const failed = ref(false);
const timed = computed(() =>
  dashboard.entity("switch", "timed_charge_enabled"),
);
const tariff = computed(() => dashboard.tariff.value?.tariff_type);
const simple = computed(
  () => tariff.value === "disabled" || tariff.value === "fixed",
);
const busy = computed(
  () => !!editor.value?.busy || (step.value === 2 && timed.value?.pending),
);
const steps = computed(() =>
  de.value
    ? [
        [
          "Energieflüsse",
          "Wähle die Leistungssensoren aus Home Assistant. Sie bestimmen, welche Geräte in der Übersicht erscheinen. Du kannst sie später in den Gerätedetails ändern.",
        ],
        [
          "Stromtarif",
          "Wähle dein Tarifmodell. Unter „Preise & Zeiten“ kannst du die PV-Prognose für morgen ergänzen. Du kannst diesen Schritt auch überspringen.",
        ],
        [
          "Netzladung",
          simple.value
            ? "Lege Start und Ende fest, bevor du die Netzladung einschaltest. Ohne Änderung bleiben deine Einstellungen erhalten."
            : "Prüfe die Laderegel und die aktiven Monate. Mit der Automatik erlaubst du die Netzladung.",
        ],
        [
          "PV-Prognose für heute",
          "Die Ladepause kann den restlichen Solarertrag des Tages berücksichtigen. Diese Energieprognose ist unabhängig von der aktuellen PV-Leistung.",
        ],
      ]
    : [
        [
          "Energy flows",
          "Choose power sensors from Home Assistant to show these devices in the overview. You can change them later in Device details.",
        ],
        [
          "Electricity tariff",
          "Choose your tariff. You can add tomorrow’s solar forecast under Prices & times or skip this step.",
        ],
        [
          "Grid charging",
          simple.value
            ? "Set the start and end times before turning on grid charging. Existing settings remain in effect until changed."
            : "Check the charging rule and active months. Enabling automation allows grid charging.",
        ],
        [
          "Today’s solar forecast",
          "The charging pause can account for the remaining solar yield today. This energy forecast is independent of live solar power.",
        ],
      ],
);
async function move(to: number) {
  if (busy.value || closing.value) return;
  failed.value = false;
  if (to < 0 || to >= steps.value.length) {
    closing.value = true;
    try {
      const config = dashboard.energy.value;
      if (config?.setup_pending)
        await dashboard.saveEnergy(null, config.revision);
      emit("done");
    } catch {
      failed.value = true;
    } finally {
      closing.value = false;
    }
    return;
  }
  step.value = to;
  await nextTick();
  heading.value?.focus({ preventScroll: true });
  heading.value?.scrollIntoView?.({ block: "start" });
}
</script>
<template>
  <div class="setup-guide">
    <section class="guide-head sax-card">
      <div class="guide-row">
        <strong
          ><DashboardIcon name="battery" badge />{{
            de ? "SAX Power einrichten" : "Set up SAX Power"
          }}</strong
        >
        <button
          type="button"
          class="guide-button guide-close"
          :disabled="busy || closing"
          @click="move(-1)"
        >
          {{ de ? "Schließen" : "Close" }}
        </button>
      </div>
      <ol :aria-label="de ? 'Einrichtungsschritte' : 'Setup steps'">
        <li
          v-for="([title], i) in steps"
          :key="i"
          :aria-current="i === step ? 'step' : undefined"
          :class="{ reached: i <= step }"
        >
          {{ title }}
        </li>
      </ol>
      <h2 tabindex="-1" ref="heading">
        <span>{{ step + 1 }} / {{ steps.length }}</span> {{ steps[step][0] }}
      </h2>
      <p>{{ steps[step][1] }}</p>
    </section>
    <EnergySettings v-if="step === 0" ref="editor" :hass="hass" guided />
    <div v-else-if="step === 2 && simple" class="guide-basic sax-card">
      <TimeWindowControl ref="editor" kind="timed_charge" />
      <EntityControl
        v-if="timed"
        domain="switch"
        entity-key="timed_charge_enabled"
      />
    </div>
    <ElectricityTariffView
      v-else-if="step === 1 || step === 2"
      ref="editor"
      :hass="hass"
      :base-path="basePath"
      :charging-only="step === 2"
      @navigate="(event, target) => emit('navigate', event, target)"
    />
    <div v-else class="guide-basic sax-card">
      <GridServingForecastSource ref="editor" :hass="hass" />
    </div>
    <footer class="guide-row" :aria-busy="closing">
      <button
        type="button"
        class="guide-button guide-back"
        v-if="step"
        :disabled="busy || closing"
        @click="move(step - 1)"
      >
        {{ de ? "Zurück" : "Back" }}
      </button>
      <p v-if="failed" role="alert">
        {{
          de
            ? "Abschluss fehlgeschlagen. Bitte erneut versuchen."
            : "Could not finish. Please try again."
        }}
      </p>
      <p v-else-if="closing" role="status">
        {{ de ? "Wird abgeschlossen …" : "Finishing …" }}
      </p>
      <p v-else-if="busy" role="status">
        {{
          de
            ? "Bitte schließe die Bearbeitung vor dem nächsten Schritt ab."
            : "Finish editing before continuing."
        }}
      </p>
      <button
        type="button"
        class="guide-button guide-next"
        :disabled="busy || closing"
        @click="move(step + 1)"
      >
        {{
          step === steps.length - 1
            ? de
              ? "Fertig"
              : "Finish"
            : de
              ? "Weiter"
              : "Next"
        }}<DashboardIcon name="next" />
      </button>
    </footer>
  </div>
</template>
<style>
.setup-guide {
  display: grid;
  gap: 16px;
  min-width: 0;
}
.setup-guide > * {
  min-width: 0;
}
.guide-head,
.guide-basic {
  padding: clamp(16px, 2.4cqi, 28px);
}
.guide-head {
  background: linear-gradient(
    112deg,
    var(--sax-surface),
    color-mix(in srgb, #00b09c 12%, var(--sax-surface))
  );
}
.guide-row,
.guide-head strong {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.guide-row {
  flex-wrap: wrap;
}
.guide-head strong {
  font-size: 17px;
  font-weight: 550;
}
.guide-head ol {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  padding: 0;
  list-style: none;
  margin: 20px 0;
}
.guide-head li {
  border-top: 4px solid var(--sax-border);
  padding-top: 8px;
  color: var(--sax-muted);
}
.guide-head li.reached {
  border-color: var(--sax-green);
}
.guide-head li[aria-current] {
  font-weight: 600;
  color: var(--sax-green);
}
.guide-head h2 {
  margin: 0;
  font-size: clamp(21px, 3cqi, 30px);
  letter-spacing: -0.03em;
  font-weight: 550;
  scroll-margin-top: 155px;
}
.guide-head h2 span {
  font-size: 0.65em;
  color: var(--sax-green);
  margin-right: 8px;
}
.guide-head p {
  max-width: 84ch;
  margin-bottom: 0;
}
.guide-next {
  margin-left: auto;
}
.guide-basic {
  display: grid;
  gap: 20px;
}
@container sax-content (max-width:600px) {
  .guide-head li {
    font-size: 0;
    padding: 0;
  }
  .guide-head ol {
    margin: 12px 0;
  }
  .guide-head strong {
    font-size: 15px;
    gap: 6px;
  }
  .guide-head .guide-close {
    padding: 8px;
  }
}
</style>
