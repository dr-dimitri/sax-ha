<script setup lang="ts">
import StatusCard from "./StatusCard.vue";
import DashboardIcon from "./DashboardIcon.vue";
import { computed, inject, useId } from "vue";
import { useStoragePrices } from "../storage-prices";
import { SAX_DASHBOARD_KEY } from "../ha";
import {
  finiteValue,
  formatSavingsDate,
  formatSavingsNumber,
} from "../savings";
import type { HomeAssistant } from "../types";
import { timeSeconds } from "../time";

const props = defineProps<{
  hass?: HomeAssistant;
  automatic: boolean | null;
  title?: string;
  details?: string;
  dynamic?: boolean;
}>();
const dashboard = inject(SAX_DASHBOARD_KEY);
const id = useId();
const { status: storageStatus } = useStoragePrices(dashboard);
const german = computed(() => dashboard?.language.value === "de");
const plan = computed(() => dashboard?.entity("sensor", "bridge_charge_plan"));
const allLowTariffs = computed(() => {
  const tariff = dashboard?.tariff.value;
  return (
    tariff?.tariff_type === "time_of_use" &&
    tariff.all_low_tariffs_enabled === true
  );
});
const control = computed(() =>
  dashboard?.entity("switch", "bridge_charge_enabled"),
);
const fixedTimeEnabled = computed(
  () => dashboard?.tariff.value?.fixed_time_charging?.enabled === true,
);
const fixedTargetSelected = computed(
  () =>
    dashboard?.tariff.value?.tariff_type === "time_of_use" &&
    !fixedTimeEnabled.value &&
    !allLowTariffs.value &&
    control.value?.available &&
    control.value.state?.state === "off",
);
// The method switch can arrive before the sensor publishes the new method's plan.
const previousMethodPlan = computed(() => {
  const state = plan.value?.available ? plan.value.state : null;
  return (
    fixedTargetSelected.value &&
    state &&
    (state.state !== "off" || state.attributes.enabled === true)
  );
});
const attributes = computed<Record<string, unknown>>(() =>
  previousMethodPlan.value ? {} : (plan.value?.state?.attributes ?? {}),
);
const fixedTimeStart = computed(() => {
  const fixed = dashboard?.tariff.value?.fixed_time_charging;
  if (!fixed?.enabled || !fixed.start || timeSeconds(fixed.start) === null)
    return null;
  return fixed.start.endsWith(":00") && fixed.start.length === 8
    ? fixed.start.slice(0, 5)
    : fixed.start;
});
const fixedTimeLabel = computed(() =>
  fixedTimeStart.value
    ? german.value
      ? `Feste Startzeit ${fixedTimeStart.value} Uhr`
      : `Scheduled start ${fixedTimeStart.value}`
    : null,
);
const discharge = computed(() =>
  dashboard?.entity("sensor", "discharge_forecast"),
);
const configurationHint = computed(() => {
  if (
    !control.value?.available ||
    control.value.state?.state !== "on" ||
    chargingActive.value
  )
    return null;
  switch (control.value?.state?.attributes.configuration_error) {
    case "bridge_pv_start_required":
      return german.value
        ? "Unter „Tarif → Preise & Zeiten“ eine PV-Prognosequelle auswählen."
        : "Select a solar forecast source under “Tariff → Prices & times”.";
    case "bridge_tariff_required":
      return german.value
        ? "Unter „Preise & Zeiten“ einen zeitvariablen Tarif einrichten."
        : "Configure a time-of-use tariff under “Prices & times”.";
    default:
      return null;
  }
});
const text = computed(() =>
  german.value
    ? {
        title: "Ladeplanung",
        automaticOff: "Automatische Netzladung ist ausgeschaltet.",
        automaticUnknown:
          "Der Status der automatischen Netzladung ist unbekannt.",
        missingStart: "Für die feste Startzeit fehlt eine gültige Uhrzeit.",
        allLowTariffs:
          "Der Speicher kann in jedem Zeitfenster mit einem Preis unter dem Standardpreis laden. Ladeziel und Schutzgrenzen gelten weiterhin.",
        noCharge: "Keine Ladung nötig",
        chargeNeeded: "Ladung voraussichtlich nötig",
        charging: "Ladung läuft",
        demandUnknown: "Ladebedarf offen",
        conflict: "Reichweite und Ladeplan weichen ab",
        unavailable: "Planstatus unbekannt",
        postChargeWaiting:
          "Nach Ladeende wird der Bedarf mit neuen Verbrauchsdaten geprüft.",
        incomplete: "Ladezeiten noch unvollständig.",
        waiting: "Für die Ladeplanung fehlen aktuelle Daten.",
        paused: "Netzladung pausiert.",
        complete: "Netzladung beendet.",
        completionPending:
          "Netzladung beendet. Fehlmenge ohne aktuelle Batteriedaten noch unbekannt.",
        unconfirmed: "Ladefluss noch unbestätigt.",
        noWindow: "Kein nutzbares Ladefenster im Niedertarif.",
        charge: "Netzladung",
        partial: "Teilladung",
        lowTariff: "im Niedertarif",
        firstTariff: "im ersten nutzbaren Niedertarif",
        emptyBattery: "Akku bei 0 %.",
      }
    : {
        title: "Charging plan",
        automaticOff: "Automatic grid charging is off.",
        automaticUnknown: "The status of automatic grid charging is unknown.",
        missingStart: "The scheduled start needs a valid time.",
        allLowTariffs:
          "The battery can charge in any period when the price is below the standard price. The charge target and protection limits still apply.",
        noCharge: "No charging needed",
        chargeNeeded: "Charging likely needed",
        charging: "Charging in progress",
        demandUnknown: "Charging need unknown",
        conflict: "Battery forecast and plan disagree",
        unavailable: "Plan status unavailable",
        postChargeWaiting:
          "Demand after charging is assessed from fresh consumption readings.",
        incomplete: "Charging times are incomplete.",
        waiting: "The charging plan needs up-to-date readings.",
        paused: "Grid charging paused.",
        complete: "Grid charging ended.",
        completionPending:
          "Grid charging ended. The shortfall is unknown until new battery readings arrive.",
        unconfirmed: "Charging power not yet confirmed.",
        noWindow: "No usable low-tariff charging window.",
        charge: "Grid charge",
        partial: "Partial charge",
        lowTariff: "at low tariff",
        firstTariff: "in the first available low-tariff window",
        emptyBattery: "Battery at 0%.",
      },
);
const status = computed(() => {
  if (previousMethodPlan.value) return "off";
  return plan.value?.available ? plan.value.state?.state : "unavailable";
});
const chargingActive = computed(
  () =>
    ["charging", "off"].includes(status.value ?? "") &&
    attributes.value.charging_active === true,
);
const fixedTargetLabel = computed(() => {
  if (!props.automatic || !fixedTargetSelected.value || status.value !== "off")
    return null;
  const entity = dashboard?.entity("number", "timed_charge_min_soc");
  const threshold = entity?.available ? finiteValue(entity.state?.state) : null;
  if (
    threshold === null ||
    !Number.isInteger(threshold) ||
    threshold < 0 ||
    threshold > 100
  )
    return null;
  const start = timestamp(attributes.value.empty_battery_start);
  if (start)
    return german.value
      ? `Akku bei 0 % – Ladestart zum Niedertarifbeginn am ${start} Uhr`
      : `Battery at 0% – charging planned for the start of low tariff on ${start}`;
  if (attributes.value.empty_battery_start_due === true)
    return german.value
      ? "Akku bei 0 % – Netzladung im Niedertarif freigegeben"
      : "Battery at 0% – grid charging permitted during this low-tariff period";
  // REQ-VUE-CHARGING: the exact threshold already appears in the rules.
  return german.value
    ? "Start im Niedertarif"
    : "Starts during low-tariff hours";
});
const reasons = computed<Record<string, string>>(() =>
  german.value
    ? {
        pv_start_missing:
          "Die PV-Prognose bestätigt noch keine 30 Minuten mit genug Solarstrom für den Verbrauch. Quelle unter „Preise & Zeiten“ prüfen.",
        consumption_missing:
          "Für die Prognose ist mindestens eine Minute Verbrauchsmessung nötig.",
        measurements_missing: "Aktuelle Batteriemesswerte fehlen.",
        calibration: "Batteriekalibrierung hat Vorrang.",
        pv_surplus: "PV-Überschuss vorhanden.",
        manual_charge: "Manuelle Ladung hat Vorrang.",
        soc_limit: "Der Speicher hat seine Ladegrenze erreicht.",
      }
    : {
        pv_start_missing:
          "The forecast has yet to show 30 minutes of solar power covering consumption. Check the source under “Prices & times”.",
        consumption_missing:
          "The forecast needs at least one minute of consumption readings.",
        measurements_missing: "Current battery readings are missing.",
        calibration: "Battery calibration takes priority.",
        pv_surplus: "Surplus solar power available.",
        manual_charge: "Manual charging takes priority.",
        soc_limit: "The battery has reached its charge limit.",
      },
);
const reason = computed(() => {
  const code = attributes.value.reason;
  if (configurationHint.value && code === "pv_start_missing") return null;
  return typeof code === "string" && Object.hasOwn(reasons.value, code)
    ? reasons.value[code]
    : null;
});
function number(value: unknown, min: number, max: number, digits = 1) {
  const numeric = finiteValue(value);
  return numeric !== null && numeric >= min && numeric <= max
    ? formatSavingsNumber(numeric, props.hass, digits)
    : null;
}
function instant(value: unknown) {
  // Backend timestamps need an explicit zone; local parsing invents an offset.
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(value)
  )
    return null;
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : null;
}
function timestamp(
  value: unknown,
  sameDayAs?: unknown,
  timeStyle: Intl.DateTimeFormatOptions["timeStyle"] = "short",
) {
  if (instant(value) === null) return null;
  if (sameDayAs) {
    const date = { dateStyle: "medium" } as const;
    if (
      formatSavingsDate(value, props.hass, date) ===
      formatSavingsDate(sameDayAs, props.hass, date)
    )
      return formatSavingsDate(value, props.hass, { timeStyle });
  }
  return formatSavingsDate(value, props.hass, {
    dateStyle: "medium",
    timeStyle,
  });
}
const timeZone = computed(
  () =>
    new Intl.DateTimeFormat("en", {
      timeZone: props.hass?.config?.time_zone,
      timeZoneName: "shortOffset",
    }),
);
function windowTimeStyle(start: number, end: number) {
  const offset = (time: number) =>
    timeZone.value
      .formatToParts(time)
      .find((part) => part.type === "timeZoneName")?.value;
  if (offset(start) !== offset(end)) return "long";
  return Math.floor(start / 60000) === Math.floor(end / 60000)
    ? "medium"
    : "short";
}
function forecastDescription(
  value: Record<string, unknown>,
  atValue: unknown,
  retained = false,
) {
  const at = timestamp(atValue);
  const minutes = number(value.observation_minutes, 1, 15, 0);
  const average = number(
    value.average_discharge_w,
    Number.MIN_VALUE,
    Infinity,
    0,
  );
  if (!at || !minutes || (!average && !retained)) return null;
  const basis =
    value.seasonal_forecast === true
      ? german.value
        ? "Saisonales Verbrauchsprofil"
        : "Seasonal consumption profile"
      : german.value
        ? average
          ? `durchschnittlich ${average} W über ${minutes} min`
          : `${minutes} min Verbrauchsmessung`
        : average
          ? `average ${average} W over ${minutes} min`
          : `${minutes} min of consumption readings`;
  const description = german.value
    ? `Ohne Netzladung reicht der Speicher ${retained ? "laut Plan" : "voraussichtlich"} bis ${at} Uhr (${basis}).`
    : `${retained ? "The plan estimates the battery will last" : "The battery should last"} until ${at} without grid charging (${basis}).`;
  return { at: atValue, description, basis };
}
const postChargeStatus = computed(() => {
  if (
    !plan.value?.available ||
    !completed.value ||
    !("post_charge_status" in attributes.value)
  )
    return null;
  const value = attributes.value.post_charge_status;
  return value === "needed" || value === "not_needed" ? value : "unknown";
});
const postChargeForecast = computed(() => {
  const value = attributes.value.post_charge_forecast_attributes;
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
});
const measuredForecast = computed(() => {
  if (!discharge.value?.available) return null;
  const state = discharge.value.state;
  return forecastDescription(state?.attributes ?? {}, state?.state);
});
const currentForecast = computed(() => {
  if (chargingActive.value) return null;
  if (postChargeStatus.value !== null) {
    const value = postChargeForecast.value;
    return value && postChargeStatus.value !== "unknown"
      ? forecastDescription(value, value.discharge_at)
      : null;
  }
  if (
    emptyBatteryStart.value ||
    (fixedTargetLabel.value &&
      attributes.value.empty_battery_start_due === true)
  )
    return null;
  if (attributes.value.seasonal_forecast === true)
    return forecastDescription(
      attributes.value,
      attributes.value.discharge_at,
      true,
    );
  return measuredForecast.value;
});
const completed = computed(
  () =>
    ["waiting_for_data", "complete", "insufficient"].includes(
      status.value ?? "",
    ) && timestamp(attributes.value.completed_at) !== null,
);
const demand = computed(() => {
  if (chargingActive.value) return "charging";
  if (fixedTimeStart.value) return "fixed-time";
  if (fixedTimeEnabled.value) return "unknown";
  if (fixedTargetLabel.value) return "fixed-target";
  if (postChargeStatus.value !== null)
    return postChargeStatus.value === "not_needed"
      ? "not-needed"
      : postChargeStatus.value;
  const shortfall = finiteValue(attributes.value.shortfall_kwh);
  const hasCompletion = attributes.value.completed_at != null;
  const evaluatedCompletion =
    completed.value &&
    timestamp(attributes.value.completion_evaluated_at) !== null &&
    shortfall !== null &&
    shortfall >= 0;
  // REQ-VUE-ELECTRICITY-TARIFF: an ended charge alone is no energy verdict.
  if (hasCompletion && !evaluatedCompletion) return "unknown";
  switch (status.value) {
    case "not_needed": {
      // Only the independent sensor can have changed since the plan was evaluated.
      const pv = instant(attributes.value.pv_start);
      const until = instant(currentForecast.value?.at);
      if (until !== null && pv !== null && pv - until >= 60_000)
        return "conflict";
      return "not-needed";
    }
    case "complete":
      return evaluatedCompletion && shortfall <= 0.001
        ? "not-needed"
        : "unknown";
    case "planned":
    case "charging":
    case "insufficient":
      return "needed";
    case "paused": {
      const target = finiteValue(attributes.value.target_soc);
      return (shortfall !== null && shortfall > 0) ||
        (timestamp(attributes.value.charge_start) &&
          timestamp(attributes.value.charge_end) &&
          target !== null &&
          target > 0 &&
          target <= 100)
        ? "needed"
        : "unknown";
    }
    default:
      return "unknown";
  }
});
const demandLabel = computed(() => {
  switch (demand.value) {
    case "charging":
      return text.value.charging;
    case "fixed-time":
      return fixedTimeLabel.value;
    case "fixed-target":
      return fixedTargetLabel.value;
    case "not-needed":
      return text.value.noCharge;
    case "conflict":
      return text.value.conflict;
    case "needed":
      return text.value.chargeNeeded;
    default:
      if (fixedTimeEnabled.value) return text.value.missingStart;
      if (status.value === "off") return null;
      if (
        !["paused", "complete", "insufficient", "waiting_for_data"].includes(
          status.value ?? "",
        )
      )
        return text.value.unavailable;
      return text.value.demandUnknown;
  }
});
function remainingDuration(seconds: number) {
  const minutes = Math.ceil(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  const parts: string[] = [];
  if (hours)
    parts.push(
      `${number(hours, 1, Infinity, 0)} ${german.value ? (hours === 1 ? "Stunde" : "Stunden") : hours === 1 ? "hour" : "hours"}`,
    );
  if (remainder || !hours)
    parts.push(
      `${remainder} ${german.value ? (remainder === 1 ? "Minute" : "Minuten") : remainder === 1 ? "minute" : "minutes"}`,
    );
  return parts.join(" ");
}
function percentage(value: unknown) {
  return number(value, 0, 100, Number.isInteger(finiteValue(value)) ? 0 : 1);
}
function energyAmount(value: unknown) {
  const kwh = finiteValue(value);
  if (kwh === null || kwh <= 0) return null;
  if (kwh < 0.01)
    return `${german.value ? "weniger als" : "less than"} ${formatSavingsNumber(0.01, props.hass, 2)} kWh`;
  return `${formatSavingsNumber(kwh, props.hass, 2)} kWh`;
}
const chargingDescription = computed(() => {
  const attr = attributes.value;
  const power = number(attr.charging_power_w, Number.MIN_VALUE, Infinity, 0);
  const target = percentage(attr.charging_target_soc);
  const max = percentage(attr.charging_max_soc);
  const seconds = finiteValue(attr.charging_remaining_seconds);
  const duration =
    seconds !== null && seconds >= 0 ? remainingDuration(seconds) : null;
  const de = german.value;
  return [
    power && (de ? `${power} W Ladeleistung` : `${power} W charging power`),
    seconds === 0
      ? de
        ? "Restdauer unter 1 Minute"
        : "less than 1 minute remaining"
      : duration
        ? de
          ? `noch etwa ${duration}`
          : `about ${duration} remaining`
        : de
          ? "Restdauer unbekannt"
          : "remaining time unknown",
    target && (de ? `Ladeziel ${target} %` : `target ${target}%`),
    max &&
    finiteValue(attr.charging_max_soc) !== finiteValue(attr.charging_target_soc)
      ? de
        ? `Netzladegrenze ${max} %`
        : `grid charging limit ${max}%`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");
});
const dataGap = computed(() => {
  if (!completed.value) return null;
  switch (attributes.value.data_gap_reason) {
    case "pv_start_missing":
      return german.value
        ? "Während der Ladung fehlte zeitweise die PV-Prognose."
        : "The solar forecast was temporarily unavailable during charging.";
    case "measurements_missing":
      return german.value
        ? "Während der Ladung fehlten zeitweise Batteriemesswerte."
        : "Battery readings were temporarily unavailable during charging.";
    default:
      return null;
  }
});
const assessment = computed(() => {
  const at = timestamp(attributes.value.completion_evaluated_at);
  if (!completed.value || !at) return null;
  return german.value
    ? `Letzte Ladung bewertet am ${at} Uhr.`
    : `Last charge assessed on ${at}.`;
});
const emptyBatteryStart = computed(
  () =>
    (fixedTargetLabel.value ||
      (!completed.value &&
        ["planned", "insufficient"].includes(status.value ?? ""))) &&
    timestamp(attributes.value.empty_battery_start),
);
const forecast = computed(() => {
  if (currentForecast.value) return currentForecast.value;
  if (
    completed.value ||
    emptyBatteryStart.value ||
    !["planned", "charging", "insufficient", "not_needed"].includes(
      status.value ?? "",
    )
  )
    return null;
  return forecastDescription(
    attributes.value,
    attributes.value.discharge_at,
    true,
  );
});
function solarStart(value: unknown, after?: unknown) {
  const at = timestamp(value, after);
  if (!at) return null;
  const previous = instant(after);
  if (
    previous !== null &&
    Math.floor(instant(value)! / 60_000) === Math.floor(previous / 60_000)
  )
    return german.value
      ? "Ab dann deckt PV voraussichtlich den Verbrauch."
      : "Solar power should cover consumption from then on.";
  return german.value
    ? `PV deckt den Verbrauch voraussichtlich ab ${at} Uhr.`
    : `Solar power should cover consumption from ${at}.`;
}
function shortfallDescription(pv?: string | null) {
  const amount = energyAmount(attributes.value.shortfall_kwh);
  const buffer = number(attributes.value.soc_buffer, 1, 100, 0);
  if (german.value) {
    const until = `Bis zum PV-Start${pv ? ` (${pv} Uhr)` : ""}`;
    const need = buffer ? " für Verbrauch und SOC-Puffer" : "";
    return amount
      ? `${until} fehlen voraussichtlich ${amount}${need}.`
      : `${until} reicht die Energie voraussichtlich nicht${need}.`;
  }
  const until = `before solar power takes over${pv ? ` at ${pv}` : ""}`;
  const need = buffer ? " for consumption and the battery reserve" : "";
  return amount
    ? `Expected shortfall of ${amount}${need} ${until}.`
    : `Available energy is unlikely to be sufficient${need} ${until}.`;
}
const description = computed(() => {
  const attr = attributes.value;
  if (chargingActive.value) {
    const shortfall =
      status.value === "charging" && (finiteValue(attr.shortfall_kwh) ?? 0) > 0;
    return [chargingDescription.value, shortfall && shortfallDescription()]
      .filter(Boolean)
      .join(". ");
  }
  const basis = forecast.value;
  const parts: (string | null | undefined)[] = [basis?.description];
  if (postChargeStatus.value !== null) {
    parts.push(
      postChargeStatus.value === "unknown"
        ? status.value === "waiting_for_data"
          ? text.value.completionPending
          : text.value.postChargeWaiting
        : solarStart(postChargeForecast.value?.pv_start, basis?.at),
    );
  } else if (completed.value) {
    if (status.value === "waiting_for_data")
      parts.push(text.value.completionPending);
    else {
      parts.push(text.value.complete);
      if (status.value === "insufficient") parts.push(shortfallDescription());
    }
  } else {
    switch (status.value) {
      case "planned":
      case "charging":
      case "insufficient": {
        const partial =
          status.value === "insufficient" ||
          (status.value === "charging" &&
            (finiteValue(attr.shortfall_kwh) ?? 0) > 0);
        if (status.value === "charging") parts.push(text.value.unconfirmed);
        const startAt = instant(attr.charge_start);
        const endAt = instant(attr.charge_end);
        const hasWindow = startAt !== null && endAt !== null && startAt < endAt;
        if (hasWindow) {
          const style = windowTimeStyle(startAt, endAt);
          const start = timestamp(attr.charge_start, basis?.at, style);
          const end = timestamp(attr.charge_end, attr.charge_start, style);
          const what = partial ? text.value.partial : text.value.charge;
          if (emptyBatteryStart.value) parts.push(text.value.emptyBattery);
          const tariff = emptyBatteryStart.value
            ? text.value.firstTariff
            : text.value.lowTariff;
          const sameStart = startAt === instant(basis?.at) && style === "short";
          if (german.value) {
            const from = sameStart ? "ab dann" : `von ${start}`;
            parts.push(
              `${what} ${tariff} ${from} bis ${end}${style === "long" ? "" : " Uhr"} geplant.`,
            );
          } else {
            parts.push(
              `${what} planned ${tariff} from ${sameStart ? "then" : start} to ${end}.`,
            );
          }
        } else if (partial && attr.reason === "no_usable_window") {
          parts.push(text.value.noWindow);
        } else if (!partial) {
          parts.push(text.value.incomplete);
        }
        const after = hasWindow ? attr.charge_end : basis?.at;
        if (partial)
          parts.push(shortfallDescription(timestamp(attr.pv_start, after)));
        else parts.push(solarStart(attr.pv_start, after));
        break;
      }
      case "not_needed":
        parts.push(solarStart(attr.pv_start, basis?.at));
        break;
      case "waiting_for_data":
        parts.push(
          reason.value ?? (configurationHint.value ? null : text.value.waiting),
        );
        break;
      case "paused":
        parts.push(text.value.paused, reason.value);
        break;
      case "complete":
        parts.push(text.value.complete);
        break;
    }
  }
  const pv = instant(
    postChargeStatus.value === "needed"
      ? postChargeForecast.value?.pv_start
      : attr.pv_start,
  );
  const dischargeAt = instant(basis?.at);
  if (
    demand.value === "needed" &&
    (status.value === "planned" || postChargeStatus.value === "needed") &&
    number(attr.soc_buffer, 1, 100, 0) &&
    pv !== null &&
    dischargeAt !== null &&
    dischargeAt >= pv
  )
    parts.push(
      german.value
        ? "Der Ladebedarf berücksichtigt den SOC-Puffer."
        : "Charging demand includes the battery reserve.",
    );
  return parts.filter(Boolean).join(" ");
});
const orderDetails = computed(() => {
  if (
    completed.value ||
    !["planned", "charging", "insufficient", "paused"].includes(
      status.value ?? "",
    )
  )
    return null;
  const amount = energyAmount(attributes.value.charge_energy_kwh);
  const target =
    !chargingActive.value && status.value !== "paused"
      ? percentage(attributes.value.target_soc)
      : null;
  return [
    amount &&
      (german.value
        ? `Geplante Lademenge ${amount}`
        : `Planned charge ${amount}`),
    target && (german.value ? `Ladeziel ${target} %` : `Target ${target}%`),
  ]
    .filter(Boolean)
    .join(" · ");
});
// REQ-VUE-CHARGING: keep the full explanation for uncertain plans,
// overnight windows and clock changes where short times are ambiguous.
const schedule = computed(() => {
  const basis = currentForecast.value;
  const { charge_start, charge_end, pv_start } = attributes.value;
  if (
    !props.automatic ||
    props.dynamic ||
    allLowTariffs.value ||
    status.value !== "planned" ||
    demand.value !== "needed" ||
    !basis ||
    configurationHint.value ||
    emptyBatteryStart.value
  )
    return null;
  const start = instant(charge_start);
  const end = instant(charge_end);
  const solar = instant(pv_start);
  if (
    start === null ||
    end === null ||
    start >= end ||
    solar === null ||
    instant(basis.at)! >= solar ||
    windowTimeStyle(start, end) !== "short"
  )
    return null;
  const day = (t: unknown) =>
    formatSavingsDate(t, props.hass, { dateStyle: "medium" });
  if (day(charge_start) !== day(charge_end)) return null;
  const clock = (t: unknown) =>
    timestamp(t, charge_start) + (german.value ? " Uhr" : "");
  return {
    date: day(charge_start),
    window: timestamp(charge_start, charge_start) + " – " + clock(charge_end),
    until: clock(basis.at),
    solar: clock(pv_start),
    basis: basis.basis,
  };
});
</script>

<template>
  <StatusCard
    class="electricity-activation"
    icon="battery"
    :title="title ?? (german ? 'Netzladung' : 'Grid charging')"
  >
    <template #control><slot name="control" /></template>
    <slot name="feedback" />
    <section class="electricity-plan" :aria-label="details">
      <slot v-if="dynamic" name="dynamic" />
      <section
        v-else-if="automatic !== true"
        class="charge-plan"
        :aria-labelledby="`${id}-charge-plan`"
      >
        <h3 :id="`${id}-charge-plan`">
          <DashboardIcon name="clock" class="heading-icon" />{{ text.title }}
        </h3>
        <p role="status" class="status-message">
          {{ automatic === false ? text.automaticOff : text.automaticUnknown }}
        </p>
        <p
          v-if="
            dashboard?.tariff.value?.tariff_type === 'time_of_use' &&
            measuredForecast
          "
          class="charge-plan__description charge-plan__forecast"
        >
          {{ measuredForecast.description }}
        </p>
      </section>
      <section
        v-else-if="allLowTariffs"
        class="charge-plan"
        :aria-labelledby="`${id}-charge-plan`"
      >
        <h2 :id="`${id}-charge-plan`">
          <DashboardIcon name="clock" class="heading-icon" />{{
            chargingActive ? `${text.title}: ` : text.title
          }}<span
            v-if="chargingActive"
            class="charge-plan__demand charge-plan__demand--charging"
            aria-live="polite"
            >{{ text.charging }}</span
          >
        </h2>
        <p class="charge-plan__description">
          {{
            chargingActive
              ? chargingDescription
              : (storageStatus ?? text.allLowTariffs)
          }}
        </p>
        <p v-if="chargingActive && storageStatus">{{ storageStatus }}</p>
      </section>
      <section
        v-else-if="schedule"
        class="charge-plan charge-plan--scheduled"
        aria-live="polite"
      >
        <strong class="status-metric">{{ schedule.window }}</strong>
        <div class="status-caption">
          <DashboardIcon name="clock" />
          {{ schedule.date }} ·
          {{ german ? "Im Niedertarif geplant" : "Planned at low tariff" }}
        </div>
        <p v-if="orderDetails" class="charge-plan__target">
          {{ orderDetails }}
        </p>
        <p v-if="storageStatus">{{ storageStatus }}</p>
      </section>
      <section
        v-else-if="
          (plan || control || currentForecast || fixedTimeEnabled) &&
          (demandLabel || description || configurationHint || storageStatus)
        "
        class="charge-plan"
        :aria-labelledby="`${id}-charge-plan`"
      >
        <h2 :id="`${id}-charge-plan`">
          <DashboardIcon name="clock" class="heading-icon" />{{
            demandLabel ? `${text.title}: ` : text.title
          }}<span
            v-if="demandLabel"
            class="charge-plan__demand"
            :class="`charge-plan__demand--${demand}`"
            aria-live="polite"
            >{{ demandLabel }}</span
          >
        </h2>
        <p v-if="storageStatus">{{ storageStatus }}</p>
        <template v-if="fixedTimeEnabled">
          <p v-if="chargingActive && fixedTimeLabel">{{ fixedTimeLabel }}</p>
          <p v-if="chargingActive" class="charge-plan__description">
            {{ chargingDescription }}
          </p>
        </template>
        <template v-else>
          <p v-if="configurationHint">
            {{ configurationHint }}
          </p>
          <p
            v-if="description"
            class="charge-plan__description"
            :class="{ 'charge-plan__forecast': currentForecast }"
          >
            {{ description }}
          </p>
          <p v-if="dataGap">{{ dataGap }}</p>
          <p v-if="assessment">{{ assessment }}</p>
          <p v-if="orderDetails" class="charge-plan__target">
            {{ orderDetails }}
          </p>
        </template>
      </section>
    </section>
    <template #facts v-if="schedule">
      <div class="status-fact charge-plan__forecast">
        <span>{{
          german ? "Ohne Netzladung bis" : "Without grid charging until"
        }}</span>
        <strong>{{ schedule.until }}</strong>
        <small>{{ schedule.basis }}</small>
      </div>
      <div class="status-fact">
        <span>{{ german ? "Solarstrom ab" : "Solar power from" }}</span>
        <strong>{{ schedule.solar }}</strong>
        <small>{{
          german
            ? "Voraussichtliche Bedarfsdeckung"
            : "Expected to cover consumption"
        }}</small>
      </div>
    </template>
  </StatusCard>
</template>

<style>
.charge-plan {
  min-width: 0;
  padding: 24px;
  border: var(--ha-card-border-width, 1px) solid
    var(--ha-card-border-color, var(--divider-color, #e0e0e0));
  border-radius: var(--ha-card-border-radius, 12px);
  background: var(--ha-card-background, var(--card-background-color, #fff));
  box-shadow: var(--ha-card-box-shadow, none);
  color: var(--primary-text-color, #212121);
}
.charge-plan h2,
.charge-plan h3 {
  margin: 0 0 20px;
  font-size: 18px;
  font-weight: 500;
  line-height: 1.5;
}
.charge-plan__demand--not-needed {
  color: color-mix(
    in srgb,
    var(--success-color, #008f35) 70%,
    var(--primary-text-color, #212121)
  );
}
.charge-plan__demand--needed,
.charge-plan__demand--fixed-time,
.charge-plan__demand--charging {
  color: color-mix(
    in srgb,
    var(--info-color, #1475e8) 70%,
    var(--primary-text-color, #212121)
  );
}
.charge-plan__demand--unknown,
.charge-plan__demand--conflict {
  color: color-mix(
    in srgb,
    var(--warning-color, #ef6c00) 70%,
    var(--primary-text-color, #212121)
  );
}
.charge-plan p {
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.charge-plan p:last-child {
  margin-bottom: 0;
}
.charge-plan__target {
  color: var(--secondary-text-color, #666);
}
@media (max-width: 600px) {
  .charge-plan {
    padding: 20px;
  }
}
@container sax-content (min-width: 860px) {
  .charge-plan {
    padding: 18px;
  }
  .charge-plan h2,
  .charge-plan h3 {
    margin-bottom: 12px;
    font-size: 16px;
  }
}
</style>
