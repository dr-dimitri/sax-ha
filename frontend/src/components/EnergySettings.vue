<script setup lang="ts">
import { computed, inject, ref, watch, nextTick } from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import { powerSensor, watts, displayPower } from "../energy-flow";
import type { EnergySources, HomeAssistant } from "../types";
import DashboardIcon from "./DashboardIcon.vue";

const props = defineProps<{ hass?: HomeAssistant; guided?: boolean }>();
const emit = defineEmits<{ start: [] }>();
const dashboard = inject(SAX_DASHBOARD_KEY)!;
const de = computed(() => dashboard.language.value === "de");
const config = computed(() => dashboard.energy.value!);
const source = computed(() => config.value.sources);
const labels = computed(() =>
  de.value
    ? {
        title: "Energieflüsse",
        edit: "Bearbeiten",
        setup: "Einrichtungsassistent",
        save: "Übernehmen",
        cancel: "Abbrechen",
        reset: "Zurücksetzen",
        pv: "PV-Produktion",
        kind: "Messung",
        none: "Keine PV-Anlage",
        unmetered: "PV ohne Leistungsmessung",
        inverters: "Wechselrichter",
        inverter: "Wechselrichter",
        meter: "PV-Smartmeter",
        meterHint:
          "Wähle die gesamte PV-Leistung am Erzeugungszähler. Der Netzanschluss ist bereits über SAX erfasst.",
        inverterHint:
          "Wähle die aktuelle AC-Leistung jedes Wechselrichters. Die Übersicht addiert alle Werte.",
        unknownHint:
          "Der Hausverbrauch bleibt ohne Messung der PV-Produktion offen.",
        boxes: "Wallboxen",
        box: "Wallbox",
        add: "Hinzufügen",
        remove: "Entfernen",
        choose: "Leistungssensor auswählen",
        bidirectional: "Bidirektional",
        sign: "Vorzeichen beim Laden",
        positive: "Positiv (+)",
        negative: "Negativ (−)",
        hint: "Pro Wallbox einen Leistungssensor wählen. Bei bidirektionalen Geräten zählt die Rückspeisung als Stromquelle. Die Übersicht zeigt die Summe nach Verrechnung.",
        empty: "Keine Wallbox",
        duplicate: "Jeder Sensor darf nur einmal vorkommen.",
        invalid:
          "Wähle für jedes Gerät einen verfügbaren Leistungssensor in W, kW oder MW.",
        conflict:
          "Die Auswahl wurde zwischenzeitlich geändert. Lade die aktuelle Auswahl, um weiterzubearbeiten.",
        reload: "Aktuelle Auswahl laden",
        saving: "Messquellen werden gespeichert …",
        saved: "Messquellen gespeichert.",
        failed: "Speichern fehlgeschlagen. Dein Entwurf bleibt erhalten.",
        offline: "Keine Verbindung zu Home Assistant.",
      }
    : {
        title: "Energy flows",
        edit: "Edit",
        setup: "Setup assistant",
        save: "Apply",
        cancel: "Cancel",
        reset: "Reset",
        pv: "Solar production",
        kind: "Metering",
        none: "No solar installation",
        unmetered: "Solar without power monitoring",
        inverters: "Inverters",
        inverter: "Inverter",
        meter: "Solar smart meter",
        meterHint:
          "Choose total solar output at the production meter. SAX already measures grid power.",
        inverterHint:
          "Choose each inverter's current AC power. The overview adds all readings.",
        unknownHint: "Home use is unavailable without a solar power reading.",
        boxes: "EV chargers",
        box: "Charger",
        add: "Add",
        remove: "Remove",
        choose: "Choose a power sensor",
        bidirectional: "Bidirectional",
        sign: "Sign when charging",
        positive: "Positive (+)",
        negative: "Negative (−)",
        hint: "Choose one power sensor per charger. Bidirectional chargers can supply power from the car. The overview shows the combined net power.",
        empty: "No charger",
        duplicate: "Select each sensor only once.",
        invalid:
          "Choose an available power sensor in W, kW or MW for each device.",
        conflict:
          "The selection has changed elsewhere. Load the latest selection before editing again.",
        reload: "Load current selection",
        saving: "Saving sources …",
        saved: "Sources saved.",
        failed: "Could not save. Your draft is preserved.",
        offline: "Disconnected from Home Assistant.",
      },
);
const draft = ref<EnergySources>({ pv_mode: "none", pv: [], wallboxes: [] });
const editing = ref(!!props.guided);
const saving = ref(false);
const saved = ref(false);
const error = ref<"failed" | "invalid" | "conflict" | null>(null);
const revision = ref(0);
const editButton = ref<HTMLButtonElement>();
const form = ref<HTMLFormElement>();
const selected = computed(() => [
  ...draft.value.pv,
  ...draft.value.wallboxes.map((box) => box.entity_id),
]);
const duplicate = computed(
  () =>
    new Set(selected.value.filter(Boolean)).size !==
    selected.value.filter(Boolean).length,
);
const online = computed(
  () => dashboard.ready.value && dashboard.connected.value,
);
const changed = computed(() => {
  const { pv_mode, pv, wallboxes } = draft.value;
  const current = source.value;
  return (
    pv_mode !== current.pv_mode ||
    pv.length !== current.pv.length ||
    pv.some((id, i) => id !== current.pv[i]) ||
    wallboxes.length !== current.wallboxes.length ||
    wallboxes.some(
      (box, i) =>
        box.entity_id !== current.wallboxes[i].entity_id ||
        box.invert !== current.wallboxes[i].invert ||
        box.bidirectional !== current.wallboxes[i].bidirectional,
    )
  );
});
const conflict = computed(
  () =>
    error.value === "conflict" ||
    (revision.value !== config.value.revision && !saving.value),
);
const locked = computed(() => saving.value || !online.value);
const choices = computed(() => {
  const own = dashboard.ownIds.value;
  const options = Object.values(props.hass?.states ?? {})
    .filter((state) => powerSensor(state) && !own.has(state.entity_id))
    .map((state) => {
      const power = watts(state);
      const name = String(state.attributes.friendly_name || state.entity_id);
      return {
        id: state.entity_id,
        name:
          name +
          (power === null
            ? " · –"
            : " · " + (power < 0 ? "−" : "") + displayPower(power, props.hass)),
        title: state.entity_id,
      };
    });
  for (const id of selected.value)
    if (id && !options.some((o) => o.id === id))
      options.push({ id, name: id + " · –", title: id });
  return options.sort((a, b) => a.name.localeCompare(b.name));
});
function reset(open = !!props.guided) {
  draft.value = {
    pv_mode: source.value.pv_mode,
    pv: [...source.value.pv],
    wallboxes: source.value.wallboxes.map((box) => ({ ...box })),
  };
  revision.value = config.value.revision;
  editing.value = open;
  error.value = null;
  saved.value = false;
}
reset();
watch(
  () => config.value?.revision,
  () => {
    if (config.value && !editing.value && !saving.value) reset();
  },
);
watch(
  draft,
  () => {
    saved.value = false;
    if (error.value !== "conflict") error.value = null;
  },
  { deep: true, flush: "sync" },
);
function modeChanged() {
  const mode = draft.value.pv_mode;
  draft.value.pv = mode === "meter" || mode === "inverters" ? [""] : [];
}
function edit() {
  reset(true);
  void nextTick(() => form.value?.querySelector("select")?.focus());
}
function cancel() {
  reset();
  void nextTick(() => editButton.value?.focus());
}
async function save() {
  if (locked.value || !changed.value || conflict.value || duplicate.value)
    return;
  saving.value = true;
  error.value = null;
  saved.value = false;
  try {
    await dashboard.saveEnergy(
      {
        ...draft.value,
        pv: [...draft.value.pv],
        wallboxes: draft.value.wallboxes.map((box) => ({ ...box })),
      },
      revision.value,
    );
    reset();
    saved.value = true;
    void nextTick(() => editButton.value?.focus());
  } catch (reason) {
    const code = (reason as { code?: string })?.code;
    error.value =
      code === "conflict"
        ? "conflict"
        : code === "invalid_sensor"
          ? "invalid"
          : "failed";
  } finally {
    saving.value = false;
  }
}
defineExpose({ busy: computed(() => saving.value || changed.value) });
</script>
<template>
  <section class="energy-settings" :class="{ 'sax-card': guided }">
    <header v-if="!guided">
      <h2 class="card-heading">
        <DashboardIcon name="power" badge />{{ labels.title }}
      </h2>
      <button
        v-if="!editing"
        type="button"
        ref="editButton"
        class="energy-edit"
        @click="edit"
      >
        {{ labels.edit }}
      </button>
    </header>
    <div v-if="!editing" class="energy-configured">
      <span
        >{{ labels[source.pv_mode]
        }}{{
          source.pv_mode === "inverters" ? " · " + source.pv.length : ""
        }}</span
      >
      <span>{{
        source.wallboxes.length
          ? labels.boxes + " · " + source.wallboxes.length
          : labels.empty
      }}</span>
      <button type="button" class="energy-start" @click="emit('start')">
        {{ labels.setup }}<DashboardIcon name="next" />
      </button>
    </div>
    <form v-else ref="form" :aria-busy="saving" @submit.prevent="save">
      <div class="energy-fields">
        <fieldset :disabled="locked">
          <legend class="card-heading">
            <DashboardIcon name="sun" badge />{{ labels.pv }}
          </legend>
          <label
            >{{ labels.kind }}
            <select
              v-model="draft.pv_mode"
              name="pv_mode"
              @change="modeChanged"
            >
              <option
                v-for="mode in [
                  'none',
                  'unmetered',
                  'inverters',
                  'meter',
                ] as const"
                :key="mode"
                :value="mode"
              >
                {{ labels[mode] }}
              </option>
            </select>
          </label>
          <p v-if="draft.pv_mode !== 'none'">
            {{
              draft.pv_mode === "meter"
                ? labels.meterHint
                : draft.pv_mode === "unmetered"
                  ? labels.unknownHint
                  : labels.inverterHint
            }}
          </p>
          <div class="energy-row" v-for="(_, i) in draft.pv" :key="i">
            <label
              >{{
                draft.pv_mode === "meter"
                  ? labels.meter
                  : labels.inverter + " " + (i + 1)
              }}
              <select v-model="draft.pv[i]" required :name="'pv_' + i">
                <option value="">{{ labels.choose }}</option>
                <option
                  v-for="option in choices"
                  :key="option.id"
                  :value="option.id"
                  :title="option.title"
                >
                  {{ option.name }}
                </option>
              </select>
            </label>
            <button
              type="button"
              v-if="draft.pv.length > 1"
              :aria-label="
                labels.inverter + ' ' + (i + 1) + ' · ' + labels.remove
              "
              @click="draft.pv.splice(i, 1)"
            >
              ×
            </button>
          </div>
          <button
            type="button"
            v-if="draft.pv_mode === 'inverters'"
            class="energy-add energy-add-pv"
            @click="draft.pv.push('')"
          >
            <DashboardIcon name="plus" />{{ labels.add }}
          </button>
        </fieldset>
        <fieldset :disabled="locked">
          <legend class="card-heading">
            <DashboardIcon name="plug" badge />{{ labels.boxes }}
          </legend>
          <p>{{ labels.hint }}</p>
          <div class="energy-box" v-for="(box, i) in draft.wallboxes" :key="i">
            <div class="energy-row">
              <label
                >{{ labels.box }} {{ i + 1 }}
                <select v-model="box.entity_id" required :name="'wallbox_' + i">
                  <option value="">{{ labels.choose }}</option>
                  <option
                    v-for="option in choices"
                    :key="option.id"
                    :value="option.id"
                    :title="option.title"
                  >
                    {{ option.name }}
                  </option>
                </select>
              </label>
              <button
                type="button"
                :aria-label="labels.box + ' ' + (i + 1) + ' · ' + labels.remove"
                @click="draft.wallboxes.splice(i, 1)"
              >
                ×
              </button>
            </div>
            <div class="energy-direction">
              <label
                >{{ labels.sign
                }}<select v-model="box.invert" :name="'invert_' + i">
                  <option :value="false">{{ labels.positive }}</option>
                  <option :value="true">{{ labels.negative }}</option>
                </select></label
              >
              <label
                ><input
                  v-model="box.bidirectional"
                  type="checkbox"
                  :name="'bidirectional_' + i"
                />{{ labels.bidirectional }}</label
              >
            </div>
          </div>
          <button
            type="button"
            class="energy-add energy-add-box"
            @click="
              draft.wallboxes.push({
                entity_id: '',
                bidirectional: false,
                invert: false,
              })
            "
          >
            <DashboardIcon name="plus" />{{ labels.add }}
          </button>
        </fieldset>
      </div>
      <p v-if="!online" role="alert">{{ labels.offline }}</p>
      <p v-else-if="conflict" role="alert">{{ labels.conflict }}</p>
      <p v-else-if="duplicate" role="alert">{{ labels.duplicate }}</p>
      <p v-else-if="error" role="alert">{{ labels[error] }}</p>
      <div v-if="!guided || changed || conflict" class="energy-actions">
        <button type="button" :disabled="saving" @click="cancel">
          {{ conflict ? labels.reload : guided ? labels.reset : labels.cancel }}
        </button>
        <button
          class="energy-save"
          type="submit"
          :disabled="locked || duplicate || conflict || !changed"
        >
          {{ labels.save }}
        </button>
      </div>
    </form>
    <p v-if="saving || saved" role="status">
      {{ saving ? labels.saving : labels.saved }}
    </p>
  </section>
</template>
<style>
.energy-settings {
  padding: clamp(16px, 2.4cqi, 28px);
  min-width: 0;
}
.device-details .energy-settings {
  border-top: 1px solid var(--sax-border);
}
.energy-settings header,
.energy-configured,
.energy-row,
.energy-actions,
.energy-direction {
  display: flex;
  align-items: center;
  gap: 12px;
}
.energy-settings header {
  justify-content: space-between;
}
.energy-settings h2,
.energy-settings legend {
  font-size: 18px;
  font-weight: 550;
  margin: 0;
}
.energy-settings p,
.setup-guide p {
  color: var(--sax-muted);
  line-height: 1.55;
  margin: 10px 0;
}
.energy-settings p[role="alert"],
.setup-guide p[role="alert"] {
  color: var(--error-color, #b92d39);
}
.energy-configured,
.energy-direction {
  flex-wrap: wrap;
}
.energy-configured span {
  color: var(--sax-muted);
}
.energy-settings button,
.setup-guide .guide-button {
  display: inline-flex;
  gap: 6px;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  padding: 8px 14px;
  min-height: 44px;
  background: var(--sax-surface);
  color: var(--sax-green);
  border: 1px solid var(--sax-border);
  font: inherit;
  font-weight: 550;
  cursor: pointer;
}
.energy-settings .energy-start {
  margin-left: auto;
  border: 0;
  padding: 0;
}
.energy-settings .energy-save,
.setup-guide .guide-next {
  background: var(--sax-green);
  color: var(--sax-surface);
}
.energy-settings button:disabled,
.setup-guide .guide-button:disabled {
  opacity: 0.55;
  cursor: default;
}
.energy-settings button:not(:disabled):hover,
.setup-guide .guide-button:not(:disabled):hover {
  box-shadow: 0 0 0 2px var(--sax-green);
}
.energy-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 4cqi, 52px);
}
.device-details .energy-fields {
  margin-top: 22px;
}
.energy-settings fieldset {
  border: 0;
  min-width: 0;
  padding: 0;
  margin: 0;
}
.energy-settings legend {
  margin-bottom: 12px;
  padding: 0;
  display: flex;
}
.energy-settings label {
  display: grid;
  gap: 6px;
  min-width: 0;
  flex: 1;
}
.energy-settings select {
  width: 100%;
  min-width: 0;
  border: 1px solid var(--sax-border);
  border-radius: 10px;
  font: inherit;
  color: inherit;
  background: var(--sax-surface);
  padding: 10px;
  min-height: 44px;
}
.energy-row,
.energy-direction {
  align-items: end;
  margin: 12px 0;
}
.energy-row button {
  width: 44px;
  font-size: 20px;
}
.energy-direction label:last-child {
  display: flex;
  align-items: center;
  min-height: 44px;
  flex: none;
}
.energy-direction input {
  width: 22px;
  height: 22px;
}
.energy-direction label:first-child {
  min-width: 156px;
}
.energy-actions {
  justify-content: end;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--sax-border);
  flex-wrap: wrap;
}
.energy-box + .energy-box {
  padding-top: 5px;
  border-top: 1px solid var(--sax-border);
}
@container sax-content (max-width:740px) {
  .energy-fields {
    grid-template-columns: minmax(0, 1fr);
  }
  .energy-configured {
    gap: 8px 16px;
    margin-top: 10px;
  }
  .energy-settings .energy-start {
    margin: 0;
  }
}
</style>
