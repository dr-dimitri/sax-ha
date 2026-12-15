import { finiteValue, formatSavingsNumber } from "./savings";
import type { EnergySources, HassEntity, HomeAssistant } from "./types";

export type Endpoint = "pv" | "grid" | "battery" | "ev" | "home";
export interface Route {
  from: Endpoint;
  to: Endpoint;
  watts: number;
}
export type EnergyBalance = ReturnType<typeof energyBalance>;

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

// REQ-VUE-ENERGY-FLOW: Only the signed balance is measured. With several
// simultaneous sources and sinks the individual paths are an illustration.
function distribute(balance: Record<Endpoint, number | null>) {
  const routes: Route[] = [];
  if (Object.values(balance).includes(null))
    return { routes, estimated: false };
  const supply = (["pv", "ev", "battery", "grid"] as const).filter(
    (k) => balance[k]! > 0,
  );
  const demand = (["home", "battery", "ev", "grid"] as const).filter(
    (k) => balance[k]! < 0,
  );
  const remaining = { ...balance };
  for (const from of supply) {
    for (const to of demand) {
      const flow = Math.min(remaining[from]!, -remaining[to]!);
      if (flow <= 0.000001) continue;
      routes.push({ from, to, watts: flow });
      remaining[from]! -= flow;
      remaining[to]! += flow;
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
  const ev = !sources
    ? null
    : total(
        sources.wallboxes.map((box) => {
          const value = watts(states[box.entity_id]);
          if (value === null) return null;
          const load = box.invert ? -value : value;
          return box.bidirectional ? load : Math.max(0, load);
        }),
      );
  const residual = total([grid, battery, pv, ev === null ? null : -ev]);
  // Reject incomplete/contradictory samples instead of showing negative consumption.
  const home =
    residual === null || residual < -0.000001 ? null : Math.max(0, residual);
  return {
    grid,
    battery,
    pv,
    ev,
    home,
    ...distribute({
      grid,
      battery,
      pv,
      ev: ev === null ? null : -ev,
      home: home === null ? null : -home,
    }),
  };
}
