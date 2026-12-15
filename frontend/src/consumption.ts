/** Local presentation of the authenticated snapshot (REQ-CONSUMPTION-HISTORY). */
import type { Language } from "./tabs";

type Maybe = number | null;
export type Row = [
  start: number,
  seconds: number,
  wh: number,
  source: "meter" | "battery" | "mixed" | null,
  issued: Maybe,
  shortW: Maybe,
  seasonalW: Maybe,
  solar: Maybe,
];
interface Period {
  date: string;
  start: number;
  end: number;
}
export interface ConsumptionData {
  now: number;
  bounds?: { min: string; max: string };
  zone: string;
  recording: boolean;
  planning: boolean;
  revision: string;
  can_edit: boolean;
  has_history: boolean;
  error: boolean;
  preview: {
    reason:
      | "method"
      | "measurements"
      | "storage"
      | "pv"
      | "off"
      | "learning"
      | "seasonal"
      | "preview";
    solar: Maybe;
    need: Maybe;
    available: Maybe;
    grid: Maybe;
    live: Maybe;
    projection: number[];
  };
  comparison: {
    start: number;
    watts: Maybe;
    used: string[];
    excluded: Partial<Record<"coverage" | "weekday" | "season", string[]>>;
  };
  nights: Period[];
  rows: Row[];
}
export interface Slot {
  start: number;
  seconds: number;
  actual: Maybe;
  predicted: Maybe;
  short: Maybe;
  seasonal: Maybe;
  issued: Maybe;
  source: Row[3];
  solar: Maybe;
  status: "gap" | "partial" | "measured" | "future";
}
export interface Night extends Period {
  slots: Slot[];
  actual: Maybe;
  predicted: Maybe;
  seconds: number;
  matched: number;
  solar: Maybe;
}

export const STEP = 900;
function energy(watts: Maybe, seconds: number) {
  return watts === null ? null : (watts * seconds) / 3600000;
}
export function difference(actual: Maybe, predicted: Maybe) {
  return actual === null || predicted === null ? null : predicted - actual;
}

export function consumptionReport(data: ConsumptionData) {
  const values = new Map(data.rows.map((row) => [row[0], row]));
  const { preview, now } = data;
  let shortError = 0,
    seasonalError = 0,
    count = 0,
    coverage = 0,
    elapsed = 0,
    paired = 0;
  let actualTotal = 0,
    measuredTotal = 0,
    forecastTotal = 0;
  const nights: Night[] = data.nights.map((period) => {
    const slots: Slot[] = [];
    let actual = 0,
      measuredKwh = 0,
      predicted = 0,
      seconds = 0,
      matched = 0;
    let solar: Maybe = null;
    for (let start = period.start; start < period.end; start += STEP) {
      const row = values.get(start);
      const duration = row?.[1] ?? 0;
      const measured = row && duration > 0 ? row[2] / 1000 : null;
      const future = start >= now && duration === 0;
      const index = (start - Math.floor(now / STEP) * STEP) / STEP;
      const projection =
        future && data.recording && preview.solar && start < preview.solar;
      // The current preview must never fill or revise a past prediction.
      const seasonal = energy(
        row?.[6] ?? (projection ? (preview.projection[index] ?? null) : null),
        duration || STEP,
      );
      const short = energy(
        row?.[5] ?? (projection ? preview.live : null),
        duration || STEP,
      );
      const estimate = seasonal ?? short;
      const expectedSolar = row?.[7] ?? (projection ? preview.solar : null);
      if (
        expectedSolar !== null &&
        expectedSolar >= period.start + 12 * 3600 &&
        expectedSolar < period.end &&
        expectedSolar >= start &&
        (solar === null || start <= solar)
      )
        solar = expectedSolar;
      slots.push({
        start,
        seconds: duration,
        actual: measured,
        predicted: estimate,
        short,
        seasonal,
        source: row?.[3] ?? null,
        issued: row?.[4] ?? (projection ? now : null),
        solar: expectedSolar,
        status: future
          ? "future"
          : duration <= 0
            ? "gap"
            : duration < STEP - 0.01
              ? "partial"
              : "measured",
      });
      elapsed += Math.max(0, Math.min(STEP, now - start));
      seconds += duration;
      if (measured === null) continue;
      measuredKwh += measured;
      if (estimate !== null) {
        actual += measured;
        predicted += estimate;
        matched += duration;
      }
      if (start + STEP <= now && seasonal !== null && short !== null) {
        count++;
        paired += duration;
        shortError += Math.abs(short - measured);
        seasonalError += Math.abs(seasonal - measured);
      }
    }
    coverage += seconds;
    measuredTotal += measuredKwh;
    forecastTotal += predicted;
    actualTotal += actual;
    if (
      period.start <= now &&
      now < period.end &&
      preview.solar &&
      preview.solar < period.end
    )
      solar = preview.solar;
    return {
      ...period,
      slots,
      seconds,
      matched,
      solar,
      actual: matched ? actual : seconds ? measuredKwh : null,
      predicted: matched ? predicted : null,
    };
  });
  const comparable = nights.some((n) => n.matched);
  return {
    nights,
    coverage,
    elapsed,
    paired,
    count,
    actual: comparable ? actualTotal : coverage ? measuredTotal : null,
    measuredTotal: coverage ? measuredTotal : null,
    predicted: comparable ? forecastTotal : null,
    shortError: count ? shortError / count : null,
    seasonalError: count ? seasonalError / count : null,
  };
}

export function formatters(language: Language, zone: string) {
  const locale = language === "de" ? "de-DE" : "en-GB";
  const clock = new Intl.DateTimeFormat(locale, {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const solarDate = new Intl.DateTimeFormat(locale, {
    timeZone: zone,
    month: "short",
    day: "numeric",
  });
  const day = new Intl.DateTimeFormat(locale, {
    timeZone: "UTC",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const zoned = new Intl.DateTimeFormat(locale, {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "shortOffset",
    hourCycle: "h23",
  });
  const stamp = new Intl.DateTimeFormat(locale, {
    timeZone: zone,
    dateStyle: "medium",
    timeStyle: "short",
  });
  const num = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const precise = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  });
  const percent = new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 1,
  });
  return {
    clock: (t: number) => clock.format(t * 1000),
    solarTime: (now: number, t: number) => {
      const day = solarDate.format(t * 1000);
      const date = day === solarDate.format(now * 1000) ? "" : day + " ";
      const time = clock.format(t * 1000);
      return date + (language === "de" ? "um " + time + " Uhr" : "at " + time);
    },
    withZone: (t: number) => zoned.format(t * 1000),
    stamp: (t: number) => stamp.format(t * 1000),
    day: (iso: string) => day.format(new Date(iso)),
    kwh: (n: Maybe, detail = false) =>
      n === null ? "—" : (detail ? precise : num).format(n) + " kWh",
    percent: (covered: number, total: number) =>
      total > 0 ? percent.format(covered / total) : "—",
    number: (n: number) => num.format(n),
  };
}

function timestampFormatter(zone: string) {
  const dt = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "longOffset",
    hourCycle: "h23",
  });
  return (epoch: number | null) => {
    if (epoch === null) return "";
    const p = Object.fromEntries(
      dt.formatToParts(epoch * 1000).map((v) => [v.type, v.value]),
    );
    return (
      p.year +
      "-" +
      p.month +
      "-" +
      p.day +
      "T" +
      p.hour +
      ":" +
      p.minute +
      ":" +
      p.second +
      (p.timeZoneName.replace("GMT", "") || "+00:00")
    );
  };
}

export function consumptionCsv(
  nights: Night[],
  zone: string,
  language: Language,
): string {
  const de = language === "de";
  const iso = timestampFormatter(zone);
  const number = (n: Maybe) =>
    n === null ? "" : String(+n.toFixed(7)).replace(".", de ? "," : ".");
  const lines = [
    de
      ? "Beginn;Ende;Prognosezeitpunkt;Methode;Prognose_kWh;Ist_kWh;Prognose_minus_Ist_kWh;Gültige_Minuten;Qualität;Quelle;Saisonal_kWh;Kurzzeit_kWh;Solarstart"
      : "Start;End;Issued;Method;Forecast_kWh;Actual_kWh;Forecast_minus_actual_kWh;Valid_minutes;Quality;Source;Seasonal_kWh;Short_term_kWh;Solar_start",
  ];
  for (const night of nights) {
    for (const s of night.slots) {
      lines.push(
        [
          iso(s.start),
          iso(s.start + STEP),
          iso(s.issued),
          s.seasonal !== null
            ? "seasonal"
            : s.short !== null
              ? "short_term"
              : "",
          number(s.predicted),
          number(s.actual),
          number(difference(s.actual, s.predicted)),
          number(s.seconds / 60),
          s.status,
          s.source ?? "",
          number(s.seasonal),
          number(s.short),
          iso(s.solar),
        ].join(";"),
      );
    }
  }
  return "\ufeff" + lines.join("\r\n") + "\r\n";
}
