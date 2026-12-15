import { describe, expect, it } from "vitest";
import { batteryPower, energyBalance } from "../src/energy-flow";
import type { SaxDashboard } from "../src/ha";
import { storageClock, storageStatus } from "../src/storage-status";
import type { HassEntity, TariffProfile } from "../src/types";

const zone = storageClock("Europe/Berlin");
const noon = "2026-09-30T10:00:00Z";
const evening = "2026-09-30T16:30:00Z";
const night = "2026-09-30T22:00:00Z";
const plan = {
  charge_start: evening,
  charge_end: "2026-09-30T17:00:00Z",
  enabled: true,
};
const none = "Heute keine Netzladung geplant";
const open = "Netzladung heute noch offen";
const scheduled = "Heute 18:30 · Netzladung geplant";
const paused = "Netzladung diesen Monat aus";

function fixture(dynamic = false) {
  const values: Record<string, HassEntity> = {};
  function set(
    key: string,
    value: string,
    attributes: Record<string, unknown> = {},
  ) {
    values[key] = {
      entity_id: key,
      state: value,
      attributes,
      last_updated: noon,
    };
  }
  const tariff: Partial<TariffProfile> = {
    tariff_type: dynamic ? "dynamic" : "time_of_use",
    automation_enabled: true,
    base_price_ct_kwh: 30,
    windows: [],
  };
  const dashboard = {
    language: { value: "de" },
    tariff: { value: tariff },
    entity(domain: string, key: string) {
      const state = values[domain + "." + key];
      return state
        ? {
            state,
            available: !["unknown", "unavailable"].includes(state.state),
          }
        : null;
    },
  } as SaxDashboard;
  set("sensor.soc", "60");
  set("switch.timed_charge_enabled", dynamic ? "off" : "on");
  set("switch.price_charge_enabled", dynamic ? "on" : "off");
  set("switch.timed_charge_month_9", "on");
  set("switch.grid_serving_month_9", "off");
  set("switch.bridge_charge_enabled", "on");
  set("sensor.bridge_charge_plan", "planned", plan);
  set("select.price_charge_strategy", "relative");
  const readings = {
    grid: 0,
    charge: 0 as number | null,
    discharge: 0 as number | null,
    solar: 0,
    car: 0,
  };
  function get(at = noon) {
    const { grid, charge, discharge, solar, car } = readings;
    set(
      "sensor.charge_power",
      charge === null ? "unavailable" : String(charge),
    );
    set(
      "sensor.discharge_power",
      discharge === null ? "unknown" : String(discharge),
    );
    set("sensor.pv", String(solar), { unit_of_measurement: "W" });
    set("sensor.car", String(car), { unit_of_measurement: "W" });
    const balance = energyBalance(
      {
        pv_mode: "meter",
        pv: ["sensor.pv"],
        wallboxes: [
          { entity_id: "sensor.car", bidirectional: true, invert: false },
        ],
      },
      values,
      grid,
      charge,
      discharge,
    );
    return storageStatus(
      dashboard,
      balance,
      batteryPower(charge, discharge),
      Date.parse(at),
      zone,
    );
  }
  return { set, tariff, readings, get };
}

describe("REQ-VUE-GENERAL: measured activity and today's outlook", () => {
  it.each([
    [
      { grid: 950, charge: 800 },
      "Lädt aus dem Netz",
      "Heute erneut um 18:30 geplant",
    ],
    [{ solar: 1400, charge: 800 }, "Lädt mit Solarstrom", scheduled],
    [{ car: -1200, charge: 800 }, "Lädt aus dem Auto", scheduled],
    [{ grid: 400, solar: 800, charge: 1100 }, "Speicher lädt", scheduled],
    [{ grid: 400, solar: 800, charge: 1200 }, "Speicher lädt", scheduled],
    [{ charge: 1000, solar: 900 }, "Speicher lädt", scheduled],
    [{ discharge: 600 }, "Versorgt das Haus", scheduled],
    [{ discharge: 600, grid: -100 }, "Gibt Strom ab", scheduled],
    [{ charge: null }, "Ladestatus unklar", scheduled],
    [{ charge: 0 }, "Lädt gerade nicht", scheduled],
  ] as const)(
    "separates activity %o from the later plan",
    (sample, label, outlook) => {
      const { readings, get } = fixture();
      Object.assign(readings, sample);
      expect(get()).toMatchObject({ label, outlook });
    },
  );
  it("uses the charging month independently of the solar hold month", () => {
    const { set, get, readings } = fixture();
    expect(get().outlook).toBe(scheduled);
    set("switch.timed_charge_month_9", "off");
    expect(get().outlook).toBe(paused);
    Object.assign(readings, { charge: 500, solar: 1000 });
    expect(get()).toMatchObject({
      label: "Lädt mit Solarstrom",
      outlook: paused,
    });
    set("switch.timed_charge_month_9", "unknown");
    expect(get().outlook).toBe(open);
    set("switch.timed_charge_enabled", "off");
    expect(get().outlook).toBe("Automatische Netzladung aus");
  });
  it("tracks the HA calendar when local midnight precedes UTC midnight", () => {
    const { set, get } = fixture();
    set("sensor.bridge_charge_plan", "planned", {
      charge_start: "2026-09-30T22:15:00Z",
      charge_end: "2026-09-30T23:15:00Z",
    });
    expect(get().outlook).toBe(none);
    expect(get(night).outlook).toBe(open);
    set("switch.timed_charge_month_10", "on");
    expect(get(night).outlook).toBe("Heute 00:15 · Netzladung geplant");
    expect(get("2026-09-30T23:15:00Z").outlook).toBe(none);
  });
  it.each([
    ["complete", plan, none],
    ["paused", plan, none],
    ["waiting_for_data", plan, open],
    [
      "waiting_for_data",
      { reason: "pv_start_missing" },
      "Start offen · Solarprognose fehlt",
    ],
    ["insufficient", plan, scheduled],
    ["insufficient", { ...plan, completed_at: noon }, none],
    ["planned", { ...plan, enabled: false }, open],
    ["planned", { ...plan, charge_start: "2026-09-30T18:30:00" }, open],
    ["planned", { ...plan, charge_end: noon }, open],
    [
      "not_needed",
      { pv_start: "2026-10-01T05:30:00Z" },
      "Reicht wohl bis morgen früh",
    ],
  ] as const)(
    "checks the bridge plan status %s with %o",
    (state, attr, expected) => {
      const { set, get } = fixture();
      set("sensor.bridge_charge_plan", state, attr);
      expect(get().outlook).toBe(expected);
    },
  );
  it("cannot revive a different charging method when a switch changes", () => {
    const { set, get, tariff } = fixture();
    set("switch.bridge_charge_enabled", "off");
    expect(get().outlook).toBe(none);
    set("number.timed_charge_min_soc", "40");
    expect(get().outlook).toBe("Ladestand reicht noch aus");
    set("sensor.soc", "0");
    set("sensor.bridge_charge_plan", "off", { empty_battery_start: evening });
    expect(get().outlook).toBe(scheduled);
    tariff.all_low_tariffs_enabled = true;
    expect(get().outlook).toBe(none);
    tariff.automation_enabled = false;
    expect(get().outlook).toBe("Automatische Netzladung aus");
  });
  it.each([true, false])(
    "treats a scheduled time as conditional and observes its months (dynamic %s)",
    (dynamic) => {
      const { set, get, tariff } = fixture(dynamic);
      tariff.fixed_time_charging = { enabled: true, start: "18:00:00" };
      set("select.price_charge_strategy", "off");
      expect(get().outlook).toBe("Netzladung ab 18:00 möglich");
      expect(get(evening).outlook).toBe(none);
      set("switch.timed_charge_month_9", "off");
      expect(get().outlook).toBe(paused);
    },
  );
  it.each(["fixed", "disabled"])(
    "uses the independent time window with tariff %s",
    (type) => {
      const { set, tariff, get } = fixture();
      tariff.tariff_type = type;
      tariff.automation_enabled = false;
      expect(get().outlook).toBe(open);
      set("time.timed_charge_start", "19:00:00");
      set("time.timed_charge_end", "06:00:00");
      expect(get().outlook).toBe("Netzladung ab 19:00 möglich");
      set("switch.timed_charge_month_9", "off");
      expect(get().outlook).toBe(paused);
      set("switch.timed_charge_enabled", "off");
      expect(get().outlook).toBe("Automatische Netzladung aus");
    },
  );
  it("uses only eligible later low tariffs and never promises a charge", () => {
    const { set, tariff, get } = fixture();
    tariff.all_low_tariffs_enabled = true;
    tariff.windows = [
      { start: "01:00", end: "05:00", price_ct_kwh: 15 },
      { start: "15:00", end: "16:00", price_ct_kwh: 30 },
      { start: "21:00", end: "23:00", price_ct_kwh: 15 },
      { start: "17:30", end: "19:00", price_ct_kwh: 28 },
    ];
    expect(get().outlook).toBe("Netzladung ab 17:30 möglich");
    tariff.storage_charging = {
      use_efficiency: true,
      only_profitable: true,
      efficiency_percent: 80,
    };
    tariff.storage_prices = [
      { import_ct_kwh: 15, stored_ct_kwh: 18.75, profitable: true },
      { import_ct_kwh: 28, stored_ct_kwh: 35, profitable: false },
    ];
    expect(get().outlook).toBe("Netzladung ab 21:00 möglich");
    tariff.all_low_tariffs_enabled = false;
    tariff.fixed_time_charging = { enabled: true, start: "18:00:00" };
    expect(get().outlook).toBe("Netzladung ab 21:00 möglich");
    tariff.windows = [{ start: "17:00", end: "06:00:00", price_ct_kwh: 15 }];
    expect(get().outlook).toBe("Netzladung ab 18:00 möglich");
    set("switch.timed_charge_month_9", "off");
    expect(get().outlook).toBe(paused);
  });
  it("identifies manual starts and uses the measurement timestamp for remaining time", () => {
    const { set, get, readings } = fixture();
    Object.assign(readings, { grid: 1000, charge: 900 });
    set("sensor.bridge_charge_plan", "off", {
      manual_grid_charge_active: true,
    });
    expect(get().outlook).toBe("Manuell gestartet · Ende offen");
    set("sensor.bridge_charge_plan", "charging", {
      charging_active: true,
      charging_remaining_seconds: 1800,
    });
    expect(get("2026-09-30T10:14:00Z").outlook).toBe(
      "Voraussichtlich bis 12:30 Uhr",
    );
    expect(get(evening).outlook).toBe("Ende noch offen");
  });
  it("uses actual holds, not configured periods, and never turns a request into measured power", () => {
    const { set, get, readings } = fixture();
    set("binary_sensor.grid_serving_active", "on");
    expect(get().outlook).toBe(scheduled);
    set("switch.timed_charge_enabled", "off");
    expect(get().outlook).toBe("Hält Platz für Solarstrom frei");
    set("binary_sensor.grid_serving_active", "off");
    set("binary_sensor.max_soc_clamped", "on");
    expect(get().outlook).toBe("Ladegrenze erreicht");
    set("binary_sensor.max_soc_clamped", "off");
    set("sensor.soc", "100");
    expect(get().label).toBe("Speicher ist voll");
    readings.discharge = null;
    expect(get()).toMatchObject({
      label: "Ladestatus unklar",
      outlook: "Aktuelle Messwerte fehlen",
    });
    Object.assign(readings, { charge: 42, discharge: 52 });
    expect(get()).toMatchObject({
      label: "Ladestatus unklar",
      outlook: "Messwerte widersprechen sich",
    });
  });
  it("marks a remaining solar forecast as a possibility", () => {
    const { set, get } = fixture();
    set("sensor.bridge_charge_plan", "not_needed");
    set("sensor.grid_serving_forecast", "6", {
      source_entity_id: "sensor.pv_rest",
    });
    expect(get().outlook).toBe("Solarladen heute möglich");
    set("sensor.grid_serving_forecast", "unavailable");
    expect(get().outlook).toBe(none);
  });
  it.each(["relative", "smart", "absolute"])(
    "uses only the selected %s price plan and merges consecutive windows",
    (strategy) => {
      const { get, set, readings } = fixture(true);
      set("select.price_charge_strategy", strategy);
      set("switch.timed_charge_month_9", "off");
      set("sensor.price_charge_next_start", evening);
      set("sensor.price_charge_status_text", "Warten auf Preisabfall", {
        strategie: strategy,
      });
      expect(get().outlook).toBe(scheduled);
      const slots = [
        { start: "2026-09-30T10:15:00Z", end: "2026-09-30T11:00:00Z" },
        { start: noon, end: "2026-09-30T10:15:00Z" },
      ];
      set("sensor.price_charge_status_text", "Lade aus Netz", {
        geplante_fenster: slots,
      });
      expect(get()).toMatchObject({
        label: "Lädt gerade nicht",
        outlook: "Netzladung angefordert",
      });
      set("binary_sensor.price_charge_active", "on");
      expect(get()).toMatchObject({
        label: "Lädt gerade nicht",
        outlook: "Netzladung bestätigt",
      });
      Object.assign(readings, { charge: 500, grid: 800 });
      expect(get().outlook).toBe("Voraussichtlich bis 13:00 Uhr");
      slots.push({ start: evening, end: night });
      expect(get().outlook).toBe("Heute erneut um 18:30 geplant");
      readings.charge = 0;
      set("binary_sensor.price_charge_active", "off");
      set("sensor.price_charge_status_text", "Warten auf Preisabfall", {
        strategie: "off",
        geplante_fenster: slots,
      });
      expect(get().outlook).toBe(open);
    },
  );
  it.each([
    ["Aus", open],
    ["Ladeplanung wird aktualisiert", open],
    ["Keine Preisdaten", "Start offen · Strompreise fehlen"],
    ["Akkustand nicht verfügbar", open],
    ["Pausiert (Max. SOC)", "Ladegrenze erreicht"],
    ["PV-Prognose deckt Bedarf", "Solarstrom reicht wohl aus"],
    ["Ladung vom Speicher nicht bestätigt", "Auftrag noch unbestätigt"],
    ["Steuerbefehl vom Speicher nicht bestätigt", "Auftrag noch unbestätigt"],
  ])("ignores an obsolete price start when %s", (state, expected) => {
    const { set, get } = fixture(true);
    set("sensor.price_charge_status_text", state);
    set("sensor.price_charge_next_start", evening);
    expect(get().outlook).toBe(expected);
  });
  it("explains conditional prices, disabled strategies and neutral operation", () => {
    const { set, get, readings } = fixture(true);
    set("select.price_charge_strategy", "absolute");
    set("sensor.price_charge_status_text", "Warten auf Preisabfall");
    expect(get().outlook).toBe("Wartet auf günstigeren Strom");
    set("sensor.price_charge_status_text", "Pausiert (Preisband)");
    readings.grid = 400;
    expect(get().outlook).toBe("Haus nutzt günstigen Netzstrom");
    readings.car = 400;
    expect(get().outlook).not.toContain("Haus");
    set("select.price_charge_strategy", "off");
    expect(get().outlook).toBe("Automatische Netzladung aus");
  });
});
