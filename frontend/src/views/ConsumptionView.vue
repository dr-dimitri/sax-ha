<script setup lang="ts">
import { computed, ref, watch } from "vue";
import StatusCard from "../components/StatusCard.vue";
import DashboardIcon from "../components/DashboardIcon.vue";
import ConsumptionChart from "../components/ConsumptionChart.vue";
import {
  consumptionReport,
  consumptionCsv,
  difference,
  formatters,
  STEP,
} from "../consumption";
import { useConsumption } from "../useConsumption";
import type { Language } from "../tabs";
import type { HomeAssistant } from "../types";
import printStyles from "../consumption-print.css?inline";

const props = defineProps<{
  hass: HomeAssistant;
  entryId: string;
  language: Language;
  basePath: string;
}>();
defineEmits<{ navigate: [event: MouseEvent, target: string] }>();
const { data, pending, failure, load, change, selection } =
  useConsumption(props);
const de = computed(() => props.language === "de");
const f = computed(() => formatters(props.language, data.value?.zone ?? "UTC"));
const report = computed(() =>
  data.value ? consumptionReport(data.value) : null,
);
const preview = computed(() => data.value?.preview);
const settings = ref<HTMLDialogElement>();
const printArea = ref<HTMLElement>();
const exportError = ref(false);
const range = ref(false);
const bounds = computed(() => data.value?.bounds);
const from = ref("");
const to = ref("");
const current = computed(() => data.value?.nights.at(-1)?.date);
const loading = computed(() => pending.value === "load");
const working = computed(() => !!pending.value && !loading.value);
const label = computed(() =>
  de.value ? "Verbrauchsprognose" : "Consumption forecast",
);
const back = computed(() => props.basePath + "/laden");
const readyForExport = computed(
  () =>
    !!report.value?.nights.some((n) =>
      n.slots.some((s) => s.actual !== null || s.predicted !== null),
    ),
);
const reason = computed(() => {
  const messages = {
    method: [
      "Wähle die Ladeart „Bis zum Solarstrom“, um den Bedarf bis zum Solarstart zu sehen.",
      "Select “Until solar starts” to see demand until solar production.",
    ],
    off: [
      "Kurzzeitschätzung · Aufzeichnung aus",
      "Short-term estimate · Recording off",
    ],
    learning: [
      "Kurzzeitschätzung · Noch zu wenige Vergleichstage",
      "Short-term estimate · More comparable days needed",
    ],
    storage: [
      "Kurzzeitschätzung · Historie nicht verfügbar",
      "Short-term estimate · History unavailable",
    ],
    pv: [
      "Warte auf eine gültige Prognose für den Solarstart.",
      "Waiting for a valid solar forecast.",
    ],
    measurements: [
      "Warte auf aktuelle Verbrauchswerte.",
      "Waiting for current consumption readings.",
    ],
    seasonal: [
      "Saisonales Profil für neue Ladepläne",
      "Seasonal profile for new charging plans",
    ],
    preview: [
      "Saisonale Vorschau · Planung mit Kurzzeitschätzung",
      "Seasonal preview · Planning uses the short-term estimate",
    ],
  };
  return preview.value ? messages[preview.value.reason][de.value ? 0 : 1] : "";
});
const excluded = computed(() => {
  const names = {
    coverage: de.value ? "Weniger als 12 Minuten" : "Less than 12 minutes",
    season: de.value ? "Außerhalb der Saison" : "Outside the season",
    weekday: de.value ? "Anderer Tagestyp" : "Different day type",
  };
  return Object.entries(data.value?.comparison.excluded ?? {}).map(
    ([key, dates]) => ({
      name: names[key as keyof typeof names],
      dates: dates.map(f.value.day),
    }),
  );
});
const periodLabel = computed(() => {
  const nights = data.value?.nights;
  if (!nights?.length) return "";
  const day = f.value.day;
  return nights.length === 1
    ? (de.value ? "Nacht zum " : "Night ending ") + day(nights[0].date)
    : day(nights[0].date) + " – " + day(nights[nights.length - 1].date);
});
function setPeriod(days: 1 | 7 | 30) {
  range.value = false;
  void load({ days });
}
function toggleRange() {
  if (!range.value && data.value) {
    from.value = data.value.nights[0].date;
    to.value = current.value ?? "";
  }
  range.value = true;
}
function applyRange() {
  if (from.value && to.value && from.value <= to.value)
    void load({ start_date: from.value, end_date: to.value });
}
function signed(actual: number | null, forecast: number | null) {
  const n = difference(actual, forecast);
  return (n !== null && n > 0 ? "+" : "") + f.value.kwh(n, true);
}
function download() {
  if (!report.value || !data.value) return;
  const csv = consumptionCsv(
    report.value.nights,
    data.value.zone,
    props.language,
  );
  const a = document.createElement("a");
  a.download =
    "SAX-Power-" + data.value.nights[0].date + "-" + current.value + ".csv";
  a.href = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function print() {
  if (!printArea.value) return;
  const popup = window.open("", "_blank");
  exportError.value = !popup;
  if (!popup) return;
  try {
    popup.opener = null;
    const doc = popup.document;
    doc.documentElement.lang = props.language;
    doc.title = "SAX Power · " + label.value + " · " + periodLabel.value;
    const style = doc.createElement("style");
    style.textContent = printStyles;
    doc.head.append(style);
    const heading = doc.createElement("h1");
    heading.textContent = "SAX Power · " + label.value;
    const content = doc.importNode(printArea.value, true);
    content
      .querySelectorAll(
        ".screen-only,.consumption-marker,.consumption-tip,summary",
      )
      .forEach((el) => el.remove());
    // Keep the PDF compact unless the user opened the detailed table.
    content.querySelector(".consumption-values:not([open])")?.remove();
    content.querySelectorAll("details").forEach((d) => {
      const section = doc.createElement("section");
      section.className = d.className;
      section.append(...d.childNodes);
      d.replaceWith(section);
    });
    const svg = content.querySelector("svg");
    if (svg && svg.viewBox.baseVal.width > 900) {
      // Leave space for five-digit Y-axis labels when enlarging the type.
      const box = svg.viewBox.baseVal;
      svg.setAttribute(
        "viewBox",
        "-28 -8 " + (box.width + 54) + " " + (box.height + 16),
      );
      svg.querySelector("g[font-size]")?.setAttribute("font-size", "19");
    }
    doc.body.replaceChildren(heading, content);
    popup.focus();
    popup.print();
  } catch {
    popup.close();
    exportError.value = true;
  }
}
watch(data, (next, previous) => {
  if (!next?.can_edit || next.revision !== previous?.revision)
    settings.value?.close();
});
</script>
<template>
  <div class="consumption-view">
    <div class="consumption-heading">
      <a
        :href="back"
        class="consumption-back"
        @click="$emit('navigate', $event, back)"
        ><DashboardIcon name="next" />{{ de ? "Laden" : "Charging" }}</a
      >
      <button
        type="button"
        class="consumption-refresh"
        :disabled="!!pending"
        @click="load()"
      >
        <DashboardIcon name="cycle" />{{ de ? "Aktualisieren" : "Refresh" }}
      </button>
    </div>
    <p v-if="failure || data?.error" role="alert" class="consumption-error">
      {{
        failure === "save"
          ? de
            ? "Änderung fehlgeschlagen. Prüfe die bestätigten Einstellungen."
            : "Update failed. Check the confirmed settings."
          : de
            ? "Verbrauchsdaten nicht verfügbar. Prüfe Berechtigungen und lokalen Speicher."
            : "Consumption data unavailable. Check permissions and local storage."
      }}
    </p>
    <p role="status" aria-live="polite" class="consumption-progress">
      {{
        working
          ? de
            ? "Änderung wird gespeichert …"
            : "Saving changes …"
          : loading
            ? de
              ? "Verbrauchsdaten werden geladen …"
              : "Loading consumption data …"
            : ""
      }}
    </p>
    <template v-if="data && preview && report">
      <div class="status-layout">
        <StatusCard icon="chart" :title="label">
          <template v-if="preview.need !== null && preview.solar !== null">
            <strong class="status-metric">{{ f.kwh(preview.need) }}</strong>
            <div class="status-caption">
              <DashboardIcon name="sun" />{{
                de ? "Bis zum Solarstrom " : "Until solar starts "
              }}{{ f.solarTime(data.now, preview.solar) }}
            </div>
            <p>{{ reason }}</p>
          </template>
          <template v-else>
            <strong class="status-message">{{
              data.recording
                ? de
                  ? "Prognose ausstehend"
                  : "Forecast pending"
                : de
                  ? "Aufzeichnung aus"
                  : "Recording off"
            }}</strong>
            <p v-if="preview.reason !== 'off'">{{ reason }}</p>
            <p v-else>
              {{
                de
                  ? "Starte die Aufzeichnung, um Vergleichstage zu sammeln."
                  : "Start recording to collect comparable days."
              }}
            </p>
          </template>
          <template #facts>
            <div class="status-fact">
              <span>{{ de ? "Über dem SOC-Puffer" : "Above SOC reserve" }}</span
              ><strong>{{ f.kwh(preview.available) }}</strong>
            </div>
            <div class="status-fact">
              <span>{{
                de ? "Geplante Netzladung" : "Planned grid charge"
              }}</span
              ><strong>{{ f.kwh(preview.grid) }}</strong>
            </div>
          </template>
        </StatusCard>

        <section class="sax-card consumption-settings" :aria-busy="working">
          <h2 class="card-heading">
            <DashboardIcon name="clock" badge />{{
              de ? "Aufzeichnung & Planung" : "Recording & planning"
            }}
          </h2>
          <p v-if="!data.can_edit">
            {{
              de
                ? "Du hast für diesen Speicher nur Leserechte."
                : "You have read-only access to this battery."
            }}
          </p>
          <label class="status-switch"
            >{{ de ? "Verbrauch aufzeichnen" : "Record consumption"
            }}<input
              type="checkbox"
              role="switch"
              :checked="data.recording"
              :disabled="!data.can_edit || !!pending"
              @change="change('recording', $event)"
          /></label>
          <p>
            {{
              de
                ? "Viertelstundenwerte bleiben bis zu 24 Monate lokal gespeichert."
                : "Quarter-hour readings are kept locally for up to 24 months."
            }}
          </p>
          <label class="status-switch"
            >{{ de ? "Für Ladeplanung verwenden" : "Use for charging plans"
            }}<input
              type="checkbox"
              role="switch"
              :checked="data.planning"
              :disabled="!data.can_edit || !data.recording || !!pending"
              @change="change('planning', $event)"
          /></label>
          <p>
            {{
              de
                ? "Gilt bei „Bis zum Solarstrom“ für neue Pläne mit ausreichender Historie."
                : "Applies to new “Until solar starts” plans with sufficient history."
            }}
          </p>
          <div class="consumption-info">
            <details>
              <summary>
                {{ de ? "Vergleichstage" : "Comparable days" }} ·
                {{ data.comparison.used.length }}
              </summary>
              <strong
                >{{ f.clock(data.comparison.start) }} –
                {{ f.clock(data.comparison.start + STEP) }} ·
                {{
                  data.comparison.watts === null
                    ? "—"
                    : Math.round(data.comparison.watts) + " W"
                }}</strong
              >
              <p>
                {{
                  de
                    ? "Für jede Viertelstunde zählt der Median von mindestens drei Tagen im Umkreis von 21 Kalendertagen, auch aus Vorjahren. Montag bis Freitag und Wochenenden werden getrennt betrachtet."
                    : "Each quarter uses the median of at least three days within 21 calendar days, including previous years. Weekdays and weekends are separate."
                }}
              </p>
              <p v-if="data.comparison.used.length">
                {{ de ? "Passend" : "Matching" }} ·
                {{ data.comparison.used.map(f.day).join(", ") }}
              </p>
              <details v-for="group in excluded" :key="group.name">
                <summary>{{ group.name }} · {{ group.dates.length }}</summary>
                <p>{{ group.dates.join(", ") }}</p>
              </details>
            </details>
            <button
              type="button"
              v-if="data.can_edit && data.has_history"
              :disabled="!!pending"
              @click="settings?.showModal()"
            >
              {{ de ? "Historie löschen" : "Clear history" }}
            </button>
          </div>
          <dialog ref="settings" aria-labelledby="delete-consumption">
            <h2 id="delete-consumption">
              {{
                de
                  ? "Verbrauchshistorie löschen?"
                  : "Delete consumption history?"
              }}
            </h2>
            <p>
              {{
                de
                  ? "Alle Messwerte und gespeicherten Prognosen dieses Geräts werden endgültig gelöscht. Die Schalter bleiben unverändert."
                  : "Permanently delete all readings and saved forecasts for this device. Both switches keep their settings."
              }}
            </p>
            <form method="dialog">
              <button autofocus>{{ de ? "Abbrechen" : "Cancel" }}</button>
              <button
                :disabled="!!pending"
                class="consumption-delete"
                @click="change('clear')"
              >
                {{ de ? "Endgültig löschen" : "Delete permanently" }}
              </button>
            </form>
          </dialog>
        </section>
      </div>

      <section class="sax-card consumption-analysis">
        <div class="consumption-heading">
          <h2 class="card-heading">
            <DashboardIcon name="chart" badge />{{
              de ? "Verbrauch im Verlauf" : "Consumption over time"
            }}
          </h2>
          <div
            class="consumption-periods"
            role="group"
            :aria-label="de ? 'Zeitraum' : 'Period'"
          >
            <button
              v-for="v in [1, 7, 30] as const"
              :key="v"
              :disabled="!!pending"
              :aria-pressed="
                !range && 'days' in selection && selection.days === v
              "
              @click="setPeriod(v)"
            >
              {{
                v === 1
                  ? de
                    ? "Nacht"
                    : "Night"
                  : v + (de ? " Nächte" : " nights")
              }}
            </button>
            <button
              :aria-pressed="range"
              :disabled="!!pending"
              @click="toggleRange"
            >
              {{ de ? "Zeitraum" : "Custom" }}
            </button>
          </div>
        </div>
        <form
          v-if="range"
          class="consumption-range"
          @submit.prevent="applyRange"
        >
          <label
            >{{ de ? "Von" : "From"
            }}<input
              type="date"
              v-model="from"
              required
              :min="bounds?.min"
              :max="to || bounds?.max"
          /></label>
          <label
            >{{ de ? "Bis" : "To"
            }}<input
              type="date"
              v-model="to"
              required
              :min="from || bounds?.min"
              :max="bounds?.max"
          /></label>
          <button :disabled="!!pending">
            {{ de ? "Zeitraum anzeigen" : "Show period" }}
          </button>
        </form>
        <div ref="printArea" class="consumption-report">
          <h3>{{ periodLabel }}</h3>
          <p class="print-only">
            {{ de ? "Stand" : "As of" }} {{ f.stamp(data.now) }} ·
            {{ data.zone }}
          </p>
          <ConsumptionChart
            :language="language"
            :zone="data.zone"
            :nights="report.nights"
          />
          <dl class="consumption-stats">
            <div>
              <dt>{{ de ? "Gemessen" : "Measured" }}</dt>
              <dd>{{ f.kwh(report.actual) }}</dd>
            </div>
            <div>
              <dt>{{ de ? "Prognose" : "Forecast" }}</dt>
              <dd>{{ f.kwh(report.predicted) }}</dd>
            </div>
            <div>
              <dt>{{ de ? "Abweichung" : "Difference" }}</dt>
              <dd>{{ signed(report.actual, report.predicted) }}</dd>
            </div>
            <div>
              <dt>{{ de ? "Messabdeckung" : "Coverage" }}</dt>
              <dd>{{ f.percent(report.coverage, report.elapsed) }}</dd>
            </div>
          </dl>
          <p
            v-if="
              report.measuredTotal !== null &&
              report.actual !== null &&
              report.measuredTotal - report.actual > 0.0005
            "
          >
            {{
              de
                ? "Gesamter gemessener Restbedarf einschließlich Zeiten ohne Prognose"
                : "Total measured residual demand including times without a forecast"
            }}
            · {{ f.kwh(report.measuredTotal) }}
          </p>
          <p>
            {{
              de
                ? "Jeweils 12 Uhr am Vortag bis 12 Uhr am gewählten Datum"
                : "From noon on the previous day to noon on the selected date"
            }}
            · {{ data.zone }}.
            {{
              de
                ? "Verglichen werden nur Zeiten mit Messung und Prognose. Positive Werte bedeuten eine Überschätzung. Fehlt für eine Viertelstunde das saisonale Profil, zeigt die Kurve die Kurzzeitschätzung."
                : "Only periods with readings and forecasts are compared. Positive differences indicate overestimates. The chart uses the short-term estimate when a quarter has no seasonal profile."
            }}
          </p>
          <p>
            {{
              de
                ? "Der Speicher erfasst den Restbedarf nach direktem Solarverbrauch. Bei leerem Speicher zählt der bereinigte Netzbezug. Fehlende Messzeiten bleiben offen."
                : "The battery measures demand after direct solar consumption. When empty, adjusted grid import is used. Missing readings remain gaps."
            }}
          </p>
          <details class="consumption-quality">
            <summary>
              {{ de ? "Prognosegüte" : "Forecast accuracy" }} ·
              {{ report.count }} {{ de ? "Viertelstunden" : "quarters" }}
            </summary>
            <h3 class="print-only">
              {{ de ? "Prognosegüte" : "Forecast accuracy" }}
              · {{ report.count }} {{ de ? "Viertelstunden" : "quarter hours" }}
            </h3>
            <p>
              {{
                de
                  ? "Mittlerer absoluter Fehler beider Schätzungen auf denselben abgeschlossenen Viertelstunden. Verglichen wird die letzte Schätzung vor Intervallbeginn."
                  : "Mean absolute error for both methods over the same completed quarters, using the last forecast issued before each interval."
              }}
            </p>
            <dl class="consumption-stats">
              <div>
                <dt>{{ de ? "Saisonal" : "Seasonal" }}</dt>
                <dd>{{ f.kwh(report.seasonalError, true) }}</dd>
              </div>
              <div>
                <dt>{{ de ? "Kurzzeit" : "Short-term" }}</dt>
                <dd>{{ f.kwh(report.shortError, true) }}</dd>
              </div>
              <div>
                <dt>{{ de ? "Vergleichsabdeckung" : "Paired coverage" }}</dt>
                <dd>{{ f.percent(report.paired, report.elapsed) }}</dd>
              </div>
            </dl>
          </details>
          <details class="consumption-values">
            <summary>
              {{ de ? "Werte als Tabelle" : "View data table" }}
              <small>
                ·
                {{
                  de ? "Aufgeklappt auch im PDF" : "Expand to include in PDF"
                }}</small
              >
            </summary>
            <h3 class="print-only">
              {{ de ? "Messwerte und Prognosen" : "Readings and forecasts" }}
            </h3>
            <div class="consumption-scroll">
              <table>
                <thead>
                  <tr>
                    <th>
                      {{
                        report.nights.length === 1
                          ? de
                            ? "Uhrzeit"
                            : "Time"
                          : de
                            ? "Nacht zum"
                            : "Night ending"
                      }}
                    </th>
                    <th>{{ de ? "Gemessen" : "Measured" }}</th>
                    <th>{{ de ? "Prognose" : "Forecast" }}</th>
                    <th>{{ de ? "Abweichung" : "Difference" }}</th>
                    <th>{{ de ? "Abdeckung" : "Coverage" }}</th>
                  </tr>
                </thead>
                <tbody v-if="report.nights.length === 1">
                  <tr v-for="s in report.nights[0].slots" :key="s.start">
                    <th>
                      <template
                        v-if="
                          report.nights[0].end - report.nights[0].start !==
                          86400
                        "
                        >{{ f.withZone(s.start) }}</template
                      >
                      <template v-else
                        >{{ f.clock(s.start) }}–{{
                          f.clock(s.start + STEP)
                        }}</template
                      >
                    </th>
                    <td>{{ f.kwh(s.actual, true) }}</td>
                    <td>{{ f.kwh(s.predicted, true) }}</td>
                    <td>{{ signed(s.actual, s.predicted) }}</td>
                    <td>
                      {{
                        s.status === "future" ? "—" : f.percent(s.seconds, STEP)
                      }}
                    </td>
                  </tr>
                </tbody>
                <tbody v-else>
                  <tr v-for="n in report.nights" :key="n.start">
                    <th>{{ f.day(n.date) }}</th>
                    <td>{{ f.kwh(n.actual) }}</td>
                    <td>{{ f.kwh(n.predicted) }}</td>
                    <td>{{ signed(n.actual, n.predicted) }}</td>
                    <td>
                      {{ f.percent(n.seconds, n.end - n.start) }}
                      <small v-if="n.seconds < n.end - n.start - 0.01">{{
                        de ? "unvollständig" : "incomplete"
                      }}</small>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>
        </div>
        <div class="consumption-actions">
          <button :disabled="!readyForExport || !!pending" @click="print">
            <DashboardIcon name="download" />{{
              de ? "Als PDF exportieren" : "Export as PDF"
            }}
          </button>
          <button :disabled="!readyForExport || !!pending" @click="download">
            <DashboardIcon name="download" />{{
              de ? "CSV herunterladen" : "Download CSV"
            }}
          </button>
        </div>
        <p v-if="exportError" role="alert">
          {{
            de
              ? "Druckansicht konnte nicht geöffnet werden. Bitte Pop-ups zulassen."
              : "Unable to open the print view. Allow pop-ups to export."
          }}
        </p>
      </section>
    </template>
  </div>
</template>
<style src="../consumption.css"></style>
