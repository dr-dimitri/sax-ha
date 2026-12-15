import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp, h, nextTick, provide, shallowRef, type App } from "vue";
import ChargePlan from "../src/components/ChargePlan.vue";
import { SAX_DASHBOARD_KEY, useSaxDashboard } from "../src/ha";
import type {
  DashboardMetadata,
  FixedTimeCharging,
  HassConnection,
  HomeAssistant,
  TariffProfile,
} from "../src/types";

const apps: App[] = [];
const entityId = "sensor.my_renamed_charging_plan";
const forecastId = "sensor.renamed_discharge_estimate";
const forecastMetadata = {
  domain: "sensor" as const,
  key: "discharge_forecast",
  entity_id: forecastId,
  name: "Entladeprognose",
  states: {},
  can_control: false,
};
const planned = {
  observation_minutes: 12.5,
  average_discharge_w: 456,
  discharge_at: "2026-09-13T21:30:00Z",
  charge_start: "2026-09-13T22:00:00Z",
  charge_end: "2026-09-13T22:40:00Z",
  pv_start: "2026-09-14T05:00:00Z",
  target_soc: 42.5,
  shortfall_kwh: 0,
};
const charging = {
  ...planned,
  charging_active: true,
  charging_power_w: 1450,
  charging_target_soc: 42.5,
  charging_max_soc: 80,
  charging_remaining_seconds: 3661,
};
async function flush() {
  await Promise.resolve();
  await nextTick();
  await nextTick();
}
async function mount(language = "de", withControl = false, threshold?: number) {
  const automatic = shallowRef<boolean | null>(true);
  let profile: TariffProfile | null = null;
  let dashboard!: ReturnType<typeof useSaxDashboard>;
  const switchId = "switch.renamed_planning";
  const thresholdId = "number.renamed_start_threshold";
  const thresholdMetadata = {
    domain: "number" as const,
    key: "timed_charge_min_soc",
    entity_id: thresholdId,
    name: "Startschwelle",
    states: {},
    can_control: true,
  };
  const switchMetadata = {
    domain: "switch" as const,
    key: "bridge_charge_enabled",
    entity_id: switchId,
    name: "Verbrauchsbasierte Ladeplanung",
    states: {},
    can_control: true,
  };
  let emitMetadata: (data: DashboardMetadata) => void = () => {};
  const metadata = {
    domain: "sensor" as const,
    key: "bridge_charge_plan",
    entity_id: entityId,
    name: "Plan",
    states: {},
    can_control: false,
  };
  const listeners: Record<string, () => void> = {};
  const connection: HassConnection = {
    connected: true,
    async subscribeMessage<T>(callback: (message: T) => void) {
      emitMetadata = (data) => callback(data as T);
      emitMetadata({
        entities: [
          metadata,
          forecastMetadata,
          ...(withControl ? [switchMetadata] : []),
          thresholdMetadata,
        ],
      });
      return () => {};
    },
    addEventListener(event, callback) {
      listeners[event] = callback;
    },
    removeEventListener(event) {
      delete listeners[event];
    },
  };
  const callService = vi.fn().mockResolvedValue(undefined);
  const callWS = vi.fn().mockResolvedValue(undefined);
  const hass = shallowRef<HomeAssistant>({
    language,
    connection,
    states: {
      [thresholdId]: {
        entity_id: thresholdId,
        state: threshold === undefined ? "unavailable" : String(threshold),
        attributes: {},
      },
      ...(withControl
        ? { [switchId]: { entity_id: switchId, state: "off", attributes: {} } }
        : {}),
      [entityId]: {
        entity_id: entityId,
        state: "planned",
        attributes: planned,
      },
    },
    config: { time_zone: "Europe/Berlin" },
    locale: { time_format: "twenty_four" },
    callService,
    callWS: <T>(message: Readonly<Record<string, unknown>>) =>
      message.type === "sax_power/dashboard/tariff/get"
        ? profile
          ? Promise.resolve(profile as T)
          : Promise.reject({ code: "not_found" })
        : (callWS(message) as Promise<T>),
  });
  const root = document.createElement("div");
  document.body.append(root);
  const app = createApp({
    setup() {
      dashboard = useSaxDashboard(
        () => hass.value,
        () => "entry-1",
      );
      provide(SAX_DASHBOARD_KEY, dashboard);
      return () =>
        h(ChargePlan, { hass: hass.value, automatic: automatic.value });
    },
  });
  apps.push(app);
  app.mount(root);
  await flush();
  return {
    root,
    hass,
    callService,
    callWS,
    async automation(confirmed: boolean | null) {
      automatic.value = confirmed;
      await flush();
    },
    async tariff(
      fixed: FixedTimeCharging,
      type = "time_of_use",
      allLowTariffs = false,
    ) {
      profile = {
        tariff_type: type,
        revision: "1",
        base_price_ct_kwh: 32,
        feed_in_price_ct_kwh: 8,
        windows: [],
        can_edit: true,
        fixed_time_charging: fixed,
        all_low_tariffs_enabled: allLowTariffs,
      };
      await dashboard.loadTariff();
      await flush();
    },
    async control(
      state: string,
      canControl = true,
      configurationError: string | null = null,
    ) {
      emitMetadata({
        entities: [
          metadata,
          forecastMetadata,
          { ...switchMetadata, can_control: canControl },
          thresholdMetadata,
        ],
      });
      hass.value = {
        ...hass.value,
        states: {
          ...hass.value.states,
          [switchId]: {
            entity_id: switchId,
            state,
            attributes: { configuration_error: configurationError },
          },
        },
      };
      await flush();
    },
    async update(state: string, attributes: Record<string, unknown> = planned) {
      hass.value = {
        ...hass.value,
        states: {
          ...hass.value.states,
          [entityId]: { entity_id: entityId, state, attributes },
        },
      };
      await flush();
    },
    async metadata(visible: boolean) {
      emitMetadata({ entities: visible ? [metadata] : [] });
      await flush();
    },
    async forecast(
      state: string,
      attributes: Record<string, unknown> = {
        observation_minutes: 12,
        average_discharge_w: 800,
        observed_at: "2026-09-13T21:00:00Z",
      },
    ) {
      hass.value = {
        ...hass.value,
        states: {
          ...hass.value.states,
          [forecastId]: { entity_id: forecastId, state, attributes },
        },
      };
      await flush();
    },
    async disconnect() {
      listeners.disconnected();
      await flush();
    },
  };
}

afterEach(() => {
  for (const app of apps.splice(0)) app.unmount();
  document.body.replaceChildren();
});

it.each(["de", "en-GB"])(
  "gives the confirmed master switch priority over retained plans for every charging method (%s)",
  async (language) => {
    const fixture = await mount(language, true);
    const german = language === "de";
    const off = german
      ? "Automatische Netzladung ist ausgeschaltet."
      : "Automatic grid charging is off.";
    const unknown = german
      ? "Der Status der automatischen Netzladung ist unbekannt."
      : "The status of automatic grid charging is unknown.";
    const liveForecast = "2026-09-14T00:30:00Z";
    for (const [type, fixed, allLow, bridge] of [
      ["time_of_use", false, false, true],
      ["time_of_use", false, false, false],
      ["time_of_use", false, true, false],
      ["time_of_use", true, false, false],
      ["dynamic", true, false, false],
      ["dynamic", false, false, false],
    ] as const) {
      await fixture.tariff({ enabled: fixed, start: "17:15:00" }, type, allLow);
      await fixture.control(bridge ? "on" : "off");
      await fixture.automation(false);
      for (const state of ["planned", "charging", "complete"]) {
        await fixture.update(state, {
          ...charging,
          completed_at: planned.charge_end,
          post_charge_status: "needed",
        });
        await fixture.forecast(liveForecast);
        expect(fixture.root.querySelector('[role="status"]')?.textContent).toBe(
          off,
        );
        expect(
          fixture.root.querySelector(
            ".charge-plan__demand, .charge-plan__target",
          ),
        ).toBeNull();
        expect(fixture.root.textContent).not.toMatch(
          /456 W|1[.,]450 W|17:15|00:40/,
        );
        const forecast = fixture.root.querySelector(".charge-plan__forecast");
        if (type === "time_of_use")
          expect(forecast?.textContent).toContain("800 W");
        else expect(forecast).toBeNull();
      }
      await fixture.automation(null);
      expect(fixture.root.querySelector('[role="status"]')?.textContent).toBe(
        unknown,
      );
      expect(fixture.root.textContent).not.toContain(off);
      await fixture.forecast("unavailable");
      expect(fixture.root.querySelector(".charge-plan__forecast")).toBeNull();
      expect(fixture.root.textContent).not.toContain("456 W");
      await fixture.automation(true);
      expect(fixture.root.textContent).not.toContain(unknown);
    }
  },
);

it.each(["de", "en-GB"])(
  "keeps old consumption-plan details out of the daily charging method, including incomplete start times (%s)",
  async (language) => {
    const fixture = await mount(language);
    for (const type of ["time_of_use", "dynamic"]) {
      await fixture.tariff({ enabled: true, start: null }, type);
      await fixture.update("planned", { ...planned, charge_energy_kwh: 5 });
      expect(fixture.root.textContent).toContain(
        language === "de" ? "gültige Uhrzeit" : "valid time",
      );
      expect(fixture.root.textContent).not.toMatch(/456 W|5[.,]00 kWh|00:40/);
      await fixture.tariff({ enabled: true, start: "01:30" }, type);
      await fixture.update("charging", { ...charging, shortfall_kwh: 4 });
      expect(fixture.root.textContent).toContain("01:30");
      expect(fixture.root.textContent).toMatch(/1[.,]450 W/);
      expect(fixture.root.textContent).not.toMatch(/4[.,]00 kWh|00:40/);
    }
  },
);

it("discards the previous demand plan as soon as fixed-target charging is confirmed", async () => {
  const fixture = await mount("de", true, 10);
  await fixture.tariff({ enabled: false, start: null });
  await fixture.control("on");
  await fixture.update("planned", { ...planned, enabled: true });
  expect(fixture.root.textContent).toContain("Ladung voraussichtlich nötig");

  await fixture.forecast("2026-09-14T00:30:00Z");
  await fixture.control("off");
  const threshold = "Start im Niedertarif";
  expect(fixture.root.textContent).toContain(threshold);
  for (const state of [
    "planned",
    "insufficient",
    "complete",
    "charging",
    "off",
  ]) {
    await fixture.update(state, {
      ...charging,
      enabled: true,
      empty_battery_start: planned.charge_start,
      completed_at: planned.charge_end,
      post_charge_status: "needed",
      shortfall_kwh: 4,
    });
    expect(fixture.root.textContent).toContain(threshold);
    expect(fixture.root.textContent).toContain("800 W");
    expect(fixture.root.textContent).not.toMatch(
      /Akku bei 0 %|Ladung läuft|456 W|1\.450 W|Netzladung beendet|00:40|Fehlmenge/,
    );
    expect(fixture.root.querySelector(".charge-plan__target")).toBeNull();
  }

  await fixture.update("off", {
    enabled: false,
    empty_battery_start: planned.charge_start,
  });
  expect(fixture.root.textContent).toContain("Akku bei 0 % – Ladestart");
  expect(fixture.root.textContent).not.toContain("800 W");
  await fixture.update("off", {
    enabled: false,
    empty_battery_start_due: true,
  });
  expect(fixture.root.textContent).toContain(
    "Netzladung im Niedertarif freigegeben",
  );
  await fixture.update("off", { ...charging, enabled: false });
  expect(fixture.root.textContent).toContain("Ladung läuft");
  expect(fixture.root.textContent).toContain("1.450 W Ladeleistung");
});

it("shows confirmed charging flow only after device feedback in all-low mode", async () => {
  const fixture = await mount();
  await fixture.tariff({ enabled: false, start: null }, "time_of_use", true);
  await fixture.update("off", { ...charging, charging_active: false });
  expect(fixture.root.textContent).toContain("unter dem Standardpreis");
  expect(fixture.root.textContent).not.toContain("Ladung läuft");
  await fixture.update("off", charging);
  expect(fixture.root.textContent).toContain("Ladung läuft");
  expect(fixture.root.textContent).toContain("Ladeleistung");
});

it.each(["de", "en"])(
  "shows the planned energy without repeating the minimum and reserve from the settings (%s)",
  async (language) => {
    const fixture = await mount(language);
    const german = language === "de";
    const settings = {
      enabled: true,
      minimum_charge_energy_kwh: 0,
      soc_buffer: 10,
    };
    await fixture.update("planned", {
      ...planned,
      ...settings,
      charge_energy_kwh: 0.32,
    });
    expect(fixture.root.textContent).not.toContain(
      german ? "Keine Mindestlademenge" : "No minimum charge",
    );
    expect(fixture.root.textContent).toContain(
      german ? "Geplante Lademenge 0,32 kWh" : "0.32 kWh",
    );
    expect(fixture.root.textContent).not.toContain(
      german ? "SOC-Puffer" : "SOC buffer",
    );
    await fixture.update("not_needed", { ...settings, charge_energy_kwh: 0 });
    expect(
      fixture.root.querySelector(".charge-plan h2")?.textContent,
    ).toContain(german ? "Keine Ladung nötig" : "No charging needed");
    expect(fixture.root.textContent).not.toContain("0,00 kWh");
    await fixture.update("off", { enabled: false });
    expect(fixture.root.textContent).not.toContain(
      german ? "Puffer" : "buffer",
    );
  },
);

it.each(["de", "en-GB"])(
  "explains the empty battery start for a scheduled full or partial charge (%s)",
  async (language) => {
    const fixture = await mount(language);
    const empty = { ...planned, empty_battery_start: planned.charge_start };
    const reason = language === "de" ? "Akku bei 0 %" : "Battery at 0%";
    for (const status of ["planned", "insufficient"]) {
      await fixture.update(status, empty);
      await fixture.forecast("2026-09-14T00:30:00Z");
      expect(fixture.root.textContent).toContain(reason);
      expect(fixture.root.textContent).not.toContain("456 W");
      expect(fixture.root.textContent).not.toContain("800 W");
      expect(fixture.root.textContent).toContain("00:00");
      expect(fixture.root.textContent).toContain("00:40");
    }
    for (const status of ["paused", "waiting_for_data", "complete"]) {
      await fixture.update(status, empty);
      expect(fixture.root.textContent).not.toContain(reason);
    }
    await fixture.update("planned", planned);
    expect(fixture.root.textContent).not.toContain(reason);
  },
);

it.each(["de", "en-GB"])(
  "flags conflicting estimates and keeps the current readings visible (%s)",
  async (language) => {
    const fixture = await mount(language);
    await fixture.update("not_needed", planned);
    await fixture.forecast("2026-09-14T04:00:00Z");
    expect(
      fixture.root.querySelector(".charge-plan__demand--conflict"),
    ).not.toBeNull();
    expect(fixture.root.textContent).not.toMatch(/456 W|23:30/);
    expect(fixture.root.textContent).toContain("800 W");
    expect(fixture.root.textContent).toContain("06:00");
    expect(fixture.root.textContent?.match(/07:00/g)).toHaveLength(1);

    await fixture.forecast("2026-09-14T04:59:30Z");
    expect(
      fixture.root.querySelector(".charge-plan__demand--not-needed"),
    ).not.toBeNull();
    await fixture.forecast(planned.pv_start);
    expect(
      fixture.root.querySelector(".charge-plan__demand--not-needed"),
    ).not.toBeNull();
    expect(fixture.root.textContent).toContain("800 W");
    expect(fixture.root.textContent?.match(/07:00/g)).toHaveLength(1);

    await fixture.update("planned", { ...planned, soc_buffer: 10 });
    await fixture.forecast("2026-09-14T06:00:00Z");
    expect(
      fixture.root.querySelector(".charge-plan__demand--needed"),
    ).not.toBeNull();
    expect(fixture.root.textContent).toContain(
      language === "de"
        ? "berücksichtigt den SOC-Puffer"
        : "includes the battery reserve",
    );
  },
);

it.each(["de", "en-GB"])(
  "keeps positive shortfalls visible both without a usable window and during measured charging (%s)",
  async (language) => {
    const fixture = await mount(language);
    const de = language === "de";
    for (const state of ["insufficient", "charging"]) {
      await fixture.update(state, {
        ...(state === "charging" ? charging : { reason: "no_usable_window" }),
        shortfall_kwh: 0.002,
        soc_buffer: 10,
      });
      expect(fixture.root.textContent).toContain(
        de ? "weniger als 0,01 kWh" : "less than 0.01 kWh",
      );
      expect(fixture.root.textContent).not.toMatch(/0[.,]00 kWh/);
      expect(fixture.root.textContent).toContain(
        de ? "Verbrauch und SOC-Puffer" : "consumption and the battery reserve",
      );
      expect(fixture.root.textContent).toContain(
        state === "charging"
          ? de
            ? "Ladung läuft"
            : "Charging in progress"
          : de
            ? "Kein nutzbares Ladefenster"
            : "No usable low-tariff charging window",
      );
    }
  },
);

describe("REQ-FIXED-TIME-GRID-CHARGE: confirmed start in the planning heading", () => {
  it.each(["de", "en-GB"])(
    "shows the saved local time without inactive consumption planning messages (%s)",
    async (language) => {
      const fixture = await mount(language);
      await fixture.update("off", { reason: "disabled" });
      for (const type of ["time_of_use", "dynamic"]) {
        for (const [start, displayed] of [
          ["00:00:00", "00:00"],
          ["02:00:00", "02:00"],
          ["23:45", "23:45"],
          ["03:15:42", "03:15:42"],
        ]) {
          await fixture.tariff({ enabled: true, start: start! }, type);
          const suffix = fixture.root.querySelector(
            ".charge-plan__demand--fixed-time",
          )!;
          expect(
            fixture.root.querySelector(".charge-plan h2")?.textContent,
          ).toBe(
            language === "de"
              ? `Ladeplanung: Feste Startzeit ${displayed} Uhr`
              : `Charging plan: Scheduled start ${displayed}`,
          );
          expect(suffix.getAttribute("aria-live")).toBe("polite");
          expect(fixture.root.querySelector("p")).toBeNull();
        }
      }
      await fixture.metadata(false);
      expect(fixture.root.querySelector(".charge-plan h2")).not.toBeNull();
      await fixture.disconnect();
      expect(
        fixture.root.querySelector(".charge-plan__demand--fixed-time"),
      ).toBeNull();
      expect(fixture.callService).not.toHaveBeenCalled();
      expect(fixture.callWS).not.toHaveBeenCalled();
    },
  );

  it("prioritizes measured charging and returns to the saved start after it stops", async () => {
    const fixture = await mount("de", true);
    await fixture.tariff({ enabled: true, start: "02:00:00" });
    await fixture.update("off", charging);
    await fixture.control("off", true, "bridge_pv_start_required");
    expect(fixture.root.querySelector(".charge-plan h2")?.textContent).toBe(
      "Ladeplanung: Ladung läuft",
    );
    expect(fixture.root.textContent).toContain("1 Stunde 2 Minuten");
    expect(fixture.root.textContent).not.toContain("Zum Einschalten");
    await fixture.update("off", { charging_active: false });
    expect(fixture.root.querySelector(".charge-plan h2")?.textContent).toBe(
      "Ladeplanung: Feste Startzeit 02:00 Uhr",
    );
    await fixture.tariff({ enabled: false, start: "02:00:00" });
    expect(fixture.root.querySelector(".charge-plan__demand")).toBeNull();
  });

  it.each([null, "", "02", "24:00:00", "02:60:00", "invalid"])(
    "does not invent a start for invalid confirmed values (%s)",
    async (start) => {
      const fixture = await mount();
      await fixture.update("off", {});
      await fixture.tariff({ enabled: true, start });
      expect(
        fixture.root.querySelector(".charge-plan__demand--fixed-time"),
      ).toBeNull();
      expect(fixture.root.textContent).toContain(
        "Für die feste Startzeit fehlt eine gültige Uhrzeit.",
      );
    },
  );
});

describe("REQ-VUE-ELECTRICITY-TARIFF: confirmed charging progress", () => {
  it.each(["de", "en-GB"])(
    "shows acknowledged bridge and fixed-target charging with the current power and remaining time (%s)",
    async (language) => {
      const fixture = await mount(language);
      for (const state of ["charging", "off"]) {
        await fixture.update(state, charging);
        await fixture.forecast("2026-09-14T00:30:00Z");
        expect(fixture.root.querySelector(".charge-plan h2")?.textContent).toBe(
          language === "de"
            ? "Ladeplanung: Ladung läuft"
            : "Charging plan: Charging in progress",
        );
        expect(
          fixture.root.querySelector(".charge-plan__demand--charging"),
        ).not.toBeNull();
        expect(fixture.root.textContent).toContain(
          language === "de" ? "1.450 W Ladeleistung" : "1,450 W",
        );
        expect(fixture.root.textContent).toContain(
          language === "de" ? "1 Stunde 2 Minuten" : "1 hour 2 minutes",
        );
        expect(fixture.root.textContent).toContain(
          language === "de" ? "Ladeziel 42,5 %" : "target 42.5%",
        );
        expect(fixture.root.textContent).toContain(
          language === "de" ? "Netzladegrenze 80 %" : "grid charging limit 80%",
        );
        expect(fixture.root.textContent).not.toContain("456 W");
        expect(fixture.root.textContent).not.toContain("800 W");
        expect(fixture.root.textContent).not.toContain("14.09.2026");
        expect(fixture.root.querySelector(".charge-plan__target")).toBeNull();
        expect(fixture.root.querySelector(".charge-plan__forecast")).toBeNull();
      }
      expect(fixture.callService).not.toHaveBeenCalled();
      expect(fixture.callWS).not.toHaveBeenCalled();
    },
  );

  it.each([
    [0, "unter 1 Minute", "less than 1 minute"],
    [1, "1 Minute", "1 minute"],
    [60, "1 Minute", "1 minute"],
    [60.1, "2 Minuten", "2 minutes"],
    [3599, "1 Stunde", "1 hour"],
    [3600, "1 Stunde", "1 hour"],
    [3601, "1 Stunde 1 Minute", "1 hour 1 minute"],
    [7200, "2 Stunden", "2 hours"],
  ])(
    "rounds the backend estimate up to whole minutes (%s seconds)",
    async (seconds, german, english) => {
      for (const [language, expected] of [
        ["de", german],
        ["en-GB", english],
      ]) {
        const fixture = await mount(language);
        await fixture.update("charging", {
          ...charging,
          charging_target_soc: 80,
          charging_remaining_seconds: seconds,
        });
        expect(fixture.root.textContent).toContain(expected);
        expect(fixture.root.textContent).not.toContain(
          language === "de" ? "Netzladegrenze" : "grid charging limit",
        );
      }
    },
  );

  it.each([null, undefined, "NaN", -1, true])(
    "does not replace a missing or invalid estimate with zero (%s)",
    async (seconds) => {
      for (const language of ["de", "en-GB"]) {
        const fixture = await mount(language);
        await fixture.update("charging", {
          ...charging,
          charging_remaining_seconds: seconds,
        });
        expect(fixture.root.textContent).toContain(
          language === "de" ? "Restdauer unbekannt" : "remaining time unknown",
        );
        expect(fixture.root.textContent).not.toContain("0 Minuten");
        expect(fixture.root.textContent).not.toContain("0 minutes");
        expect(fixture.root.textContent).not.toContain("NaN");
      }
    },
  );

  it("waits for the acknowledged active flag and discards it on stale or disconnected plans", async () => {
    const fixture = await mount();
    await fixture.update("charging", {
      ...charging,
      charging_active: false,
    });
    expect(fixture.root.textContent).toContain("Ladefluss noch unbestätigt");
    expect(fixture.root.textContent).not.toContain("läuft");
    expect(fixture.root.textContent).not.toContain("Ladeleistung");
    await fixture.update("charging", charging);
    expect(fixture.root.textContent).toContain("Ladung läuft");
    for (const status of [
      "paused",
      "waiting_for_data",
      "unknown",
      "unavailable",
      "unrecognized_state",
    ]) {
      await fixture.update(status, charging);
      expect(
        fixture.root.querySelector(".charge-plan__demand--charging"),
      ).toBeNull();
      expect(fixture.root.textContent).not.toContain("Ladung läuft");
      expect(fixture.root.textContent).not.toContain("1 Stunde 2 Minuten");
    }
    await fixture.update("charging", charging);
    await fixture.disconnect();
    expect(fixture.root.textContent).not.toContain("Ladung läuft");
    expect(fixture.root.textContent).not.toContain("1 Stunde 2 Minuten");
  });

  it.each(["de", "en-GB"])(
    "replaces the running estimate with a fresh post-charge decision and its current consumption (%s)",
    async (language) => {
      const fixture = await mount(language);
      await fixture.update("charging", charging);
      const stopped = {
        ...charging,
        charging_active: false,
        charging_remaining_seconds: null,
        completed_at: planned.charge_end,
        completion_evaluated_at: "2026-09-13T22:42:00Z",
        post_charge_status: "unknown",
      };
      await fixture.update("complete", stopped);
      await fixture.forecast("2026-09-14T00:30:00Z");
      expect(
        fixture.root.querySelector(".charge-plan__demand--unknown"),
      ).not.toBeNull();
      expect(fixture.root.textContent).toContain(
        language === "de"
          ? "Nach Ladeende wird der Bedarf mit neuen Verbrauchsdaten geprüft"
          : "Demand after charging is assessed from fresh consumption readings",
      );
      expect(fixture.root.textContent).not.toContain("800 W");
      for (const [status, css] of [
        ["not_needed", "not-needed"],
        ["needed", "needed"],
      ]) {
        await fixture.update("complete", {
          ...stopped,
          post_charge_status: status,
          post_charge_forecast_attributes: {
            discharge_at:
              status === "not_needed"
                ? "2026-09-14T10:30:00Z"
                : "2026-09-14T08:30:00Z",
            observation_minutes: 1.5,
            average_discharge_w: 321,
            observed_at: "2026-09-13T22:43:30Z",
            pv_start: "2026-09-14T09:00:00Z",
          },
        });
        expect(
          fixture.root.querySelector(`.charge-plan__demand--${css}`),
        ).not.toBeNull();
        expect(fixture.root.textContent).toContain("321 W");
        expect(fixture.root.textContent).toContain(
          language === "de" ? "über 2 min" : "over 2 min",
        );
        expect(fixture.root.textContent).not.toContain("456 W");
        expect(fixture.root.textContent).not.toContain("800 W");
        expect(fixture.root.textContent).toContain("11:00");
        expect(fixture.root.textContent).not.toContain("07:00");
        expect(fixture.root.textContent).not.toContain("Ladung läuft");
        expect(fixture.root.textContent).not.toContain("1 Stunde 2 Minuten");
        expect(fixture.root.textContent).not.toContain(
          language === "de" ? "Netzladung beendet" : "Grid charging ended",
        );
        expect(fixture.root.querySelector(".charge-plan__target")).toBeNull();
      }
    },
  );
});

describe("REQ-VUE-ELECTRICITY-TARIFF: confirmed charging need in the heading", () => {
  it.each(["de", "en-GB"])(
    "follows live plan decisions without inventing an assessment (%s)",
    async (language) => {
      const fixture = await mount(language);
      const evaluated = {
        ...planned,
        completed_at: planned.charge_end,
        completion_evaluated_at: "2026-09-13T22:42:00Z",
      };
      const cases: [string, Record<string, unknown>, string][] = [
        ["not_needed", {}, "not-needed"],
        ["planned", planned, "needed"],
        ["charging", planned, "needed"],
        ["insufficient", { ...planned, shortfall_kwh: 0.56 }, "needed"],
        ["paused", planned, "needed"],
        ["paused", { shortfall_kwh: 0.56 }, "needed"],
        ["paused", {}, "unknown"],
        ["paused", { ...planned, target_soc: 101 }, "unknown"],
        ["waiting_for_data", planned, "unknown"],
        ["complete", planned, "unknown"],
        ["complete", evaluated, "not-needed"],
        ["complete", { ...evaluated, shortfall_kwh: 0.001 }, "not-needed"],
        ["complete", { ...evaluated, shortfall_kwh: 0.0011 }, "unknown"],
        ["complete", { ...evaluated, shortfall_kwh: null }, "unknown"],
        ["complete", { ...evaluated, shortfall_kwh: -1 }, "unknown"],
        [
          "complete",
          { ...evaluated, completion_evaluated_at: null },
          "unknown",
        ],
        [
          "complete",
          { ...evaluated, completion_evaluated_at: "invalid" },
          "unknown",
        ],
        ["complete", { ...evaluated, completed_at: null }, "unknown"],
        ["insufficient", { ...evaluated, shortfall_kwh: 0.56 }, "needed"],
        [
          "insufficient",
          { ...evaluated, completion_evaluated_at: null },
          "unknown",
        ],
        ["waiting_for_data", { ...evaluated, shortfall_kwh: null }, "unknown"],
      ];
      const labels: Record<string, string> =
        language === "de"
          ? {
              "not-needed": "Keine Ladung nötig",
              needed: "Ladung voraussichtlich nötig",
              unknown: "Ladebedarf offen",
            }
          : {
              "not-needed": "No charging needed",
              needed: "Charging likely needed",
              unknown: "Charging need unknown",
            };
      for (const [state, attributes, demand] of cases) {
        await fixture.update(state, attributes);
        const heading = fixture.root.querySelector(".charge-plan h2")!;
        const suffix = heading.querySelector(".charge-plan__demand")!;
        expect(heading.textContent?.trim()).toBe(
          `${language === "de" ? "Ladeplanung" : "Charging plan"}: ${labels[demand]}`,
        );
        expect(suffix.textContent).toBe(labels[demand]);
        expect(
          suffix.classList.contains(`charge-plan__demand--${demand}`),
        ).toBe(true);
        expect(suffix.getAttribute("aria-live")).toBe("polite");
        expect(heading.querySelectorAll("span")).toHaveLength(1);
      }
      await fixture.update("not_needed", {});
      await fixture.disconnect();
      expect(
        fixture.root.querySelector(".charge-plan__demand--not-needed"),
      ).toBeNull();
      expect(fixture.callService).not.toHaveBeenCalled();
      expect(fixture.callWS).not.toHaveBeenCalled();
    },
  );
});

describe("REQ-BRIDGE-CHARGE: completion during a data gap", () => {
  it.each(["de", "en-GB"])(
    "keeps the completed result and the outage visible separately (%s)",
    async (language) => {
      const { root, update } = await mount(language);
      await update("insufficient", {
        ...planned,
        completed_at: planned.charge_end,
        completion_evaluated_at: "2026-09-13T22:42:00Z",
        shortfall_kwh: 0.56,
        reason: "charge_shortfall",
        data_gap_reason: "pv_start_missing",
      });
      expect(root.textContent).toContain(
        language === "de" ? "Netzladung beendet" : "Grid charging ended",
      );
      expect(root.textContent).toContain(
        language === "de" ? "fehlen voraussichtlich 0,56 kWh" : "0.56 kWh",
      );
      expect(root.textContent).toContain(
        language === "de"
          ? "fehlte zeitweise die PV-Prognose"
          : "solar forecast was temporarily",
      );
      expect(root.textContent).toContain(
        language === "de"
          ? "Letzte Ladung bewertet am"
          : "Last charge assessed on",
      );
      expect(root.textContent).not.toContain(
        language === "de"
          ? "Aufladung im Niedertarif ist"
          : "charging is planned",
      );
      expect(root.textContent).not.toContain("pv_start_missing");
      expect(root.querySelector(".charge-plan__target")).toBeNull();

      await update("complete", {
        ...planned,
        completed_at: planned.charge_end,
        completion_evaluated_at: "2026-09-13T22:42:00Z",
        data_gap_reason: "measurements_missing",
      });
      expect(root.textContent).toContain(
        language === "de" ? "Netzladung beendet" : "Grid charging ended",
      );
      expect(root.textContent).toContain(
        language === "de"
          ? "fehlten zeitweise Batteriemesswerte"
          : "Battery readings were temporarily",
      );
    },
  );

  it.each(["de", "en-GB"])(
    "shows an ended plan with an unknown shortfall until fresh measurements return (%s)",
    async (language) => {
      const { root, update, callService, callWS } = await mount(language);
      await update("waiting_for_data", {
        ...planned,
        completed_at: planned.charge_end,
        completion_evaluated_at: null,
        shortfall_kwh: null,
        reason: "measurements_missing",
        data_gap_reason: "measurements_missing",
      });
      expect(root.textContent).toContain(
        language === "de" ? "Netzladung beendet" : "Grid charging ended",
      );
      expect(root.textContent).toContain(
        language === "de"
          ? "Fehlmenge ohne aktuelle Batteriedaten noch unbekannt"
          : "shortfall is unknown",
      );
      expect(root.textContent).not.toContain("0,00 kWh");
      expect(root.textContent).not.toContain("0.00 kWh");
      expect(root.textContent).not.toContain(
        language === "de" ? "Beobachtungszeit" : "observations",
      );
      expect(callService).not.toHaveBeenCalled();
      expect(callWS).not.toHaveBeenCalled();
    },
  );
});

describe("consumption-based charging plan", () => {
  it.each(["de", "en-GB"])(
    "keeps the seasonal plan and its depletion time together (%s)",
    async (language) => {
      const fixture = await mount(language);
      await fixture.forecast("2026-09-14T00:30:00Z");
      await fixture.update("planned", { ...planned, seasonal_forecast: true });
      expect(fixture.root.textContent).toContain(
        language === "de"
          ? "Saisonales Verbrauchsprofil"
          : "Seasonal consumption profile",
      );
      expect(fixture.root.textContent).toContain("23:30");
      expect(fixture.root.textContent).not.toContain("800 W");
      await fixture.update("planned", planned);
      expect(fixture.root.textContent).toContain("800 W");
      expect(fixture.root.textContent).toContain("02:30");
    },
  );

  it("explains consumption, depletion, charging and PV start in the HA timezone across midnight", async () => {
    const { root, callService, callWS } = await mount();
    expect(root.querySelector(".charge-plan h2")?.textContent).toBe(
      "Ladeplanung: Ladung voraussichtlich nötig",
    );
    expect(root.textContent).toContain("über 13 min");
    expect(root.textContent).toContain("durchschnittlich 456 W");
    expect(root.textContent).toContain("laut Plan bis 13.09.2026, 23:30 Uhr");
    expect(root.textContent).toContain("Niedertarif von 14.09.2026, 00:00");
    expect(root.textContent).toContain("bis 00:40 Uhr");
    expect(root.textContent).toContain(
      "PV deckt den Verbrauch voraussichtlich ab 07:00 Uhr",
    );
    expect(root.textContent).toContain("Ladeziel 42,5 %");
    expect(root.querySelectorAll("button, input, select, form")).toHaveLength(
      0,
    );
    expect(callService).not.toHaveBeenCalled();
    expect(callWS).not.toHaveBeenCalled();
  });

  it("localizes the plan and formats times with the user's HA locale", async () => {
    const { root, hass } = await mount("en-GB");
    expect(root.querySelector(".charge-plan h2")?.textContent).toBe(
      "Charging plan: Charging likely needed",
    );
    expect(root.textContent).toContain("over 13 min");
    expect(root.textContent).toContain("Grid charge planned at low tariff");
    expect(root.textContent).toContain("14 Sept 2026, 00:00");
    hass.value = {
      ...hass.value,
      config: { time_zone: "America/New_York" },
      locale: { language: "en-US", time_format: "am_pm" },
    };
    await flush();
    expect(root.textContent).toContain("Sep 13, 2026, 5:30 PM");
    expect(root.textContent).toContain("6:00 PM");
    expect(root.textContent).toContain("Sep 14, 2026, 1:00 AM");
  });

  it("keeps short windows and the repeated autumn hour distinguishable", async () => {
    const { root, update } = await mount();
    await update("planned", {
      charge_start: "2026-09-13T22:00:05Z",
      charge_end: "2026-09-13T22:00:45Z",
    });
    expect(root.textContent).toContain("00:00:05 bis 00:00:45");
    await update("planned", {
      charge_start: "2026-10-25T00:45:00Z",
      charge_end: "2026-10-25T01:15:00Z",
    });
    expect(root.textContent).toMatch(/02:45:00 (MESZ|GMT\+2)/);
    expect(root.textContent).toMatch(/02:15:00 (MEZ|GMT\+1)/);
  });

  it.each(["de", "en-GB"])(
    "rounds only valid observation minutes to whole numbers in both forecast paths (%s)",
    async (language) => {
      const fixture = await mount(language);
      for (const [minutes, rounded] of [
        [1, 1],
        [1.49, 1],
        [1.5, 2],
        [7.3, 7],
        [14.9, 15],
        [15, 15],
      ]) {
        await fixture.forecast("unavailable");
        await fixture.update("planned", {
          ...planned,
          observation_minutes: minutes,
        });
        const expected =
          language === "de" ? `über ${rounded} min` : `over ${rounded} min`;
        expect(fixture.root.textContent).toContain(expected);
        expect(
          fixture.root.querySelector(".charge-plan__target")?.textContent,
        ).toContain(language === "de" ? "42,5 %" : "42.5%");
        await fixture.forecast("2026-09-14T00:30:00Z", {
          observation_minutes: minutes,
          average_discharge_w: 800,
        });
        expect(
          fixture.root.querySelector(".charge-plan__forecast")?.textContent,
        ).toContain(expected);
      }
      expect(fixture.callService).not.toHaveBeenCalled();
      expect(fixture.callWS).not.toHaveBeenCalled();
    },
  );

  it.each(["de", "en-GB"])(
    "omits observations outside one to fifteen minutes without rounding them into range (%s)",
    async (language) => {
      const fixture = await mount(language);
      for (const minutes of [0.99, 15.01, 60, null]) {
        await fixture.forecast("unavailable");
        await fixture.update("planned", {
          ...planned,
          observation_minutes: minutes,
        });
        expect(fixture.root.textContent).not.toContain("456 W");
        expect(fixture.root.textContent).not.toContain("23:30");
        await fixture.forecast("2026-09-14T00:30:00Z", {
          observation_minutes: minutes,
          average_discharge_w: 800,
        });
        expect(fixture.root.querySelector(".charge-plan__forecast")).toBeNull();
      }
    },
  );

  it.each(["de", "en-GB"])(
    "clearly reports no charging is needed (%s)",
    async (language) => {
      const { root, update } = await mount(language);
      await update("not_needed", {
        ...planned,
        discharge_at: "2026-09-14T06:00:00Z",
      });
      expect(root.querySelector(".charge-plan h2")?.textContent).toContain(
        language === "de" ? "Keine Ladung nötig" : "No charging needed",
      );
      expect(root.querySelector("p")?.textContent).toContain("07:00");
      expect(root.textContent).not.toContain("00:40");
      expect(root.querySelector(".charge-plan__target")).toBeNull();
    },
  );

  it.each([
    [
      "waiting_for_data",
      "pv_start_missing",
      "PV-Prognose",
      "30 minutes of solar power",
    ],
    [
      "waiting_for_data",
      "consumption_missing",
      "Verbrauchsmessung",
      "consumption readings",
    ],
    [
      "waiting_for_data",
      "measurements_missing",
      "Batteriemesswerte",
      "battery readings",
    ],
    ["paused", "calibration", "Batteriekalibrierung", "Battery calibration"],
    ["paused", "pv_surplus", "PV-Überschuss", "Surplus solar"],
    ["paused", "manual_charge", "Manuelle Ladung", "Manual charging"],
  ])(
    "explains the reason %s/%s in both languages without exposing internal codes",
    async (state, reason, german, english) => {
      for (const [language, expected] of [
        ["de", german],
        ["en-GB", english],
      ]) {
        const { root, update } = await mount(language);
        await update(state, { reason });
        expect(root.textContent).toContain(expected);
        expect(
          [...root.querySelectorAll("p")].map((item) => item.textContent),
        ).not.toContain(reason);
      }
    },
  );

  it.each(["de", "en-GB"])(
    "omits the disabled planning hint and keeps unknown reasons generic (%s)",
    async (language) => {
      const { root, update } = await mount(language);
      for (const attributes of [{}, { reason: "disabled" }]) {
        await update("off", attributes);
        expect(root.querySelector(".charge-plan__description")).toBeNull();
        expect(root.querySelector(".charge-plan")).toBeNull();
      }
      await update("waiting_for_data", { reason: "private_new_reason" });
      expect(root.textContent).toContain(
        language === "de"
          ? "Für die Ladeplanung fehlen aktuelle Daten"
          : "The charging plan needs up-to-date readings",
      );
      expect(root.textContent).not.toContain("private_new_reason");
    },
  );

  it("updates running, paused, complete and disabled plans without stale promises", async () => {
    const { root, update } = await mount();
    await update("charging");
    expect(root.textContent).toContain("Ladefluss noch unbestätigt");
    for (const [state, expected] of [
      ["paused", "Netzladung pausiert"],
      ["complete", "Netzladung beendet"],
      ["waiting_for_data", "Für die Ladeplanung fehlen aktuelle Daten"],
    ]) {
      await update(state);
      expect(root.textContent).toContain(expected);
      expect(root.textContent).not.toContain("14.09.2026");
      expect(root.querySelector(".charge-plan__target")).toBeNull();
    }
    await update("off");
    expect(root.querySelector(".charge-plan")).toBeNull();
  });

  it.each(["de", "en-GB"])(
    "warns about a shortfall and describes only partial charging (%s)",
    async (language) => {
      const { root, update } = await mount(language);
      await update("insufficient", { ...planned, shortfall_kwh: 1.234 });
      expect(root.textContent).toContain(
        language === "de" ? "fehlen voraussichtlich 1,23 kWh" : "1.23 kWh",
      );
      expect(root.textContent).toContain(
        language === "de" ? "Teilladung" : "Partial charge",
      );
      expect(root.textContent).not.toContain("Netzladung im Niedertarif von");
      expect(root.textContent).not.toContain(
        "Grid charge planned at low tariff",
      );
      await update("insufficient", { pv_start: planned.pv_start });
      expect(root.textContent).not.toContain("NaN");
      expect(root.textContent).not.toContain("kWh");
      expect(root.textContent).not.toContain("00:00");
    },
  );

  it.each([
    null,
    "invalid",
    "2026-09-13T22:00:00",
    "",
    planned.charge_end,
    "2026-09-13T23:00:00Z",
  ])(
    "does not invent a charging time for a missing or invalid timestamp (%s)",
    async (chargeStart) => {
      const { root, update } = await mount();
      await update("planned", { ...planned, charge_start: chargeStart });
      expect(root.textContent).toContain("noch unvollständig");
      expect(root.textContent).not.toContain("Netzladung im Niedertarif von");
      expect(root.textContent).not.toContain("Invalid Date");
    },
  );

  it("keeps the shortfall warning when a partial plan starts charging", async () => {
    const { root, update } = await mount();
    await update("charging", { ...planned, shortfall_kwh: 1.2 });
    expect(root.textContent).toContain("fehlen voraussichtlich 1,20 kWh");
    expect(root.textContent).toContain("Teilladung im Niedertarif von");
    expect(root.textContent).not.toContain(
      "PV deckt den Verbrauch voraussichtlich ab",
    );
  });

  it("omits invalid measurements and missing forecast timestamps", async () => {
    const { root, update } = await mount();
    await update("planned", {
      ...planned,
      observation_minutes: 0.5,
      average_discharge_w: "NaN",
      target_soc: 101,
    });
    expect(root.textContent).not.toContain("23:30");
    expect(root.textContent).not.toContain("NaN");
    expect(root.textContent).not.toContain("Ladeziel");
    await update("not_needed", {});
    expect(root.querySelector(".charge-plan h2")?.textContent).toContain(
      "Keine Ladung nötig",
    );
    expect(root.querySelector("p")).toBeNull();
  });

  it("follows metadata availability and hides stale plans when the sensor is unavailable", async () => {
    const fixture = await mount();
    for (const state of ["unknown", "unavailable", "unrecognized_state"]) {
      await fixture.update(state);
      expect(fixture.root.textContent).toContain("Planstatus unbekannt");
      expect(fixture.root.textContent).not.toContain("14.09.2026");
    }
    await fixture.metadata(false);
    expect(fixture.root.querySelector(".charge-plan")).toBeNull();
    await fixture.metadata(true);
    await fixture.update("planned");
    expect(fixture.root.textContent).toContain("Netzladung im Niedertarif von");
    await fixture.disconnect();
    expect(fixture.root.textContent).not.toContain(
      "Netzladung im Niedertarif von",
    );
    expect(fixture.callService).not.toHaveBeenCalled();
    expect(fixture.callWS).not.toHaveBeenCalled();
  });
});

it.each([
  ["de", "bridge_pv_start_required", "PV-Prognosequelle auswählen"],
  ["de", "bridge_tariff_required", "zeitvariablen Tarif einrichten"],
  ["en", "bridge_pv_start_required", "Select a solar forecast source"],
  ["en", "bridge_tariff_required", "Configure a time-of-use tariff"],
])(
  "only explains missing configuration for enabled consumption planning (%s, %s)",
  async (language, error, hint) => {
    const { root, control, update } = await mount(language, true);
    await update("waiting_for_data", { reason: "pv_start_missing" });
    await control("off", true, error);
    expect(root.textContent).not.toContain(hint);
    await control("on", true, error);
    expect(root.textContent).toContain(hint);
    expect(root.querySelectorAll("p")).toHaveLength(1);
    await control("on");
    expect(root.textContent).not.toContain(hint);
  },
);

describe("REQ-DISCHARGE-FORECAST: current measured forecast in the tariff plan", () => {
  it.each(["de", "en-GB"])(
    "combines live consumption and the decision once without subheadings or the discarded hint (%s)",
    async (language) => {
      const fixture = await mount(language);
      const observation = {
        observation_minutes: 7.3,
        average_discharge_w: 342,
      };
      await fixture.update("not_needed", {
        ...planned,
        ...observation,
        discharge_at: "2026-10-11T11:46:00Z",
        pv_start: "2026-10-11T06:00:00Z",
      });
      await fixture.forecast("2026-10-11T11:46:00Z", observation);
      const description = fixture.root.querySelector(
        ".charge-plan__description",
      )!;
      expect(fixture.root.querySelectorAll("p")).toHaveLength(1);
      expect(
        fixture.root.querySelectorAll(".charge-plan :is(h2,h3)"),
      ).toHaveLength(1);
      expect(description.textContent?.match(/342 W/g)).toHaveLength(1);
      expect(description.textContent?.match(/13:46/g)).toHaveLength(1);
      expect(description.textContent).not.toMatch(
        /Netzladung ist nicht erforderlich|Keine Ladung nötig|no (grid )?charging (is )?needed/i,
      );
      expect(description.textContent).toContain("08:00");
      expect(fixture.root.textContent).not.toContain(
        language === "de"
          ? "Schätzung aus dem gemessenen"
          : "An estimate based on measured",
      );
      expect(fixture.callService).not.toHaveBeenCalled();
    },
  );

  it("keeps a running plan's consumption basis when live measurements disappear", async () => {
    const fixture = await mount();
    await fixture.update("charging");
    await fixture.forecast("unavailable");
    expect(fixture.root.textContent).toContain("durchschnittlich 456 W");
    expect(fixture.root.textContent).toContain("Ladefluss noch unbestätigt");
    expect(fixture.root.querySelector(".charge-plan__forecast")).toBeNull();
  });

  it.each(["off", "waiting_for_data", "paused", "planned"])(
    "shows the independent current forecast while planning is %s",
    async (status) => {
      const fixture = await mount();
      await fixture.update(status, { reason: "pv_start_missing" });
      await fixture.forecast("2026-09-14T00:30:00Z");
      const forecast = fixture.root.querySelector(".charge-plan__forecast")!;
      expect(forecast.textContent).toContain("durchschnittlich 800 W");
      expect(forecast.textContent).toContain("über 12 min");
      expect(forecast.textContent).toContain("14.09.2026, 02:30 Uhr");
      expect(
        fixture.root.querySelectorAll(".charge-plan :is(h2,h3)"),
      ).toHaveLength(1);
      expect(fixture.root.querySelector("button, input, form")).toBeNull();
      expect(fixture.callService).not.toHaveBeenCalled();
      expect(fixture.callWS).not.toHaveBeenCalled();
    },
  );

  it("updates the current timestamp in the HA locale without reusing retained plan observations", async () => {
    const fixture = await mount("en-GB");
    await fixture.forecast("2026-09-14T00:30:00Z");
    const forecast = fixture.root.querySelector(".charge-plan__forecast")!;
    expect(forecast.textContent).toContain("average 800 W");
    expect(forecast.textContent).not.toContain("456 W");
    expect(forecast.textContent).not.toContain("13 minutes");
    fixture.hass.value = {
      ...fixture.hass.value,
      config: { time_zone: "America/New_York" },
      locale: { language: "en-US", time_format: "am_pm" },
    };
    await fixture.forecast("2026-09-14T01:30:00Z");
    expect(forecast.textContent).toContain("9:30 PM");
    expect(
      fixture.root.querySelector(".status-caption")?.textContent,
    ).toContain("Sep 13, 2026");
    expect(forecast.textContent).not.toContain("02:30");
    await fixture.disconnect();
    expect(fixture.root.querySelector(".charge-plan__forecast")).toBeNull();
  });

  it.each([
    ["unknown", 12, 800],
    ["unavailable", 12, 800],
    ["invalid", 12, 800],
    ["2026-09-14T00:30:00", 12, 800],
    ["2026-09-14T00:30:00Z", 0.5, 800],
    ["2026-09-14T00:30:00Z", 15.01, 800],
    ["2026-09-14T00:30:00Z", true, 800],
    ["2026-09-14T00:30:00Z", 12, 0],
    ["2026-09-14T00:30:00Z", 12, -1],
    ["2026-09-14T00:30:00Z", 12, "NaN"],
    ["2026-09-14T00:30:00Z", 12, null],
  ])(
    "hides invalid or incomplete live observations (%s/%s/%s)",
    async (state, minutes, power) => {
      const fixture = await mount();
      await fixture.forecast("2026-09-14T00:30:00Z");
      expect(
        fixture.root.querySelector(".charge-plan__forecast"),
      ).not.toBeNull();
      await fixture.forecast(String(state), {
        observation_minutes: minutes,
        average_discharge_w: power,
      });
      expect(fixture.root.querySelector(".charge-plan__forecast")).toBeNull();
      expect(fixture.root.textContent).not.toContain("NaN");
    },
  );
});
