import { describe, expect, it } from "vitest";
import { energyBalance, watts } from "../src/energy-flow";
import type { EnergySources, HassEntity } from "../src/types";

const base: EnergySources = { pv_mode: "none", pv: [], wallboxes: [] };
const meter: EnergySources = { ...base, pv_mode: "meter", pv: ["sensor.pv"] };
const car = { entity_id: "sensor.ev", bidirectional: true, invert: false };
const ev: EnergySources = { ...base, wallboxes: [car] };
function power(state: number | string, unit = "W"): HassEntity {
  return {
    entity_id: "sensor.demo",
    state: String(state),
    attributes: { device_class: "power", unit_of_measurement: unit },
  };
}

describe("REQ-VUE-ENERGY-FLOW", () => {
  it.each([
    [2100, 1400, 0, 700, ["grid-home", "grid-battery"]],
    [0, 0, 900, 900, ["battery-home"]],
    [-200, 0, 1200, 1000, ["battery-home", "battery-grid"]],
    [0, 0, 0, 0, []],
  ] as const)(
    "balances grid %i, charging %i, discharging %i",
    (grid, charge, discharge, home, links) => {
      const balance = energyBalance(base, {}, grid, charge, discharge);
      expect(balance.home).toBe(home);
      expect(balance.routes.map((r) => r.from + "-" + r.to)).toEqual(links);
    },
  );
  it("sums inverters in different units and shows solar charging and export", () => {
    const sources: EnergySources = {
      ...base,
      pv_mode: "inverters",
      pv: ["sensor.east", "sensor.west"],
    };
    const states = {
      "sensor.east": power(2.4, "kW"),
      "sensor.west": power(950),
    };
    const result = energyBalance(sources, states, -400, 2000, 0);
    expect(result.pv).toBe(3350);
    expect(result.routes).toEqual([
      { from: "pv", to: "home", watts: 950 },
      { from: "pv", to: "battery", watts: 2000 },
      { from: "pv", to: "grid", watts: 400 },
    ]);
  });
  it("counts net vehicle power once across both sign conventions and directions", () => {
    const sources = {
      ...ev,
      wallboxes: [
        car,
        {
          ...car,
          entity_id: "sensor.second",
          invert: true,
          bidirectional: false,
        },
      ],
    };
    const states = {
      "sensor.ev": power(-3600),
      "sensor.second": power(-1.1, "kW"),
    };
    const balance = energyBalance(sources, states, -200, 800, 0);
    expect(balance.ev).toBe(-2500);
    expect(balance.routes).toEqual([
      { from: "ev", to: "home", watts: 1500 },
      { from: "ev", to: "battery", watts: 800 },
      { from: "ev", to: "grid", watts: 200 },
    ]);
    expect(
      energyBalance(sources, { ...states, "sensor.ev": power(400) }, 2100, 0, 0)
        .home,
    ).toBe(600);
    expect(
      energyBalance(sources, { ...states, "sensor.ev": power(-1100) }, 0, 0, 0)
        .routes,
    ).toEqual([]);
  });
  it("only credits return power when explicitly bidirectional", () => {
    const states = { "sensor.ev": power(300) };
    for (const bidirectional of [true, false]) {
      const result = energyBalance(
        { ...ev, wallboxes: [{ ...car, invert: true, bidirectional }] },
        states,
        10,
        0,
        0,
      );
      expect(result.home).toBe(bidirectional ? 310 : 10);
    }
  });
  it("marks the allocation of simultaneous PV and grid supply as estimated", () => {
    const result = energyBalance(
      meter,
      { "sensor.pv": power(0.002, "MW") },
      800,
      1500,
      0,
    );
    expect(result.estimated).toBe(true);
    expect(result.routes).toEqual([
      { from: "pv", to: "home", watts: 1300 },
      { from: "pv", to: "battery", watts: 700 },
      { from: "grid", to: "battery", watts: 800 },
    ]);
  });
  it("keeps unavailable, unmeasured and inconsistent readings out of the balance", () => {
    for (const result of [
      energyBalance(undefined, {}, 700, 0, 0),
      energyBalance({ ...base, pv_mode: "unmetered" }, {}, 700, 0, 0),
      energyBalance(base, {}, -800, 600, 0),
      energyBalance(base, {}, 700, 200, 100),
      energyBalance(base, {}, null, 0, 400),
      energyBalance(base, {}, 700, null, 0),
      energyBalance(ev, { "sensor.ev": power("unavailable") }, 700, 0, 0),
      energyBalance(meter, { "sensor.pv": power(3, "kWh") }, 700, 0, 0),
      energyBalance(
        { ...meter, pv_mode: "inverters", pv: ["sensor.pv", "sensor.lost"] },
        { "sensor.pv": power(900) },
        700,
        0,
        0,
      ),
    ]) {
      expect(result.home).toBeNull();
      expect(result.routes).toEqual([]);
    }
    expect(watts(power("NaN"))).toBeNull();
    expect(watts(power(""))).toBeNull();
  });
});
