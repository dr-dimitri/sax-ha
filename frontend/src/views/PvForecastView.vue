<script setup lang="ts">
import { computed, inject } from "vue";
import { SAX_DASHBOARD_KEY } from "../ha";
import { usePvForecast } from "../pv-forecast";
import { formatSavingsDate, formatSavingsNumber } from "../savings";
import type { HassEntity, HomeAssistant } from "../types";
import StatusCard from "../components/StatusCard.vue";
import DashboardIcon from "../components/DashboardIcon.vue";
import EditorActions from "../components/EditorActions.vue";
import SensorPicker from "../components/SensorPicker.vue";
import PvChart from "../components/PvChart.vue";

const props = defineProps<{
  hass: HomeAssistant;
  entryId: string;
  language: "de" | "en";
}>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const {
  current,
  draft,
  saving,
  saved,
  error,
  ready,
  dirty,
  request,
  newRoof,
  reset,
  change,
} = usePvForecast(props);
const de = computed(() => props.language === "de");
const internalName = computed(() =>
  de.value ? "Interne Prognose" : "Internal forecast",
);
const externalName = computed(() =>
  de.value ? "Externer Sensor" : "External sensor",
);
const forecast = computed(() =>
  ready.value ? current.value?.forecast : undefined,
);
const main = computed(() =>
  current.value?.internal
    ? forecast.value?.today
    : (forecast.value?.remaining ?? forecast.value?.tomorrow),
);
function amount(value: unknown, unit = "kWh") {
  const number = formatSavingsNumber(value, props.hass, 2);
  return number === null ? "—" : number + " " + unit;
}
const emptyMessage = computed(() => {
  if (!ready.value)
    return de.value ? "Verbindung unterbrochen" : "Disconnected";
  const data = current.value;
  if (data?.status === "waiting")
    return de.value ? "Wetterdaten werden geladen …" : "Loading weather data …";
  if (
    data?.internal ||
    data?.external?.remaining ||
    data?.external?.tomorrow ||
    !data?.can_edit
  )
    return de.value ? "Prognose nicht verfügbar" : "Forecast unavailable";
  if (data.external?.bridge)
    return de.value ? "Solarstart eingerichtet" : "Solar start configured";
  return de.value
    ? "Keine Ertragsprognose eingerichtet"
    : "No yield forecast configured";
});
const errorText = computed(() => {
  switch (error.value) {
    case "conflict":
      return de.value
        ? "Die Quelle wurde inzwischen geändert. Lade die aktuelle Auswahl, um den Entwurf zu ersetzen."
        : "The source changed elsewhere. Load the latest selection to replace your draft.";
    case "invalid_plant":
      return de.value
        ? "Prüfe die Dachwerte und verwende für jedes Dach einen eigenen Namen."
        : "Check the roof settings and use a unique name for each roof.";
    case "invalid_unit":
    case "invalid_sensor":
      return de.value
        ? "Wähle einen verfügbaren Energiesensor in Wh, kWh oder MWh."
        : "Choose an available energy sensor in Wh, kWh or MWh.";
    case "bridge_pv_start_required":
    case "invalid_bridge":
      return de.value
        ? "Für die Planung bis zum Solarstart brauchst du eine Zeitreihe aus pv_forecast."
        : "Charging until solar production starts requires a time series from pv_forecast.";
    case "forbidden":
      return de.value
        ? "Dir fehlt die Berechtigung für diese Prognose."
        : "You do not have permission to access this forecast.";
    case "load":
      return de.value
        ? "Prognose konnte nicht geladen werden."
        : "Could not load the forecast.";
    default:
      return de.value
        ? "Die Änderung konnte nicht gespeichert werden. Dein Entwurf bleibt erhalten."
        : "Could not save your changes. Your draft is preserved.";
  }
});
function energySensor(sensor: HassEntity) {
  return (
    !dashboard?.ownIds.value.has(sensor.entity_id) &&
    ["wh", "kwh", "mwh"].includes(
      String(sensor.attributes.unit_of_measurement).trim().toLowerCase(),
    )
  );
}
function bridgeSensor(sensor: HassEntity) {
  return current.value?.bridge_sources?.includes(sensor.entity_id) ?? false;
}
function addRoof() {
  const roofs = draft.value?.plant.roofs;
  if (!roofs || roofs.length >= 16) return;
  let index = roofs.length + 1;
  while (roofs.some((r) => r.name === newRoof(index).name)) index++;
  roofs.push(newRoof(index));
  change();
}
</script>

<template>
  <div class="pv-view">
    <p v-if="!ready" role="status">
      {{
        de
          ? "Warte auf die Verbindung zu Home Assistant …"
          : "Waiting for Home Assistant …"
      }}
    </p>
    <p v-else-if="!current && !error" role="status">
      {{ de ? "Prognose wird geladen …" : "Loading forecast …" }}
    </p>
    <div v-if="current" class="status-layout">
      <div class="pv-outlook">
        <StatusCard icon="sun" :title="de ? 'PV-Prognose' : 'PV forecast'">
          <template #control
            ><span class="pv-hint">{{
              current.internal ? internalName : externalName
            }}</span></template
          >
          <template v-if="main != null">
            <strong class="status-metric">{{ amount(main) }}</strong>
            <p class="status-caption">
              {{
                current.internal
                  ? de
                    ? "Ertrag heute"
                    : "Today’s yield"
                  : forecast?.remaining != null
                    ? de
                      ? "Heute verbleibend"
                      : "Remaining today"
                    : de
                      ? "Ertrag morgen"
                      : "Tomorrow’s yield"
              }}
            </p>
          </template>
          <strong v-else class="status-message">{{ emptyMessage }}</strong>
          <p
            v-if="current.internal && current.status === 'error'"
            role="status"
          >
            {{
              de
                ? "Der letzte Wetterabruf ist fehlgeschlagen oder veraltet. SAX ruft die Daten alle 30 Minuten ab."
                : "The last weather update failed or has expired. SAX requests data every 30 minutes."
            }}
          </p>
          <template v-else-if="current.internal && current.fetched_at && ready">
            <p v-if="forecast?.now_kw != null">
              {{ de ? "Aktuell geschätzt" : "Estimated now" }}
              <strong>{{ amount(forecast.now_kw, "kW") }}</strong>
            </p>
            <p class="pv-hint">
              {{ de ? "Stand" : "Updated" }}
              {{ formatSavingsDate(current.fetched_at, hass) }}
            </p>
          </template>
          <p
            v-else-if="
              !current.internal &&
              !current.external?.remaining &&
              !current.external?.tomorrow &&
              current.can_edit
            "
          >
            {{
              de
                ? "Wähle die interne Prognose oder einen vorhandenen Energiesensor."
                : "Choose the internal forecast or an existing energy sensor."
            }}
          </p>
          <template
            #facts
            v-if="forecast && (current.internal || main != null)"
          >
            <div
              class="status-fact"
              v-if="current.internal || forecast.remaining == null"
            >
              {{ de ? "Heute verbleibend" : "Remaining today"
              }}<strong>{{ amount(forecast.remaining) }}</strong>
            </div>
            <div
              class="status-fact"
              v-if="
                current.internal ||
                forecast.remaining != null ||
                forecast.tomorrow == null
              "
            >
              {{ de ? "Morgen" : "Tomorrow"
              }}<strong>{{ amount(forecast.tomorrow) }}</strong>
            </div>
            <div class="status-fact" v-if="current.internal">
              {{ de ? "Nächste Stunde" : "Next hour"
              }}<strong>{{ amount(forecast.next_hour) }}</strong>
            </div>
          </template>
        </StatusCard>
        <PvChart v-if="forecast?.days" :data="current" :hass="hass" :de="de" />
      </div>
      <form
        class="sax-card pv-source"
        @submit.prevent="request(true)"
        @input="change"
        :aria-busy="saving"
      >
        <h2 class="card-heading">
          <DashboardIcon name="device" class="heading-icon" />{{
            de ? "Prognosequelle" : "Forecast source"
          }}
        </h2>
        <fieldset v-if="draft && current.can_edit" :disabled="saving || !ready">
          <div class="pv-modes">
            <label
              v-for="mode in [true, false]"
              :key="String(mode)"
              :class="{ selected: draft.internal === mode }"
            >
              <input
                v-model="draft.internal"
                name="pv_mode"
                type="radio"
                :value="mode"
              />
              {{ mode ? internalName : externalName }}
            </label>
          </div>
          <template v-if="draft.internal">
            <p class="pv-hint">
              {{
                de
                  ? "Nach dem Speichern übermittelt SAX alle 30 Minuten den Standort aus Home Assistant und die Dachwinkel an Open-Meteo. Die Prognose gilt für Netzladung, Solarstart und Ladepause."
                  : "Once saved, SAX sends the Home Assistant location and roof angles to Open-Meteo every 30 minutes. The forecast covers grid charging, solar start and charging pauses."
              }}
            </p>
            <fieldset
              v-for="(roof, index) in draft.plant.roofs"
              :key="index"
              class="pv-roof"
            >
              <legend>{{ de ? "Dachfläche" : "Roof" }} {{ index + 1 }}</legend>
              <div class="pv-fields">
                <label
                  >Name<input
                    v-model="roof.name"
                    required
                    maxlength="64"
                    pattern=".*\S.*"
                    :name="'pv_name_' + index"
                /></label>
                <label
                  >{{ de ? "Leistung" : "Capacity" }} (kWp)<input
                    v-model.number="roof.kwp"
                    type="number"
                    step="any"
                    min="0.001"
                    max="10000"
                    required
                    :name="'pv_kwp_' + index"
                /></label>
                <label
                  >{{ de ? "Ausrichtung" : "Azimuth" }} (°)<input
                    v-model.number="roof.azimuth"
                    type="number"
                    step="any"
                    min="0"
                    max="360"
                    required
                    :name="'pv_azimuth_' + index"
                /></label>
                <label
                  >{{ de ? "Neigung" : "Tilt" }} (°)<input
                    v-model.number="roof.tilt"
                    type="number"
                    step="any"
                    min="0"
                    max="90"
                    required
                    :name="'pv_tilt_' + index"
                /></label>
              </div>
              <p class="pv-hint">
                {{
                  de
                    ? "Nord 0° · Ost 90° · Süd 180° · West 270°"
                    : "North 0° · East 90° · South 180° · West 270°"
                }}
              </p>
              <label
                >{{ de ? "Systemwirkungsgrad" : "System efficiency" }} (%)<input
                  v-model.number="roof.efficiency"
                  type="number"
                  step="any"
                  min="0.001"
                  max="100"
                  required
                  :name="'pv_efficiency_' + index"
              /></label>
              <button
                type="button"
                v-if="draft.plant.roofs.length > 1"
                @click="
                  draft.plant.roofs.splice(index, 1);
                  change();
                "
              >
                {{ de ? "Dachfläche entfernen" : "Remove roof" }}
              </button>
            </fieldset>
            <button
              type="button"
              v-if="draft.plant.roofs.length < 16"
              @click="addRoof"
            >
              <DashboardIcon name="plus" />{{
                de ? "Dachfläche hinzufügen" : "Add roof"
              }}
            </button>
            <label
              >{{
                de
                  ? "Gemeinsames AC-Limit (kW, optional)"
                  : "Shared AC limit (kW, optional)"
              }}<input
                v-model.number="draft.plant.inverter_kw"
                name="pv_limit"
                min="0.001"
                max="160000"
                step="any"
                type="number"
                :placeholder="de ? 'Ohne Begrenzung' : 'No limit'"
            /></label>
          </template>
          <template v-else>
            <p class="pv-hint">
              {{
                de
                  ? "Wähle für jede genutzte Funktion den passenden Energiesensor in Wh, kWh oder MWh. Die anderen Felder kannst du leer lassen."
                  : "Choose an energy sensor in Wh, kWh or MWh for each feature you use. Leave the other fields empty."
              }}
            </p>
            <SensorPicker
              :hass="hass"
              name="pv_remaining"
              v-model="draft.external.remaining"
              :filter="energySensor"
              :label="
                de
                  ? 'Ladepause · Restertrag heute'
                  : 'Charging pause · Remaining today'
              "
            />
            <SensorPicker
              :hass="hass"
              name="pv_tomorrow"
              v-model="draft.external.tomorrow"
              :filter="energySensor"
              :label="
                de
                  ? 'Dynamische Netzladung · Ertrag morgen'
                  : 'Dynamic grid charging · Tomorrow’s yield'
              "
            />
            <SensorPicker
              :hass="hass"
              name="pv_bridge"
              :invalid="
                error === 'bridge_pv_start_required' ||
                error === 'invalid_bridge'
              "
              v-model="draft.external.bridge"
              :filter="bridgeSensor"
              :label="
                de
                  ? 'Bis zum Solarstart · PV-Anlage'
                  : 'Until solar production starts · PV system'
              "
            />
            <p
              v-if="current.bridge_required && !draft.external.bridge"
              class="pv-hint"
            >
              {{
                de
                  ? "Die Laderegel „Bis zum Solarstrom“ ist aktiv. Wähle eine PV-Anlage aus pv_forecast oder ändere zuerst die Laderegel."
                  : "Charging until solar production starts is enabled. Choose a system from pv_forecast or change the charging rule first."
              }}
            </p>
            <p v-else class="pv-hint">
              {{
                de
                  ? "Für den Solarstart benötigt SAX die Zeitreihe einer Anlage aus pv_forecast. Wähle dafür einen ihrer Prognosesensoren."
                  : "Solar start planning needs a time series from pv_forecast. Select a forecast sensor from that installation."
              }}
            </p>
          </template>
          <EditorActions>
            <button type="submit" :disabled="!dirty || error === 'conflict'">
              {{ de ? "Übernehmen" : "Apply" }}
            </button>
            <button type="button" :disabled="!dirty" @click="reset">
              {{ de ? "Abbrechen" : "Cancel" }}
            </button>
          </EditorActions>
        </fieldset>
        <p v-else class="pv-hint">
          {{
            de
              ? "Nur Administratoren können die Prognosequelle ändern."
              : "Only administrators can change the forecast source."
          }}
        </p>
        <p v-if="saving || saved" role="status">
          {{
            saving
              ? de
                ? "Quelle wird gespeichert …"
                : "Saving source …"
              : de
                ? "Prognosequelle gespeichert."
                : "Forecast source saved."
          }}
        </p>
      </form>
    </div>
    <div v-if="error" class="pv-error" role="alert">
      <p>{{ errorText }}</p>
      <button
        v-if="error === 'conflict' || !current || error === 'load'"
        type="button"
        :disabled="!ready || saving"
        @click="
          if (error === 'conflict') reset();
          request();
        "
      >
        {{ de ? "Aktuelle Auswahl laden" : "Load latest selection" }}
      </button>
    </div>
  </div>
</template>

<style>
.pv-view .status-layout {
  align-items: start;
}
.pv-outlook,
.pv-source,
.pv-source fieldset,
.pv-fields,
.pv-source label {
  display: grid;
  min-width: 0;
  gap: 16px;
}
.pv-source,
.pv-chart {
  padding: clamp(16px, 3cqw, 26px);
  line-height: 1.45;
}
.pv-source h2,
.pv-source p,
.pv-chart .pv-hint {
  margin: 0;
}
.pv-source fieldset {
  border: 0;
  margin: 0;
  padding: 0;
}
.pv-source .pv-roof {
  border-block: 1px solid var(--sax-border);
  padding: 12px 0;
  gap: 12px;
}
.pv-roof legend {
  font-size: 16px;
  font-weight: 600;
  padding: 0 10px 0 0;
}
.pv-hint {
  color: var(--sax-muted);
  line-height: 1.5;
  font-size: 14px;
}
.pv-source label {
  font-weight: 500;
  gap: 6px;
  align-content: end;
}
.pv-view button,
.pv-source input:not([type="radio"]),
.pv-source select,
.pv-modes label {
  min-height: 44px;
  min-width: 0;
  padding: 8px 12px;
  border: 1px solid var(--sax-border);
  border-radius: 9px;
  color: inherit;
  background: var(--sax-surface);
  font: inherit;
}
.pv-source input:not([type="radio"]),
.pv-source select {
  width: 100%;
  font-weight: 400;
}
.pv-view button,
.pv-modes label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--sax-green);
  font-weight: 550;
  cursor: pointer;
}
.pv-view button:disabled,
.pv-source fieldset:disabled {
  opacity: 0.6;
  cursor: default;
}
.pv-view button:not(:disabled):hover {
  border-color: var(--sax-green);
}
.pv-modes,
.pv-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.pv-modes label {
  color: var(--sax-muted);
}
.pv-modes input {
  font: inherit;
  height: 17px;
  width: 17px;
  flex-shrink: 0;
  margin: 0;
}
.pv-modes .selected {
  background: color-mix(in srgb, var(--sax-green) 8%, var(--sax-surface));
  border-color: var(--sax-green);
  color: var(--sax-green);
}
.pv-view .status-fact strong {
  margin-top: auto;
}
.pv-error {
  color: var(--error-color, #c13628);
}
@container sax-content (max-width: 430px) {
  .pv-modes {
    grid-template-columns: 1fr;
    gap: 6px;
  }
  .pv-modes label {
    justify-content: start;
  }
  .pv-view .status-fact {
    padding-inline: 7px;
  }
  .pv-view .status-fact:first-child {
    padding-left: 0;
  }
  .pv-view .status-fact strong {
    font-size: 16px;
  }
}
</style>
