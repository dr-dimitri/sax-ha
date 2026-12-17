import { describe, expect, it } from "vitest";
import { energyBalance, watts } from "../src/energy-flow";
import type { EnergySources, HassEntity } from "../src/types";

const base: EnergySources = { pv_mode: "none", pv: [], wallboxes: [] };
const meter: EnergySources = { ...base, pv_mode: "meter", pv: ["sensor.pv"] };
const car = { entity_id: "sensor.ev", bidirectional: true, invert: false };
const chargingOnly = { ...car, bidirectional: false };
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
  it.each([0.01, 99.99, 100])(
    "keeps all readings for a %f W shortfall and never supplies negative home use",
    (shortfall) => {
      const result = energyBalance(
        { ...meter, wallboxes: [car] },
        { "sensor.pv": power(1.2, "kW"), "sensor.ev": power(700 + shortfall) },
        500,
        1000,
        0,
      );
      expect(result).toMatchObject({
        grid: 500,
        battery: -1000,
        pv: 1200,
        ev: 700 + shortfall,
        home: 0,
        deviation: null,
      });
      expect(result.routes).toEqual([
        { from: "pv", to: "battery", watts: 1000 },
        { from: "pv", to: "ev", watts: 200 },
        { from: "grid", to: "ev", watts: 500 },
      ]);
    },
  );
  it("compares converted watts without rounding the sensor display first", () => {
    const balance = (kw: number) =>
      energyBalance(meter, { "sensor.pv": power(kw, "kW") }, 200, 1301, 0);
    expect(balance(1.001)).toMatchObject({ home: 0, deviation: null });
    expect(balance(1.00099)).toMatchObject({
      grid: 200,
      battery: -1301,
      pv: null,
      home: null,
      deviation: { kind: "pv" },
      routes: [
        { from: "grid", to: "battery", watts: 200 },
        { from: "unknown", to: "battery", watts: 1101 },
      ],
    });
  });
  it("hides only an impossible charger and includes it in total home demand", () => {
    const result = energyBalance(
      ev,
      { "sensor.ev": power(0.801, "kW") },
      1200,
      500,
      0,
    );
    expect(result).toMatchObject({
      grid: 1200,
      battery: -500,
      ev: null,
      home: 700,
      deviation: { kind: "ev", index: 0 },
      routes: [
        { from: "grid", to: "home", watts: 700 },
        { from: "grid", to: "battery", watts: 500 },
      ],
    });
  });
  it("keeps the other charger when only one can explain the deficit", () => {
    const sources = {
      ...ev,
      wallboxes: [
        chargingOnly,
        { ...chargingOnly, entity_id: "sensor.second", invert: true },
      ],
    };
    const result = energyBalance(
      sources,
      {
        "sensor.ev": power(200),
        "sensor.second": power(-1.6, "kW"),
      },
      1400,
      0,
      0,
    );
    expect(result).toMatchObject({
      ev: 200,
      home: 1200,
      deviation: { kind: "ev", index: 1 },
      routes: [
        { from: "grid", to: "home", watts: 1200 },
        { from: "grid", to: "ev", watts: 200 },
      ],
    });
    const ambiguous = energyBalance(
      sources,
      {
        "sensor.ev": power(900),
        "sensor.second": power(-900),
      },
      1400,
      0,
      0,
    );
    expect(ambiguous).toMatchObject({
      ev: 1800,
      home: null,
      deviation: { kind: "unclear" },
      routes: [{ from: "grid", to: "ev", watts: 1400 }],
    });
  });
  it("keeps both readings when more solar or less car demand would fit SAX", () => {
    const result = energyBalance(
      { ...meter, wallboxes: [chargingOnly] },
      { "sensor.pv": power(1200), "sensor.ev": power(1000) },
      -600,
      0,
      0,
    );
    expect(result).toMatchObject({
      grid: -600,
      pv: 1200,
      ev: 1000,
      home: null,
      deviation: { kind: "unclear" },
      routes: [
        { from: "pv", to: "ev", watts: 600 },
        { from: "pv", to: "grid", watts: 600 },
      ],
    });
  });
  it("only singles out PV if the car cannot cover the deficit even at zero load", () => {
    const balance = (box: typeof car) =>
      energyBalance(
        { ...meter, wallboxes: [box] },
        { "sensor.pv": power(200), "sensor.ev": power(300) },
        -900,
        0,
        400,
      );
    expect(balance(chargingOnly)).toMatchObject({
      pv: null,
      ev: 300,
      home: null,
      deviation: { kind: "pv" },
      routes: [
        { from: "battery", to: "grid", watts: 400 },
        { from: "unknown", to: "grid", watts: 500 },
      ],
    });
    expect(balance(car)).toMatchObject({
      pv: 200,
      ev: 300,
      home: null,
      deviation: { kind: "unclear" },
      routes: [
        { from: "pv", to: "grid", watts: 200 },
        { from: "battery", to: "grid", watts: 400 },
        { from: "unknown", to: "grid", watts: 300 },
      ],
    });
  });
  it("never invents home consumption from insufficient vehicle supply", () => {
    const result = energyBalance(
      ev,
      { "sensor.ev": power(-400) },
      -900,
      0,
      300,
    );
    expect(result).toMatchObject({
      grid: -900,
      battery: 300,
      ev: null,
      home: null,
      deviation: { kind: "ev", index: 0 },
      routes: [
        { from: "battery", to: "grid", watts: 300 },
        { from: "unknown", to: "grid", watts: 600 },
      ],
    });
  });
  it("preserves SAX readings and their shared route even without external sensors", () => {
    const result = energyBalance(base, {}, 700, 820, 0);
    expect(result).toMatchObject({
      grid: 700,
      battery: -820,
      home: null,
      deviation: { kind: "unclear" },
    });
    expect(result.routes).toEqual([
      { from: "grid", to: "battery", watts: 700 },
      { from: "unknown", to: "battery", watts: 120 },
    ]);
    expect(energyBalance(base, {}, -800, 600, 0).routes).toEqual([
      { from: "unknown", to: "battery", watts: 600 },
      { from: "unknown", to: "grid", watts: 800 },
    ]);
  });
  it("keeps unavailable, unmeasured and inconsistent readings out of the balance", () => {
    for (const result of [
      energyBalance(undefined, {}, 700, 0, 0),
      energyBalance({ ...base, pv_mode: "unmetered" }, {}, 700, 0, 0),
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
      expect(result.deviation).toBeNull();
    }
    expect(watts(power("NaN"))).toBeNull();
    expect(watts(power(""))).toBeNull();
  });
});
