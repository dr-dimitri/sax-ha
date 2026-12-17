import { finiteValue, formatSavingsNumber } from "./savings";
import type { EnergySources, HassEntity, HomeAssistant } from "./types";

export type Endpoint = "pv" | "grid" | "battery" | "ev" | "home";
export interface Route {
  from: Endpoint | "unknown";
  to: Endpoint;
  watts: number;
}
export type EnergyBalance = ReturnType<typeof energyBalance>;
type Deviation =
  { kind: "pv" } | { kind: "ev"; index: number } | { kind: "unclear" };

export const BALANCE_TOLERANCE_W = 100;
const EPSILON_W = 0.000001;

// REQ-VUE-GENERAL: a positive reading still gives the direction when the
// other sensor is hidden. A complete household balance needs both readings.
export function batteryPower(charge: number | null, discharge: number | null) {
  if ((charge ?? 0) < 0 || (discharge ?? 0) < 0 || (charge && discharge))
    return null;
  if (charge) return -charge;
  if (discharge) return discharge;
  return charge === 0 && discharge === 0 ? 0 : null;
}

export function powerSensor(state: HassEntity): boolean {
  const { device_class, unit_of_measurement } = state.attributes;
  return (
    state.entity_id.startsWith("sensor.") &&
    (device_class == null || device_class === "power") &&
    ["W", "kW", "MW"].includes(String(unit_of_measurement))
  );
}

export function watts(state?: HassEntity): number | null {
  if (!state || !powerSensor(state)) return null;
  const n = finiteValue(state.state);
  if (n === null) return null;
  const unit = state.attributes.unit_of_measurement;
  return finiteValue(n * (unit === "MW" ? 1e6 : unit === "kW" ? 1e3 : 1));
}

export function displayPower(w: number, hass?: HomeAssistant): string {
  const value = Math.abs(w);
  if (value >= 1000) return formatSavingsNumber(value / 1000, hass) + " kW";
  return (
    formatSavingsNumber(value, hass, Number.isInteger(value) ? 0 : 2) + " W"
  );
}

function total(values: (number | null)[]): number | null {
  let sum = 0;
  for (const value of values) {
    if (value === null) return null;
    sum += value;
  }
  return finiteValue(sum);
}

function shortfall(residual: number): boolean {
  return residual < -BALANCE_TOLERANCE_W - EPSILON_W;
}

// REQ-VUE-ENERGY-FLOW: SAX grid and battery readings are fixed. Any PV
// sensor or bidirectional charger could supply the missing power. A regular
// charger can at most reduce its demand to zero. Never pick between ties.
function findDeviation(
  sources: EnergySources,
  loads: number[],
  residual: number,
): Deviation | null {
  if (!shortfall(residual)) return null;
  const boxes = sources.wallboxes.flatMap((box, i) =>
    box.bidirectional || !shortfall(residual + loads[i]) ? [i] : [],
  );
  if (sources.pv.length + boxes.length !== 1) return { kind: "unclear" };
  return sources.pv.length ? { kind: "pv" } : { kind: "ev", index: boxes[0] };
}

// REQ-VUE-ENERGY-FLOW: Only the signed balance is measured. With several
// simultaneous sources and sinks the individual paths are an illustration.
function distribute(
  balance: Record<Endpoint, number>,
  deviation: Deviation | null,
) {
  const routes: Route[] = [];
  const supply = (["pv", "ev", "battery", "grid"] as const).filter(
    (k) => balance[k] > 0,
  );
  const demand = (["home", "battery", "ev", "grid"] as const).filter(
    (k) => balance[k] < 0,
  );
  const remaining = { ...balance };
  for (const from of supply) {
    for (const to of demand) {
      const flow = Math.min(remaining[from], -remaining[to]);
      if (flow <= EPSILON_W) continue;
      routes.push({ from, to, watts: flow });
      remaining[from] -= flow;
      remaining[to] += flow;
    }
  }
  // REQ-VUE-ENERGY-FLOW: Show confirmed SAX demand even if none of
  // the measured sources can account for it. Never invent a PV/EV origin.
  if (deviation) {
    for (const to of ["battery", "grid"] as const) {
      if (remaining[to] < -EPSILON_W)
        routes.push({ from: "unknown", to, watts: -remaining[to] });
    }
  }
  return { routes, estimated: supply.length > 1 && demand.length > 1 };
}

export function energyBalance(
  sources: EnergySources | undefined,
  states: HomeAssistant["states"],
  grid: number | null,
  charge: number | null,
  discharge: number | null,
) {
  const battery =
    charge === null || discharge === null
      ? null
      : batteryPower(charge, discharge);
  const pv =
    !sources || sources.pv_mode === "unmetered"
      ? null
      : total(
          sources.pv.map((id) => {
            const value = watts(states[id]);
            return value === null ? null : Math.max(0, value);
          }),
        );
  const loads = (sources?.wallboxes ?? []).map((box) => {
    const value = watts(states[box.entity_id]);
    if (value === null) return null;
    const load = box.invert ? -value : value;
    return box.bidirectional ? load : Math.max(0, load);
  });
  const ev = sources ? total(loads) : null;
  const residual = total([grid, battery, pv, ev === null ? null : -ev]);
  if (
    !sources ||
    grid === null ||
    battery === null ||
    residual === null ||
    !loads.every((load) => load !== null)
  )
    return {
      grid,
      battery,
      pv,
      ev,
      home: null,
      deviation: null,
      routes: [] as Route[],
      estimated: false,
    };

  const deviation = findDeviation(sources, loads, residual);
  const shownPv = deviation?.kind === "pv" ? null : pv;
  const shownEv =
    deviation?.kind !== "ev"
      ? ev
      : loads.length === 1
        ? null
        : total(loads.filter((_, i) => i !== deviation.index));
  // REQ-VUE-ENERGY-FLOW: An excluded charger remains part of the total
  // household load. Missing generation cannot be reconstructed this way.
  const available = grid + battery + (shownPv ?? 0);
  const rest = available - (shownEv ?? 0);
  const home = shownPv === null || shortfall(rest) ? null : Math.max(0, rest);
  return {
    grid,
    battery,
    pv: shownPv,
    ev: shownEv,
    home,
    deviation,
    ...distribute(
      {
        grid,
        battery,
        pv: shownPv ?? 0,
        // Reserve SAX charging and export before assigning power to a car.
        ev: -Math.min(shownEv ?? 0, Math.max(0, available)),
        home: -(home ?? 0),
      },
      deviation,
    ),
  };
}
