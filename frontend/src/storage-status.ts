import type { EnergyBalance } from "./energy-flow";
import type { SaxDashboard } from "./ha";
import { finiteValue } from "./savings";
import { displayTime, instant, timeSeconds } from "./time";
import type { EntityDomain } from "./types";

// REQ-VUE-GENERAL: describe only an unambiguous flow. An estimated route
// between several sources and consumers is not a measurement of its origin.
function activity(
  power: number | null,
  balance: EnergyBalance,
  full: boolean,
  de: boolean,
) {
  if (power === null)
    return {
      icon: "unknown",
      label: de ? "Ladestatus unklar" : "Status unknown",
    } as const;
  if (power < 0) {
    const incoming = balance.routes.filter((route) => route.to === "battery");
    const source =
      !balance.estimated && incoming.length === 1 ? incoming[0].from : null;
    if (source === "pv")
      return {
        icon: "sun",
        label: de ? "Lädt mit Solarstrom" : "Charging from solar",
      } as const;
    if (source === "grid")
      return {
        icon: "plug",
        label: de ? "Lädt aus dem Netz" : "Charging from grid",
      } as const;
    if (source === "ev")
      return {
        icon: "car",
        label: de ? "Lädt aus dem Auto" : "Charging from car",
      } as const;
    return {
      icon: "battery",
      label: de ? "Speicher lädt" : "Battery charging",
    } as const;
  }
  if (power > 0) {
    const outgoing = balance.routes.filter((route) => route.from === "battery");
    if (
      !balance.estimated &&
      outgoing.length === 1 &&
      outgoing[0].to === "home"
    )
      return {
        icon: "house",
        label: de ? "Versorgt das Haus" : "Powering the home",
      } as const;
    return {
      icon: "grid",
      label: de ? "Gibt Strom ab" : "Discharging",
    } as const;
  }
  if (full)
    return {
      icon: "full",
      label: de ? "Speicher ist voll" : "Battery full",
    } as const;
  return {
    icon: "idle",
    label: de ? "Lädt gerade nicht" : "Not charging",
  } as const;
}

export function storageClock(timeZone?: string) {
  const format = new Intl.DateTimeFormat("en", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  return (time: number) => {
    const parts = Object.fromEntries(
      format.formatToParts(time).map((part) => [part.type, part.value]),
    );
    return {
      day: Date.UTC(+parts.year, +parts.month - 1, +parts.day),
      month: +parts.month,
      clock: parts.hour + ":" + parts.minute,
      seconds: +parts.hour * 3600 + +parts.minute * 60 + +parts.second,
    };
  };
}

function windows(raw: unknown) {
  if (!Array.isArray(raw)) return [];
  // Adjacent price slots form one uninterrupted charge, not another start.
  const sorted = raw
    .flatMap((slot) => {
      const start = instant(slot?.start),
        end = instant(slot?.end);
      return start !== null && end !== null && end > start
        ? [{ start, end }]
        : [];
    })
    .sort((a, b) => a.start - b.start);
  const merged: typeof sorted = [];
  for (const slot of sorted) {
    const last = merged.at(-1);
    if (last && slot.start <= last.end) last.end = Math.max(last.end, slot.end);
    else merged.push(slot);
  }
  return merged;
}

export function storageStatus(
  dashboard: SaxDashboard,
  balance: EnergyBalance,
  power: number | null,
  now: number,
  local: ReturnType<typeof storageClock>,
) {
  function state(domain: EntityDomain, key: string) {
    const entity = dashboard.entity(domain, key);
    return entity?.available ? entity.state : undefined;
  }
  const sensor = (key: string) => state("sensor", key);
  const on = (key: string) => state("binary_sensor", key)?.state === "on";
  const de = dashboard.language.value === "de";
  const soc = finiteValue(sensor("soc")?.state);
  const current = activity(power, balance, soc === 100, de);
  const today = local(now);
  const later = (at: number | null) =>
    at !== null && at > now && local(at).day === today.day
      ? local(at).clock
      : null;
  const tariff = dashboard.tariff.value;
  const dynamic = tariff?.tariff_type === "dynamic";
  const tou = tariff?.tariff_type === "time_of_use";
  // Without a managed tariff the independent HA time window still works.
  const independent =
    tariff?.tariff_type === "disabled" || tariff?.tariff_type === "fixed";
  const fixed = dynamic || tou ? tariff?.fixed_time_charging : undefined;
  const enabled = state(
    "switch",
    dynamic ? "price_charge_enabled" : "timed_charge_enabled",
  )?.state;
  const month = state("switch", "timed_charge_month_" + today.month)?.state;
  const strategy = state("select", "price_charge_strategy")?.state ?? "";
  const bridge = state("switch", "bridge_charge_enabled");
  const plan = sensor("bridge_charge_plan");
  const attr = plan?.attributes;
  const bridgeStart = instant(attr?.charge_start);
  const bridgeEnd = instant(attr?.charge_end);
  const bridgeWindow =
    bridgeStart !== null && bridgeEnd !== null && bridgeStart < bridgeEnd;
  const price = sensor("price_charge_status_text");
  const status = price?.state ?? "";
  const priceRule = dynamic && !fixed?.enabled;
  const off =
    enabled === "off" ||
    (!independent && tariff?.automation_enabled === false) ||
    (priceRule && strategy === "off");
  // Only timed rules (including fixed starts under both tariffs) have months.
  const monthOff = (tou || independent || fixed?.enabled) && month === "off";
  const permitted =
    (dynamic || tou || independent) &&
    !off &&
    (enabled === "on" ||
      (!independent && tariff?.automation_enabled === true)) &&
    (priceRule || month === "on");
  const priceCurrent =
    priceRule &&
    ["relative", "smart", "absolute"].includes(strategy) &&
    (!price?.attributes.strategie || price.attributes.strategie === strategy) &&
    [
      "Lade aus Netz",
      "Warten auf Preisabfall",
      "Pausiert (Preisband)",
      "Pausiert (Netzladung aktiv)",
      "Pausiert (PV-Überschuss)",
      "Pausiert (Netzdienliches Laden aktiv)",
    ].includes(status);
  const slots = priceCurrent ? windows(price?.attributes.geplante_fenster) : [];
  const chargingFromGrid = current.icon === "plug";
  const open = de ? "Netzladung heute noch offen" : "Grid charging undecided";
  const none = de
    ? "Heute keine Netzladung geplant"
    : "No grid charge planned today";

  function nextStart() {
    if (!permitted || fixed?.enabled || independent) return null;
    if (priceRule) {
      if (!priceCurrent) return null;
      const next = slots.find((slot) => slot.start > now);
      if (next) return later(next.start);
      if (!price?.attributes.geplante_fenster)
        return later(instant(sensor("price_charge_next_start")?.state));
      return null;
    }
    if (
      tariff?.all_low_tariffs_enabled ||
      bridge?.attributes.configuration_error
    )
      return null;
    if (
      bridge?.state === "off" &&
      plan?.state === "off" &&
      attr?.enabled !== true &&
      soc === 0
    )
      return later(instant(attr?.empty_battery_start));
    if (
      bridge?.state !== "on" ||
      attr?.enabled === false ||
      attr?.completed_at ||
      !["planned", "insufficient"].includes(plan?.state ?? "")
    )
      return null;
    return bridgeWindow ? later(bridgeStart) : null;
  }

  function possible(time: string) {
    return de
      ? "Netzladung ab " + time + " möglich"
      : "Grid charge possible from " + time;
  }

  function outlook(): string {
    const start = nextStart();
    if (start) {
      if (chargingFromGrid)
        return de
          ? "Heute erneut um " + start + " geplant"
          : "Planned again at " + start + " today";
      return de
        ? "Heute " + start + " · Netzladung geplant"
        : "Grid charge planned today at " + start;
    }
    if (power === null) {
      if (
        (finiteValue(sensor("charge_power")?.state) ?? 0) > 0 &&
        (finiteValue(sensor("discharge_power")?.state) ?? 0) > 0
      )
        return de
          ? "Messwerte widersprechen sich"
          : "Conflicting power readings";
      return de ? "Aktuelle Messwerte fehlen" : "Power readings unavailable";
    }
    const manual = attr?.manual_grid_charge_active === true;
    const confirmed = priceRule
      ? on("price_charge_active")
      : on("timed_charge_active");
    if (chargingFromGrid) {
      if (manual)
        return de
          ? "Manuell gestartet · Ende offen"
          : "Manual charge · End unknown";
      const seconds = finiteValue(attr?.charging_remaining_seconds);
      const measured = instant(plan?.last_updated) ?? now;
      const end =
        attr?.charging_active === true && seconds !== null && seconds > 0
          ? measured + seconds * 1000
          : priceCurrent && confirmed && permitted
            ? slots.find((slot) => slot.start <= now && slot.end > now)?.end
            : undefined;
      const until = later(end ?? null);
      if (until)
        return de
          ? "Voraussichtlich bis " + until + " Uhr"
          : "Expected until " + until;
      return de ? "Ende noch offen" : "End time unknown";
    }
    if (power === 0 && on("grid_serving_active"))
      return de
        ? "Hält Platz für Solarstrom frei"
        : "Saving room for solar power";
    if (power === 0 && on("max_soc_clamped"))
      return de ? "Ladegrenze erreicht" : "Charge limit reached";
    if (power === 0 && (manual || (confirmed && permitted)))
      return de ? "Netzladung bestätigt" : "Grid charge confirmed";
    if (off)
      return de ? "Automatische Netzladung aus" : "Automatic grid charging off";
    if (monthOff)
      return de
        ? "Netzladung diesen Monat aus"
        : "Grid charging off this month";
    if (!permitted || !tariff) return open;
    if (independent) {
      const start = displayTime(state("time", "timed_charge_start")?.state);
      const end = displayTime(state("time", "timed_charge_end")?.state);
      if (!start || !end || start === end) return open;
      return timeSeconds(start)! > today.seconds ? possible(start) : none;
    }
    if (fixed?.enabled || tariff.all_low_tariffs_enabled) {
      const start = fixed?.enabled
        ? displayTime(fixed.start ?? undefined)
        : null;
      if (fixed?.enabled && !start) return open;
      const earliest = start ? timeSeconds(start)! : today.seconds;
      if (start && earliest <= today.seconds) return none;
      const restriction = tariff.storage_charging;
      const restricted =
        restriction?.use_efficiency && restriction.only_profitable;
      if (start && !restricted) return possible(start);

      // Use the integration's confirmed price comparison, including storage losses.
      const base = tariff.base_price_ct_kwh;
      if (
        base == null ||
        !tariff.windows ||
        (restricted && !tariff.storage_prices)
      )
        return open;
      const eligible = (price: number) =>
        (start !== null || price < base) &&
        (!restricted ||
          tariff.storage_prices?.some(
            (row) => row.import_ct_kwh === price && row.profitable,
          ));
      let initial = base;
      let next: string | null = null;
      for (const window of tariff.windows) {
        const from = timeSeconds(window.start);
        const to = timeSeconds(window.end);
        if (from === null || to === null || from === to) return open;
        if (
          from < to
            ? from <= earliest && earliest < to
            : from <= earliest || earliest < to
        )
          initial = window.price_ct_kwh;
        if (
          from > earliest &&
          eligible(window.price_ct_kwh) &&
          (!next || window.start < next)
        )
          next = window.start;
      }
      if (start && eligible(initial)) return possible(start);
      if (next) return possible(displayTime(next)!);
      return none;
    }
    if (priceRule) {
      if (status === "Keine Preisdaten")
        return de
          ? "Start offen · Strompreise fehlen"
          : "Start unknown · Prices missing";
      if (
        price?.attributes.strategie &&
        price.attributes.strategie !== strategy
      )
        return open;
      switch (status) {
        case "Pausiert (Preisband)":
          if (
            power === 0 &&
            !balance.estimated &&
            balance.routes.some(
              ({ from, to }) => from === "grid" && to === "home",
            )
          )
            return de
              ? "Haus nutzt günstigen Netzstrom"
              : "Home using low-cost grid power";
          break;
        case "Pausiert (Max. SOC)":
          return de ? "Ladegrenze erreicht" : "Charge limit reached";
        case "Ladung vom Speicher nicht bestätigt":
        case "Steuerbefehl vom Speicher nicht bestätigt":
          return de ? "Auftrag noch unbestätigt" : "Command not yet confirmed";
        case "Lade aus Netz":
          if (power === 0)
            return de ? "Netzladung angefordert" : "Grid charge requested";
          break;
        case "Warten auf Preisabfall":
          if (strategy === "absolute")
            return de
              ? "Wartet auf günstigeren Strom"
              : "Waiting for a lower price";
          break;
        case "PV-Prognose deckt Bedarf":
          return de
            ? "Solarstrom reicht wohl aus"
            : "Solar will likely be enough";
        default:
          if (!priceCurrent) return open;
      }
    } else if (bridge?.state === "on") {
      if (
        bridge.attributes.configuration_error === "bridge_pv_start_required" ||
        attr?.reason === "pv_start_missing"
      )
        return de
          ? "Start offen · Solarprognose fehlt"
          : "Start unknown · Solar data missing";
      if (
        !plan ||
        plan.state === "waiting_for_data" ||
        plan.state === "off" ||
        attr?.enabled === false
      )
        return open;
      if (plan.state === "planned" && !bridgeWindow) return open;
      if (
        power === 0 &&
        !attr?.completed_at &&
        (plan.state === "charging" ||
          (plan.state === "planned" &&
            bridgeWindow &&
            bridgeStart <= now &&
            now < bridgeEnd))
      )
        return de ? "Netzladung jetzt geplant" : "Grid charge planned now";
      if (plan.state === "not_needed") {
        const pv = instant(attr?.pv_start);
        const until = instant(sensor("discharge_forecast")?.state);
        if (pv && until && until < pv - 60000) return open;
        if (
          pv &&
          local(pv).day === today.day + 86400000 &&
          local(pv).seconds < 43200
        )
          return de
            ? "Reicht wohl bis morgen früh"
            : "Likely to last until morning";
      }
    } else if (bridge?.state === "off") {
      const threshold = finiteValue(
        state("number", "timed_charge_min_soc")?.state,
      );
      if (soc !== null && threshold !== null && soc > 0 && soc >= threshold)
        return de
          ? "Ladestand reicht noch aus"
          : "Charge level still sufficient";
    } else return open;
    const forecast = sensor("grid_serving_forecast");
    if (
      power >= 0 &&
      soc !== null &&
      soc < 100 &&
      forecast?.attributes.source_entity_id &&
      (finiteValue(forecast.state) ?? 0) > 0
    )
      return de ? "Solarladen heute möglich" : "Solar charge possible today";
    return none;
  }

  return { ...current, outlook: outlook() };
}
