import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp, h, nextTick, provide, shallowRef, type App } from "vue";
import ElectricityTariffView from "../src/views/ElectricityTariffView.vue";
import TariffPriceChart from "../src/components/TariffPriceChart.vue";
import {
  SAX_DASHBOARD_KEY,
  useSaxDashboard,
  type SaxDashboard,
} from "../src/ha";
import { chargingSample } from "../src/charging-preview-data";
import { tariffChart } from "../src/tariff-chart";
import type {
  HomeAssistant,
  TariffPriceSeries,
  TariffProfile,
} from "../src/types";
const apps: App[] = [];
async function flush() {
  for (let index = 0; index < 6; index++) {
    await Promise.resolve();
    await nextTick();
  }
}
const initialProfile = (): TariffProfile => ({
  tariff_type: "time_of_use",
  base_price_ct_kwh: 32,
  feed_in_price_ct_kwh: 8,
  windows: [{ start: "00:00:00", end: "06:00:00", price_ct_kwh: 18 }],
  revision: "1",
  can_edit: true,
  can_configure: true,
  automation_enabled: false,
  profiles: {
    time_of_use: {
      base_price_ct_kwh: 32,
      feed_in_price_ct_kwh: 8,
      windows: [{ start: "00:00:00", end: "06:00:00", price_ct_kwh: 18 }],
      pv_sensor: null,
    },
    dynamic: {
      feed_in_price_ct_kwh: 8,
      price_sensor: "sensor.market_price",
      price_attribute: null,
      price_unit: "ct_kwh",
      pv_sensor: null,
      pv_factor: 70,
    },
  },
});
const sampleSeries = (
  day: "today" | "tomorrow" = "today",
): TariffPriceSeries => ({
  tariff_type: "time_of_use",
  day,
  date: "2026-09-13",
  time_zone: "Europe/Berlin",
  start: "2026-09-13T00:00:00+02:00",
  end: "2026-09-14T00:00:00+02:00",
  now:
    day === "today" ? "2026-09-13T12:15:00+02:00" : "2026-09-12T12:15:00+02:00",
  current_price_ct_kwh: -2.5,
  status: "partial",
  reason: null,
  slots: [
    {
      start: "2026-09-13T00:00:00+02:00",
      end: "2026-09-13T06:00:00+02:00",
      price_ct_kwh: 18,
    },
    {
      start: "2026-09-13T06:00:00+02:00",
      end: "2026-09-13T12:00:00+02:00",
      price_ct_kwh: 32,
    },
    {
      start: "2026-09-13T13:00:00+02:00",
      end: "2026-09-14T00:00:00+02:00",
      price_ct_kwh: -2.5,
    },
  ],
  gaps: [
    { start: "2026-09-13T12:00:00+02:00", end: "2026-09-13T13:00:00+02:00" },
  ],
  revision: "1",
});
async function mount(
  options: {
    type?: string;
    readonly?: boolean;
    language?: string;
    enabled?: boolean;
    series?: TariffPriceSeries;
    chargingOnly?: boolean;
  } = {},
) {
  const sample = chargingSample(options.language ?? "de");
  sample.metadata.push({
    domain: "switch",
    key: "bridge_charge_enabled",
    entity_id: "switch.renamed_bridge_charge_enabled",
    name: "Bridge charging",
    states: {},
    can_control: true,
  });
  sample.states["switch.renamed_bridge_charge_enabled"] = {
    entity_id: "switch.renamed_bridge_charge_enabled",
    state: "off",
    attributes: {},
  };
  sample.states["sensor.market_price"] = {
    entity_id: "sensor.market_price",
    state: "-2.5",
    attributes: { friendly_name: "Marktpreis", unit_of_measurement: "ct/kWh" },
  };
  if (options.readonly)
    sample.metadata.forEach((item) => {
      item.can_control = false;
    });
  let stored = {
    ...initialProfile(),
    tariff_type: options.type ?? "time_of_use",
    automation_enabled: options.enabled ?? false,
    can_configure: !options.readonly,
    can_edit: !options.readonly,
  };
  const listeners = new Map<string, Set<() => void>>();
  let emitMetadata: (entities: typeof sample.metadata) => void = () => {};
  const connection = {
    connected: true,
    async subscribeMessage<T>(callback: (message: T) => void) {
      emitMetadata = (entities) => callback({ entities } as T);
      callback({ entities: sample.metadata } as T);
      return () => {};
    },
    addEventListener(event: string, callback: () => void) {
      const callbacks = listeners.get(event) ?? new Set();
      callbacks.add(callback);
      listeners.set(event, callbacks);
    },
    removeEventListener(event: string, callback: () => void) {
      listeners.get(event)?.delete(callback);
    },
  };
  const callWS = vi.fn(
    async (
      request: Readonly<Record<string, unknown>>,
    ): Promise<TariffProfile | TariffPriceSeries> => {
      if (request.type === "sax_power/dashboard/tariff/get")
        return structuredClone(stored);
      if (request.type === "sax_power/dashboard/tariff/series")
        return {
          ...(options.series && options.series.day === request.day
            ? options.series
            : sampleSeries(request.day as "today" | "tomorrow")),
          tariff_type: stored.tariff_type,
        };
      if (request.type === "sax_power/dashboard/tariff/configure") {
        if (request.revision !== stored.revision) throw { code: "conflict" };
        stored = {
          ...stored,
          tariff_type: String(request.tariff_type),
          revision: String(Number(stored.revision) + 1),
          automation_enabled:
            typeof request.automation_enabled === "boolean"
              ? request.automation_enabled
              : stored.automation_enabled,
        };
        if (request.profile)
          stored.profiles = {
            ...stored.profiles!,
            [stored.tariff_type]: request.profile,
          };
        return structuredClone(stored);
      }
      throw { code: "not_found" };
    },
  );
  const callService = vi.fn().mockResolvedValue(undefined);
  const hass = shallowRef<HomeAssistant>({
    language: options.language ?? "de",
    states: sample.states,
    connection,
    callWS: <T>(message: Readonly<Record<string, unknown>>) =>
      callWS(message) as Promise<T>,
    callService,
    config: { time_zone: "Europe/Berlin" },
  });
  const root = document.createElement("div");
  document.body.append(root);
  const chargingOnly = shallowRef(options.chargingOnly ?? false);
  let dashboard!: SaxDashboard;
  const app = createApp({
    setup() {
      dashboard = useSaxDashboard(
        () => hass.value,
        () => "entry-1",
      );
      provide(SAX_DASHBOARD_KEY, dashboard);
      void dashboard.loadTariff();
      return () =>
        h(ElectricityTariffView, {
          hass: hass.value,
          chargingOnly: chargingOnly.value,
        });
    },
  });
  apps.push(app);
  app.mount(root);
  await flush();
  return {
    root,
    dashboard,
    hass,
    callWS,
    callService,
    async showCharging(value = true) {
      chargingOnly.value = value;
      await flush();
    },
    get stored() {
      return stored;
    },
    async disconnect() {
      connection.connected = false;
      listeners.get("disconnected")?.forEach((callback) => callback());
      await flush();
    },
    async reconnect() {
      connection.connected = true;
      listeners.get("ready")?.forEach((callback) => callback());
      await flush();
    },
    async update(
      key: string,
      state: string,
      attributes: Record<string, unknown> = {},
    ) {
      const id = sample.metadata.find((item) => item.key === key)?.entity_id!;
      hass.value = {
        ...hass.value,
        states: {
          ...hass.value.states,
          [id]: {
            ...hass.value.states[id]!,
            state,
            attributes: { ...hass.value.states[id]!.attributes, ...attributes },
          },
        },
      };
      await flush();
    },
    async rename(key: string, entityId: string, state: string) {
      const index = sample.metadata.findIndex((item) => item.key === key);
      const previous = sample.metadata[index]!;
      sample.metadata[index] = { ...previous, entity_id: entityId };
      hass.value = {
        ...hass.value,
        states: {
          ...hass.value.states,
          [entityId]: {
            ...hass.value.states[previous.entity_id]!,
            entity_id: entityId,
            state,
          },
        },
      };
      emitMetadata([...sample.metadata]);
      await flush();
    },
  };
}
function mountCharging(options: Parameters<typeof mount>[0] = {}) {
  return mount({ ...options, chargingOnly: true });
}
function button(root: Element, label: string) {
  return [...root.querySelectorAll<HTMLButtonElement>("button")].find(
    (button) => button.textContent?.trim() === label,
  )!;
}
async function click(root: Element, label: string) {
  button(root, label).click();
  await flush();
}
async function applyCharging(root: Element, _language = "de") {
  root
    .querySelector<HTMLButtonElement>(
      ".electricity-charging header .editor-actions > button:first-child",
    )!
    .click();
  await flush();
}
async function cancelCharging(root: Element, language = "de") {
  await click(
    root.querySelector(".electricity-charging-editor")!,
    language === "en" ? "Cancel" : "Abbrechen",
  );
}
async function fill(root: Element, selector: string, value: string) {
  const input = root.querySelector<HTMLInputElement>(selector)!;
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  await flush();
}
const writes = (fixture: Awaited<ReturnType<typeof mount>>) =>
  fixture.callWS.mock.calls.filter(
    ([request]) => request.type === "sax_power/dashboard/tariff/configure",
  );
const dynamicNumberCases = [
  {
    key: "max_soc",
    de: "Netz und Solar (%)",
    en: "Grid and solar (%)",
    value: "85",
  },
  {
    key: "price_charge_max_price",
    de: "Höchster Preis zum Laden (ct/kWh)",
    en: "Maximum price for charging (ct/kWh)",
    value: "12.5",
  },
  {
    key: "price_charge_hours",
    de: "Maximale Ladezeit je 24 Stunden",
    en: "Maximum charging time per 24 hours",
    value: "3",
  },
  {
    key: "price_charge_neutral_price",
    de: "Speicher bei günstigem Strom schonen bis (ct/kWh)",
    en: "Preserve battery energy below (ct/kWh)",
    value: "12.5",
  },
];
afterEach(() => {
  apps.splice(0).forEach((app) => app.unmount());
  document.body.replaceChildren();
  vi.useRealTimers();
});
describe("REQ-VUE-ELECTRICITY-TARIFF: one active tariff and compact configuration", () => {
  it.each(["de", "en"])(
    "does not show the retired discharge status in %s",
    async (language) => {
      const fixture = await mountCharging({ language });
      expect(
        fixture.root.querySelector(".electricity-charge-status"),
      ).toBeNull();
      expect(fixture.root.textContent).not.toContain(
        language === "de" ? "Entladestatus" : "Discharge status",
      );
    },
  );
  it.each(["disabled", "fixed", "time_of_use", "dynamic"])(
    "shows the charging pause independently of %s tariff setup without loading prices",
    async (type) => {
      const { root, callService, callWS } = await mount({
        type,
        chargingOnly: true,
      });
      if (type === "disabled" || type === "fixed")
        expect(
          root.querySelector(".electricity-active a")?.getAttribute("href"),
        ).toBe("/sax-power-vue/stromtarif");
      expect(root.querySelector(".electricity-price-card")).toBeNull();
      expect(root.querySelector(".electricity-pause")?.textContent).toContain(
        "Ladepause",
      );
      if (type === "disabled" || type === "fixed")
        expect(root.textContent).toContain("Wähle unter");
      expect(callWS).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "sax_power/dashboard/tariff/series" }),
      );
      expect(callService).not.toHaveBeenCalled();
    },
  );

  it.each(["time_of_use", "dynamic"])(
    "keeps the current price visible while editing %s and groups feedback with charging",
    async (type) => {
      const fixture = await mount({ type, enabled: true });
      const prices = fixture.root.querySelector(".electricity-columns")!;
      expect(
        fixture.root.querySelector(".electricity-price-details"),
      ).not.toBeNull();
      expect(
        fixture.root.querySelector(".electricity-master input"),
      ).toBeNull();
      await click(prices, "Bearbeiten");
      expect(
        prices.querySelector(".electricity-current-price")?.textContent,
      ).toContain("-2,50");
      await fixture.showCharging();
      expect((prices as HTMLElement).style.display).toBe("none");
      const charging = fixture.root.querySelector(".electricity-charging")!;
      if (type === "dynamic") {
        await fixture.update(
          "price_charge_status_text",
          "Warten auf Preisabfall",
        );
        expect(
          charging.textContent?.match(/wartet auf ein günstiges Ladefenster/g),
        ).toHaveLength(1);
        expect(
          charging.querySelector(".electricity-plan")?.textContent,
        ).toContain("Die Automatik wartet auf ein günstiges Ladefenster.");
      }
      expect(charging.querySelector(".electricity-plan")).not.toBeNull();
      expect(
        fixture.root.querySelector<HTMLInputElement>(
          ".electricity-master input",
        )?.disabled,
      ).toBe(true);
      await fixture.showCharging(false);
      await click(prices, "Abbrechen");
      await fixture.showCharging();
      expect(
        fixture.root.querySelector<HTMLInputElement>(
          ".electricity-master input",
        )?.disabled,
      ).toBe(false);
      expect(writes(fixture)).toHaveLength(0);
      expect(fixture.callService).not.toHaveBeenCalled();
    },
  );
  it.each(["de", "en"])(
    "explains the native price charging states and preserves the distinction between planned and confirmed charging (%s)",
    async (language) => {
      const fixture = await mountCharging({
        type: "dynamic",
        enabled: true,
        language,
      });
      const status = () =>
        fixture.root.querySelector(".electricity-dynamic-status")?.textContent;
      const planDetails = () =>
        fixture.root.querySelectorAll(
          ".electricity-plan .entity-value, .electricity-planned-pv",
        );
      fixture.stored.profiles!.dynamic.pv_sensor = "sensor.tomorrow_solar";
      await fixture.dashboard.loadTariff();
      await fixture.update(
        "price_charge_status_text",
        "Warten auf Preisabfall",
        {
          pv_prognose_sensor: "sensor.tomorrow_solar",
          pv_prognose_kwh: 5,
        },
      );
      expect(planDetails()).toHaveLength(2);
      await fixture.update("price_charge_strategy", "smart");
      for (const [state, de, en] of [
        [
          "Aus",
          "Warte auf den aktuellen Ladeplan.",
          "Waiting for the current charging plan.",
        ],
        [
          "Ladeplanung wird aktualisiert",
          "Warte auf den aktuellen Ladeplan.",
          "Waiting for the current charging plan.",
        ],
        ["Keine Preisdaten", "fehlen Strompreise", "needs electricity prices"],
        [
          "Akkustand nicht verfügbar",
          "aktuelle Akkustand fehlt",
          "battery level is unavailable",
        ],
        [
          "Ladung vom Speicher nicht bestätigt",
          "Ladeauftrag noch nicht bestätigt",
          "yet to confirm the charging command",
        ],
        [
          "Steuerbefehl vom Speicher nicht bestätigt",
          "letzten Steuerbefehl noch nicht bestätigt",
          "yet to confirm the last control command",
        ],
        [
          "Warten auf Preisabfall",
          "wartet auf ein günstiges Ladefenster",
          "Waiting for a low-price charging period",
        ],
        [
          "PV-Prognose deckt Bedarf",
          "Solarertrag deckt den Ladebedarf",
          "solar forecast covers",
        ],
        [
          "Pausiert (PV-Überschuss)",
          "überschüssiger Solarstrom",
          "surplus solar power",
        ],
        [
          "Pausiert (Max. SOC)",
          "eingestellten Ladegrenze",
          "battery charge limit",
        ],
        [
          "Pausiert (Netzladung aktiv)",
          "anderer Netzladeauftrag",
          "Another grid charging command",
        ],
        [
          "Pausiert (Netzdienliches Laden aktiv)",
          "Zeitfenster für netzdienliches Laden",
          "grid-serving charging window",
        ],
        [
          "Pausiert (Preisband)",
          "Laden und Entladen",
          "charging and discharging",
        ],
      ] as const) {
        await fixture.update("price_charge_status_text", state);
        expect(status()).toContain(language === "de" ? de : en);
        if (state === "Aus" || state === "Ladeplanung wird aktualisiert")
          expect(planDetails()).toHaveLength(0);
      }
      await fixture.update("price_charge_strategy", "off");
      expect(planDetails()).toHaveLength(0);
      expect(status()).not.toMatch(/Preisband|Entladen|discharging/);
      await fixture.update("price_charge_status_text", "Aus");
      expect(status()).toContain(
        language === "de"
          ? "„Keine automatische Ladung“"
          : "“No automatic charging”",
      );
      await fixture.update("price_charge_strategy", "smart");
      expect(status()).toBe(
        language === "de"
          ? "Warte auf den aktuellen Ladeplan."
          : "Waiting for the current charging plan.",
      );
      expect(planDetails()).toHaveLength(0);
      await fixture.update("price_charge_status_text", "Lade aus Netz");
      await fixture.update("price_charge_active_text", "Aktiv");
      expect(status()).toContain(language === "de" ? "bestätigt" : "confirmed");
      for (const state of ["Inaktiv", "unavailable"]) {
        await fixture.update("price_charge_active_text", state);
        expect(status()).toContain(
          language === "de" ? "Ladeplan sieht" : "plan schedules",
        );
      }
      await fixture.update("price_charge_active_text", "Aktiv");
      for (const state of [
        "unavailable",
        "unknown",
        "Unbekannter Folgezustand",
      ]) {
        await fixture.update("price_charge_status_text", state);
        expect(status()).toBe(
          language === "de"
            ? "Der aktuelle Ladestatus ist unbekannt."
            : "The current charging status is unknown.",
        );
        expect(planDetails()).toHaveLength(0);
      }
      expect(writes(fixture)).toHaveLength(0);
    },
  );
  it("keeps tariff selection independent of disabled charging and exposes one main switch", async () => {
    const fixture = await mount();
    expect(fixture.root.textContent).toContain("Zeitvariabel");
    expect(fixture.root.textContent).toContain("-2,50");
    await fixture.showCharging();
    expect(
      fixture.root.querySelectorAll(".electricity-master input"),
    ).toHaveLength(1);
    expect(fixture.root.textContent).toContain(
      "Automatische Netzladung ist ausgeschaltet.",
    );
    expect(
      fixture.root.querySelectorAll(".electricity-charging-editor"),
    ).toHaveLength(0);
    expect(writes(fixture)).toHaveLength(0);
  });
  it("applies a tariff choice once, preserves automations off, and controls the active automation through configure", async () => {
    const fixture = await mount();
    await click(fixture.root, "Tarif wechseln");
    const dynamic = fixture.root.querySelector<HTMLInputElement>(
      'input[value="dynamic"]',
    )!;
    dynamic.checked = true;
    dynamic.dispatchEvent(new Event("change", { bubbles: true }));
    await flush();
    expect(writes(fixture)).toHaveLength(0);
    await click(fixture.root, "Tarif übernehmen");
    expect(writes(fixture)[0]?.[0]).toEqual({
      type: "sax_power/dashboard/tariff/configure",
      entry_id: "entry-1",
      revision: "1",
      tariff_type: "dynamic",
    });
    expect(fixture.stored.automation_enabled).toBe(false);
    await fixture.showCharging();
    const master = fixture.root.querySelector<HTMLInputElement>(
      ".electricity-master input",
    )!;
    master.checked = true;
    master.dispatchEvent(new Event("change", { bubbles: true }));
    await flush();
    expect(writes(fixture)[1]?.[0]).toEqual({
      type: "sax_power/dashboard/tariff/configure",
      entry_id: "entry-1",
      revision: "2",
      tariff_type: "dynamic",
      automation_enabled: true,
    });
    expect(fixture.callService).not.toHaveBeenCalled();
  });
  it("keeps automation off when selecting an incomplete profile so its editor is reachable", async () => {
    const fixture = await mount({ enabled: true });
    fixture.stored.profiles!.dynamic.price_sensor = null;
    await fixture.dashboard.loadTariff();
    await click(fixture.root, "Tarif wechseln");
    const radio = fixture.root.querySelector<HTMLInputElement>(
      'input[value="dynamic"]',
    )!;
    radio.click();
    await flush();
    expect(fixture.root.textContent).toContain(
      "Nach dem Wechsel bleibt die automatische Netzladung aus",
    );
    await click(fixture.root, "Tarif übernehmen");
    expect(writes(fixture)[0]?.[0]).toMatchObject({
      tariff_type: "dynamic",
      automation_enabled: false,
    });
    await click(
      fixture.root.querySelector(".electricity-prices")!,
      "Bearbeiten",
    );
    expect(
      fixture.root.querySelector(".electricity-prices select"),
    ).not.toBeNull();
  });
  it("refreshes stable prices and external settings each minute and stops after unmount", async () => {
    vi.useFakeTimers();
    const fixture = await mount();
    fixture.callWS.mockClear();
    fixture.stored.automation_enabled = true;
    await vi.advanceTimersByTimeAsync(60_000);
    await flush();
    expect(
      fixture.callWS.mock.calls.some(
        ([request]) => request.type === "sax_power/dashboard/tariff/series",
      ),
    ).toBe(true);
    await fixture.showCharging();
    expect(
      fixture.root.querySelector<HTMLInputElement>(".electricity-master input")
        ?.checked,
    ).toBe(true);
    apps.splice(0).forEach((app) => app.unmount());
    fixture.callWS.mockClear();
    await vi.advanceTimersByTimeAsync(120_000);
    expect(fixture.callWS).not.toHaveBeenCalled();
  });
  it.each(
    ["time_of_use", "dynamic"].flatMap((type) =>
      [true, false].flatMap((initial) =>
        [false, true].map((editor) => ({ type, initial, editor })),
      ),
    ),
  )(
    "follows native master changes for $type, initial=$initial, editor=$editor",
    async ({ type, initial, editor }) => {
      const fixture = await mountCharging({ type, enabled: initial });
      const key =
        type === "time_of_use"
          ? "timed_charge_enabled"
          : "price_charge_enabled";
      await fixture.update(key, initial ? "on" : "off");
      const section = fixture.root.querySelector(".electricity-charging")!;
      if (editor) await click(section, "Bearbeiten");
      fixture.stored.automation_enabled = !initial;
      const revision = fixture.stored.revision;
      fixture.callWS.mockClear();
      await fixture.update(key, initial ? "off" : "on");
      const master = fixture.root.querySelector<HTMLInputElement>(
        ".electricity-master input",
      )!;
      expect(master.checked).toBe(!initial);
      expect(writes(fixture)).toHaveLength(0);
      expect(fixture.stored.revision).toBe(revision);
      if (editor) await cancelCharging(section);
      expect(
        fixture.root
          .querySelector(".electricity-plan")
          ?.textContent?.includes("Automatische Netzladung ist ausgeschaltet."),
      ).toBe(initial);
      master.click();
      await flush();
      expect(writes(fixture)).toHaveLength(1);
      expect(writes(fixture)[0]![0].automation_enabled).toBe(initial);
      expect(fixture.callService).not.toHaveBeenCalled();
    },
  );
  it("keeps a confirmed write when late native telemetry disagrees", async () => {
    const fixture = await mountCharging();
    await fixture.update("timed_charge_enabled", "off");
    const master = fixture.root.querySelector<HTMLInputElement>(
      ".electricity-master input",
    )!;
    master.click();
    await flush();
    expect(master.checked).toBe(true);
    await fixture.update("timed_charge_enabled", "on");
    await fixture.update("timed_charge_enabled", "off");
    expect(master.checked).toBe(true);
    expect(writes(fixture)).toHaveLength(1);
    expect(fixture.stored.automation_enabled).toBe(true);
  });
  it.each([false, true])(
    "refreshes native changes after a pending write, failed=%s",
    async (failed) => {
      const fixture = await mountCharging();
      await fixture.update("timed_charge_enabled", "off");
      const master = fixture.root.querySelector<HTMLInputElement>(
        ".electricity-master input",
      )!;
      const confirmed = {
        ...structuredClone(fixture.stored),
        automation_enabled: true,
      };
      fixture.callWS.mockClear();
      let resolve!: (value: TariffProfile) => void;
      let reject!: (cause: unknown) => void;
      fixture.callWS.mockImplementationOnce(
        () =>
          new Promise<TariffProfile>((done, fail) => {
            resolve = done;
            reject = fail;
          }),
      );
      master.click();
      await flush();
      expect(master.disabled).toBe(true);
      expect(master.checked).toBe(false);
      await fixture.update("timed_charge_enabled", "on");
      await fixture.update("timed_charge_enabled", "off");
      master.click();
      expect(writes(fixture)).toHaveLength(1);
      // The write response predates the externally accepted off state.
      if (failed) reject(new Error("write failed"));
      else resolve(confirmed);
      await flush();
      expect(master.checked).toBe(false);
      expect(master.disabled).toBe(false);
      expect(
        fixture.callWS.mock.calls.filter(
          ([request]) => request.type === "sax_power/dashboard/tariff/get",
        ).length,
      ).toBe(1);
      if (failed)
        expect(
          fixture.root.querySelector(".electricity-activation [role=alert]")
            ?.textContent,
        ).toContain("fehlgeschlagen");
    },
  );
  it("refreshes the new tariff's master when it changes during a tariff switch", async () => {
    const fixture = await mount();
    await fixture.update("price_charge_enabled", "off");
    const confirmed = {
      ...structuredClone(fixture.stored),
      tariff_type: "dynamic",
      automation_enabled: true,
    };
    let resolve!: (value: TariffProfile) => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffProfile>((done) => {
          resolve = done;
        }),
    );
    const write = fixture.dashboard.configureTariff({
      revision: fixture.stored.revision,
      tariff_type: "dynamic",
    });
    fixture.stored.tariff_type = "dynamic";
    // Both updates arrive before the old write response is published.
    const on = fixture.update("price_charge_enabled", "on");
    const off = fixture.update("price_charge_enabled", "off");
    await Promise.all([on, off]);
    resolve(confirmed);
    await write;
    await flush();
    expect(fixture.dashboard.tariff.value?.tariff_type).toBe("dynamic");
    expect(fixture.dashboard.tariff.value?.automation_enabled).toBe(false);
    expect(writes(fixture)).toHaveLength(1);
  });
  it.each([false, true])(
    "keeps the master pending until its follow-up read settles, failed=%s",
    async (failed) => {
      const fixture = await mountCharging();
      await fixture.update("timed_charge_enabled", "off");
      const previous = structuredClone(fixture.stored);
      const confirmed = { ...previous, automation_enabled: true };
      let confirm!: (value: TariffProfile) => void;
      let refresh!: (value: TariffProfile) => void;
      let rejectRefresh!: (cause: unknown) => void;
      fixture.callWS.mockImplementationOnce(
        () =>
          new Promise<TariffProfile>((done) => {
            confirm = done;
          }),
      );
      const master = fixture.root.querySelector<HTMLInputElement>(
        ".electricity-master input",
      )!;
      master.click();
      await flush();
      await fixture.update("timed_charge_enabled", "on");
      await fixture.update("timed_charge_enabled", "off");
      fixture.callWS.mockImplementationOnce(
        () =>
          new Promise<TariffProfile>((done, fail) => {
            refresh = done;
            rejectRefresh = fail;
          }),
      );
      confirm(confirmed);
      await flush();
      expect(master.disabled).toBe(true);
      expect(master.checked).toBe(false);
      expect(
        fixture.root
          .querySelector(".electricity-master")
          ?.getAttribute("aria-busy"),
      ).toBe("true");
      master.click();
      expect(writes(fixture)).toHaveLength(1);
      if (failed) rejectRefresh(new Error("refresh failed"));
      else refresh(previous);
      await flush();
      expect(master.disabled).toBe(false);
      expect(master.checked).toBe(false);
      expect(writes(fixture)).toHaveLength(1);
      if (failed)
        expect(
          fixture.root.querySelector(".electricity-activation [role=alert]")
            ?.textContent,
        ).toContain("fehlgeschlagen");
    },
  );
  it("rechecks an external change arriving during the follow-up read", async () => {
    const fixture = await mountCharging();
    await fixture.update("timed_charge_enabled", "off");
    const stale = structuredClone(fixture.stored);
    let confirm!: (value: TariffProfile) => void;
    let refresh!: (value: TariffProfile) => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffProfile>((done) => {
          confirm = done;
        }),
    );
    const master = fixture.root.querySelector<HTMLInputElement>(
      ".electricity-master input",
    )!;
    master.click();
    await flush();
    await fixture.update("timed_charge_enabled", "on");
    await fixture.update("timed_charge_enabled", "off");
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffProfile>((done) => {
          refresh = done;
        }),
    );
    confirm({ ...stale, automation_enabled: true });
    await flush();
    fixture.stored.automation_enabled = true;
    await fixture.update("timed_charge_enabled", "on");
    expect(master.disabled).toBe(true);
    refresh(stale);
    await flush();
    expect(master.disabled).toBe(false);
    expect(master.checked).toBe(true);
    expect(writes(fixture)).toHaveLength(1);
  });
  it("does not refresh an old connection after a delayed write finishes", async () => {
    const fixture = await mountCharging();
    await fixture.update("timed_charge_enabled", "off");
    const confirmed = {
      ...structuredClone(fixture.stored),
      automation_enabled: true,
    };
    let resolve!: (value: TariffProfile) => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffProfile>((done) => {
          resolve = done;
        }),
    );
    fixture.root
      .querySelector<HTMLInputElement>(".electricity-master input")!
      .click();
    await flush();
    await fixture.update("timed_charge_enabled", "on");
    await fixture.disconnect();
    fixture.callWS.mockClear();
    resolve(confirmed);
    await flush();
    expect(fixture.callWS).not.toHaveBeenCalled();
    expect(fixture.dashboard.tariff.value).toBeNull();
    await fixture.reconnect();
    expect(fixture.dashboard.tariff.value?.automation_enabled).toBe(false);
    expect(
      fixture.root.querySelector<HTMLInputElement>(".electricity-master input")
        ?.checked,
    ).toBe(false);
  });
  it("ignores a delayed profile read superseded by a second native change", async () => {
    const fixture = await mountCharging();
    await fixture.update("timed_charge_enabled", "off");
    const stale = {
      ...structuredClone(fixture.stored),
      automation_enabled: true,
    };
    let resolve!: (value: TariffProfile) => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffProfile>((done) => {
          resolve = done;
        }),
    );
    fixture.stored.automation_enabled = true;
    await fixture.update("timed_charge_enabled", "on");
    fixture.stored.automation_enabled = false;
    await fixture.update("timed_charge_enabled", "off");
    resolve(stale);
    await flush();
    expect(
      fixture.root.querySelector<HTMLInputElement>(".electricity-master input")
        ?.checked,
    ).toBe(false);
    expect(writes(fixture)).toHaveLength(0);
  });
  it.each(["unknown", "unavailable", "rename"])(
    "refreshes the native master after %s without inventing a state",
    async (change) => {
      const fixture = await mountCharging();
      await fixture.update("timed_charge_enabled", "off");
      if (change !== "rename")
        await fixture.update("timed_charge_enabled", change);
      fixture.stored.automation_enabled = true;
      if (change === "rename")
        await fixture.rename("timed_charge_enabled", "switch.new_master", "on");
      else await fixture.update("timed_charge_enabled", "on");
      expect(
        fixture.root.querySelector<HTMLInputElement>(
          ".electricity-master input",
        )?.checked,
      ).toBe(true);
      expect(writes(fixture)).toHaveLength(0);
    },
  );
  it("ignores a delayed tariff read after a confirmed configuration write", async () => {
    const fixture = await mountCharging();
    let resolve!: (value: TariffProfile) => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffProfile>((done) => {
          resolve = done;
        }),
    );
    const read = fixture.dashboard.loadTariff();
    const stale = structuredClone(fixture.stored);
    await fixture.dashboard.configureTariff({
      revision: stale.revision,
      tariff_type: "dynamic",
    });
    resolve(stale);
    expect((await read).tariff_type).toBe("dynamic");
    expect(fixture.dashboard.tariff.value?.tariff_type).toBe("dynamic");
  });
  it.each(
    ["dynamic", "time_of_use"].flatMap((type) =>
      ["de", "en"].map((language) => ({ type, language })),
    ),
  )(
    "cancels invalid $type numbers in $language without saving and restores current confirmed values",
    async ({ type, language }) => {
      const fixture = await mountCharging({ type, language });
      const section = fixture.root.querySelector(".electricity-charging")!;
      await click(section, language === "de" ? "Bearbeiten" : "Edit");
      const inputs = [
        ...section.querySelectorAll<HTMLInputElement>('input[type="number"]'),
      ];
      const confirmed = inputs.map((input) => input.value);
      expect(
        section
          .querySelector("header .editor-actions > button:first-child")
          ?.textContent?.trim(),
      ).toBe(language === "de" ? "Regel übernehmen" : "Apply rule");
      for (const input of inputs) {
        input.value = "";
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      await flush();
      await applyCharging(section, language);
      expect(section.querySelector('[role="alert"]')).not.toBeNull();
      await cancelCharging(section, language);
      expect(section.querySelector(".electricity-charging-editor")).toBeNull();
      expect(document.activeElement).toBe(
        section.querySelector("header .editor-actions > button:first-child"),
      );
      expect(fixture.callService).not.toHaveBeenCalled();
      await click(section, language === "de" ? "Bearbeiten" : "Edit");
      expect(inputs.map((input) => input.value)).toEqual(confirmed);
      expect(section.querySelector('[role="alert"]')).toBeNull();
      await applyCharging(section, language);
      expect(fixture.callService).not.toHaveBeenCalled();
    },
  );
  it.each(["dynamic", "time_of_use"])(
    "unlocks controls after an external tariff switch closes the %s editor",
    async (type) => {
      const fixture = await mount({ type });
      const section = fixture.root.querySelector(
        type === "dynamic" ? ".electricity-prices" : ".tariff-plan",
      )!;
      await click(section, "Bearbeiten");
      expect(button(fixture.root, "Tarif wechseln").disabled).toBe(true);
      fixture.stored.tariff_type =
        type === "dynamic" ? "time_of_use" : "dynamic";
      fixture.stored.revision = "2";
      await fixture.dashboard.loadTariff();
      await flush();
      expect(button(fixture.root, "Tarif wechseln").disabled).toBe(false);
      await fixture.showCharging();
      expect(
        fixture.root.querySelector<HTMLInputElement>(
          ".electricity-master input",
        )?.disabled,
      ).toBe(false);
      await fixture.showCharging(false);
      expect(fixture.root.textContent).toContain(
        "an anderer Stelle gewechselt",
      );
      expect(
        fixture.root.querySelector(
          ".electricity-price-editor,.tariff-plan__editor",
        ),
      ).toBeNull();
    },
  );
  it("ignores a delayed series after an external change to an unsupported tariff", async () => {
    const fixture = await mount({ type: "dynamic" });
    let resolve!: (series: TariffPriceSeries) => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffPriceSeries>((done) => {
          resolve = done;
        }),
    );
    await click(fixture.root, "Morgen");
    fixture.stored.tariff_type = "fixed";
    fixture.stored.revision = "2";
    await fixture.dashboard.loadTariff();
    await flush();
    resolve({ ...sampleSeries("tomorrow"), tariff_type: "dynamic" });
    await flush();
    expect(fixture.root.querySelector(".tariff-price-chart svg")).toBeNull();
    expect(fixture.root.querySelector(".electricity-current-price")).toBeNull();
  });
  it("keeps the price table, keyboard focus and selected interval across a minute refresh", async () => {
    vi.useFakeTimers();
    const fixture = await mount({ type: "dynamic" });
    fixture.root.querySelector<HTMLDetailsElement>(
      ".electricity-price-details",
    )!.open = true;
    const table = fixture.root.querySelector<HTMLDetailsElement>(
      ".tariff-price-chart details",
    )!;
    table.open = true;
    const graph = fixture.root.querySelector<SVGElement>(
      ".tariff-price-chart svg",
    )!;
    graph.focus();
    graph.dispatchEvent(new KeyboardEvent("keydown", { key: "End" }));
    await flush();
    expect(
      fixture.root.querySelector(".tariff-price-chart__detail")?.textContent,
    ).toContain("-2,50");
    let complete!: (series: TariffPriceSeries) => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffPriceSeries>((resolve) => {
          complete = resolve;
        }),
    );
    vi.advanceTimersByTime(60000);
    await flush();
    expect(table.isConnected && table.open).toBe(true);
    expect(document.activeElement).toBe(graph);
    const updated = sampleSeries();
    updated.slots.shift();
    updated.slots.at(-1)!.price_ct_kwh = 5.15;
    complete({ ...updated, tariff_type: "dynamic" });
    await flush();
    expect(
      fixture.root.querySelector(".tariff-price-chart__detail")?.textContent,
    ).toContain("5,15");
    expect(table.isConnected && table.open).toBe(true);
    expect(document.activeElement).toBe(graph);
  });
  it("hides the previous day's prices and date while the selected day loads", async () => {
    const fixture = await mount({ type: "dynamic" });
    let complete!: (series: TariffPriceSeries) => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffPriceSeries>((resolve) => {
          complete = resolve;
        }),
    );
    await click(fixture.root, "Morgen");
    expect(
      fixture.root.querySelector(".electricity-day")?.textContent?.trim(),
    ).toBe("Morgen");
    expect(fixture.root.querySelector(".tariff-price-chart table")).toBeNull();
    complete({
      ...sampleSeries("tomorrow"),
      date: "2026-09-14",
      tariff_type: "dynamic",
    });
    await flush();
    expect(
      fixture.root.querySelector(".electricity-day")?.textContent,
    ).toContain("14.09.2026");
  });
  it.each(["today", "tomorrow"] as const)(
    "hides expired %s prices during the first refresh after HA midnight",
    async (day) => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2026-09-13T12:00:00Z"));
      const series = sampleSeries(day);
      series.now =
        day === "today"
          ? "2026-09-13T23:59:30+02:00"
          : "2026-09-12T23:59:30+02:00";
      const fixture = await mount({ type: "dynamic", series });
      if (day === "tomorrow") await click(fixture.root, "Morgen");
      expect(
        fixture.root.querySelector(".tariff-price-chart table"),
      ).not.toBeNull();
      fixture.callWS.mockImplementationOnce(() => new Promise(() => {}));
      await vi.advanceTimersByTimeAsync(60000);
      expect(
        fixture.root.querySelector(".tariff-price-chart table"),
      ).toBeNull();
      expect(
        fixture.root.querySelector(".electricity-day")?.textContent,
      ).not.toContain("13.09.2026");
    },
  );
  it("clears published prices as soon as the price source disappears and keeps them hidden after access denial", async () => {
    const fixture = await mount({ type: "dynamic" });
    expect(
      fixture.root.querySelector(".tariff-price-chart table"),
    ).not.toBeNull();
    let deny!: () => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise((_, reject) => {
          deny = () => reject({ code: "forbidden" });
        }),
    );
    const states = { ...fixture.hass.value.states };
    delete states["sensor.market_price"];
    fixture.hass.value = { ...fixture.hass.value, states };
    await flush();
    expect(fixture.root.querySelector(".tariff-price-chart table")).toBeNull();
    deny();
    await flush();
    expect(fixture.root.querySelector(".tariff-price-chart table")).toBeNull();
  });
  it.each(["unavailable", "unknown", ""])(
    "clears prices while awaiting a refresh for dynamic sensor state %j",
    async (state) => {
      const fixture = await mount({ type: "dynamic" });
      expect(
        fixture.root.querySelector(".tariff-price-chart table"),
      ).not.toBeNull();
      fixture.callWS.mockImplementationOnce(() => new Promise(() => {}));
      const id = "sensor.market_price";
      fixture.hass.value = {
        ...fixture.hass.value,
        states: {
          ...fixture.hass.value.states,
          [id]: { ...fixture.hass.value.states[id]!, state },
        },
      };
      await flush();
      expect(
        fixture.root.querySelector(".tariff-price-chart table"),
      ).toBeNull();
      expect(
        fixture.root.querySelector(".electricity-current-price")?.textContent,
      ).not.toContain("-2,50");
    },
  );
  it("requires a fresh price response when switching between connected HA sockets", async () => {
    const fixture = await mount({ type: "dynamic" });
    const table = fixture.root.querySelector(".tariff-price-chart table");
    expect(table).not.toBeNull();
    const original = fixture.callWS.getMockImplementation()!;
    let deny!: () => void;
    fixture.callWS.mockImplementation((request) =>
      request.type === "sax_power/dashboard/tariff/series"
        ? new Promise((_, reject) => {
            deny = () => reject({ code: "forbidden" });
          })
        : original(request),
    );
    fixture.hass.value = {
      ...fixture.hass.value,
      connection: { ...fixture.hass.value.connection! },
    };
    await flush();
    expect(fixture.root.querySelector(".tariff-price-chart table")).toBeNull();
    deny();
    await flush();
    expect(fixture.root.querySelector(".tariff-price-chart table")).toBeNull();
  });
  it("loads tomorrow prices on demand and preserves a missing tomorrow as unavailable", async () => {
    const fixture = await mount({ type: "dynamic" });
    fixture.callWS.mockResolvedValueOnce({
      ...sampleSeries("tomorrow"),
      tariff_type: "dynamic",
      slots: [],
      status: "unavailable",
    });
    await click(fixture.root, "Morgen");
    expect(fixture.callWS).toHaveBeenLastCalledWith({
      type: "sax_power/dashboard/tariff/series",
      entry_id: "entry-1",
      day: "tomorrow",
    });
    expect(fixture.root.textContent).toContain("noch keine Preise verfügbar");
    expect(fixture.root.querySelector(".tariff-price-chart svg")).toBeNull();
  });
  it("displays the server calendar date independently of browser and HA time zones", async () => {
    const fixture = await mount({ type: "dynamic" });
    fixture.callWS.mockResolvedValueOnce({
      ...sampleSeries("tomorrow"),
      tariff_type: "dynamic",
      time_zone: "Pacific/Kiritimati",
    });
    await click(fixture.root, "Morgen");
    expect(
      fixture.root.querySelector(".electricity-day")?.textContent,
    ).toContain("13.09.2026");
  });
  it("edits dynamic sources and cents with explicit save and cancellation", async () => {
    const fixture = await mount({ type: "dynamic" });
    const section = fixture.root.querySelector(".electricity-prices")!;
    await click(section, "Bearbeiten");
    await fill(section, '[name="dynamic_feed"]', "9,25");
    expect(writes(fixture)).toHaveLength(0);
    await click(section, "Übernehmen");
    expect(section.querySelector("form")).toBeNull();
    expect(writes(fixture)[0]?.[0].profile).toEqual({
      ...initialProfile().profiles!.dynamic,
      feed_in_price_ct_kwh: 9.25,
    });
    await click(section, "Bearbeiten");
    await fill(section, '[name="dynamic_feed"]', "99");
    await click(section, "Abbrechen");
    expect(writes(fixture)).toHaveLength(1);
  });
  it.each(["de", "en"])(
    "rejects fractional PV shares locally and keeps the draft in %s",
    async (language) => {
      const fixture = await mount({ type: "dynamic", language });
      const section = fixture.root.querySelector(".electricity-prices")!;
      await click(section, language === "de" ? "Bearbeiten" : "Edit");
      await fill(section, '[name="dynamic_feed"]', "9,25");
      await fill(section, '[name="dynamic_pv_factor"]', "50.5");
      await click(section, language === "de" ? "Übernehmen" : "Apply");
      expect(writes(fixture)).toHaveLength(0);
      expect(section.querySelector("form")).not.toBeNull();
      expect(fixture.root.textContent).toContain(
        language === "de"
          ? "Bitte einen ganzen PV-Anteil von 0 bis 100 % eingeben."
          : "Enter a whole PV percentage from 0 to 100%.",
      );
      expect(
        section.querySelector<HTMLInputElement>('[name="dynamic_feed"]')?.value,
      ).toBe("9,25");
      expect(section.querySelector<HTMLDetailsElement>("details")?.open).toBe(
        true,
      );
      const factorInput = section.querySelector('[name="dynamic_pv_factor"]');
      expect(factorInput?.getAttribute("aria-invalid")).toBe("true");
      expect(document.activeElement).toBe(factorInput);
      await fill(section, '[name="dynamic_pv_factor"]', "50");
      await click(section, language === "de" ? "Übernehmen" : "Apply");
      expect(writes(fixture)).toHaveLength(1);
      expect(writes(fixture)[0]?.[0].profile).toMatchObject({
        pv_factor: 50,
        feed_in_price_ct_kwh: 9.25,
      });
    },
  );
  it.each([
    ["de", "0", 0],
    ["en", "0", 0],
    ["de", "7,86", 7.86],
    ["en", "7.86", 7.86],
  ])(
    "keeps the EPEX euro source and identifies its missing feed-in price in %s, then accepts %s",
    async (language, input, expected) => {
      const fixture = await mount({
        type: "dynamic",
        language: String(language),
      });
      const epex = "sensor.epex_spot_data_market_price";
      fixture.stored.profiles!.dynamic = {
        ...fixture.stored.profiles!.dynamic,
        price_sensor: null,
        price_unit: "auto",
        feed_in_price_ct_kwh: null,
      };
      fixture.hass.value = {
        ...fixture.hass.value,
        states: {
          ...fixture.hass.value.states,
          [epex]: {
            entity_id: epex,
            state: "0.179",
            attributes: {
              friendly_name: "EPEX Spot Data Market Price",
              unit_of_measurement: "€/kWh",
              data: [
                {
                  start_time: "2026-09-13T12:30:00+02:00",
                  end_time: "2026-09-13T12:45:00+02:00",
                  price_per_kwh: 0.179,
                },
              ],
            },
          },
        },
      };
      const section = fixture.root.querySelector(".electricity-prices")!;
      await click(section, language === "de" ? "Bearbeiten" : "Edit");
      const source = section.querySelector<HTMLSelectElement>(
        '[name="dynamic_price_sensor"]',
      )!;
      source.value = epex;
      source.dispatchEvent(new Event("change", { bubbles: true }));
      await flush();
      await click(section, language === "de" ? "Übernehmen" : "Apply");
      expect(writes(fixture)).toHaveLength(0);
      expect(source.value).toBe(epex);
      expect(source.getAttribute("aria-invalid")).toBeNull();
      const feed = section.querySelector<HTMLInputElement>(
        '[name="dynamic_feed"]',
      )!;
      const alert = section.querySelector('[role="alert"]')!;
      expect(feed.value).toBe("");
      expect(feed.getAttribute("aria-invalid")).toBe("true");
      expect(feed.getAttribute("aria-describedby")).toBe(alert.id);
      expect(document.activeElement).toBe(feed);
      expect(alert.textContent).toContain(
        language === "de"
          ? "Bitte die Einspeisevergütung in ct/kWh eintragen."
          : "Please enter the feed-in remuneration in ct/kWh.",
      );
      expect(alert.textContent).toContain(
        language === "de"
          ? "Wenn du keine Vergütung erhältst, trage 0 ein."
          : "Enter 0 if you receive no remuneration.",
      );
      expect(alert.textContent).not.toContain("Preisquelle");
      expect(alert.textContent).not.toContain("price source");
      await fill(section, '[name="dynamic_feed"]', String(input));
      await click(section, language === "de" ? "Übernehmen" : "Apply");
      expect(writes(fixture)).toHaveLength(1);
      expect(writes(fixture)[0]?.[0].profile).toMatchObject({
        price_sensor: epex,
        price_unit: "auto",
        feed_in_price_ct_kwh: expected,
      });
      expect(section.querySelector("form")).toBeNull();
    },
  );
  // REQ-VUE-ELECTRICITY-TARIFF: a failed save must retain the intended
  // values so retry cannot silently resend the confirmed previous values.
  it.each(
    ["de", "en"].flatMap((language) =>
      dynamicNumberCases.map((control) => ({ language, ...control })),
    ),
  )(
    "retains $key through delayed failure and retry, blocking cancellation in $language",
    async ({ language, key, de, en, value }) => {
      const fixture = await mountCharging({ type: "dynamic", language });
      if (key === "price_charge_hours")
        await fixture.update("price_charge_strategy", "smart");
      const section = fixture.root.querySelector(".electricity-charging")!;
      const english = language === "en";
      const edit = english ? "Edit" : "Bearbeiten";
      await click(section, edit);
      const form = [...section.querySelectorAll(".entity-control")].find(
        (form) =>
          form.querySelector("label")?.textContent === (english ? en : de),
      )!;
      const input = form.querySelector<HTMLInputElement>("input")!;
      const confirmed = input.value;
      let reject!: (cause: unknown) => void;
      fixture.callService.mockImplementationOnce(
        () =>
          new Promise<void>((_, fail) => {
            reject = fail;
          }),
      );
      await fill(form, "input", value);
      await applyCharging(section, language);
      await cancelCharging(section, language);
      expect(
        section.querySelector(".electricity-charging-editor"),
      ).not.toBeNull();
      expect(
        section
          .querySelector(".electricity-charging-editor button")
          ?.hasAttribute("disabled"),
      ).toBe(true);
      expect(form.querySelector("[role='status']")?.textContent).toContain(
        english ? "Sending change" : "Änderung wird",
      );
      expect(input.isConnected).toBe(true);
      expect(input.value).toBe(value);
      expect(input.disabled).toBe(true);
      await applyCharging(section, language);
      expect(fixture.callService).toHaveBeenCalledTimes(1);
      await cancelCharging(section, language);
      reject(new Error("Service failed"));
      await flush();
      expect(form.querySelector("[role='alert']")?.textContent).toContain(
        english ? "failed" : "fehlgeschlagen",
      );
      expect(input.value).toBe(value);
      expect(input.disabled).toBe(false);
      expect(
        form.querySelector(".entity-control__value")?.textContent,
      ).toContain(confirmed);
      await applyCharging(section, language);
      expect(fixture.callService).toHaveBeenCalledTimes(2);
      expect(fixture.callService).toHaveBeenLastCalledWith(
        "sax_power",
        "set_charging_settings",
        { device_id: "charging-preview-device", [key]: Number(value) },
        undefined,
        false,
      );
      expect(form.querySelector("[role='alert']")).toBeNull();
      expect(input.value).toBe(value);
      await fixture.update(key, value);
      expect(input.value).toBe(value);
      expect(
        form.querySelector(".entity-control__value")?.textContent,
      ).toContain(english ? value : value.replace(".", ","));
    },
  );
  it.each(
    ["de", "en"].flatMap((language) =>
      dynamicNumberCases.map((control) => ({ language, ...control })),
    ),
  )(
    "discards unsent and empty $key drafts on cancellation and follows external confirmations in $language",
    async ({ language, key, de, en, value }) => {
      const fixture = await mountCharging({ type: "dynamic", language });
      if (key === "price_charge_hours")
        await fixture.update("price_charge_strategy", "smart");
      const section = fixture.root.querySelector(".electricity-charging")!;
      const english = language === "en";
      const edit = english ? "Edit" : "Bearbeiten";
      await click(section, edit);
      const form = [...section.querySelectorAll(".entity-control")].find(
        (form) =>
          form.querySelector("label")?.textContent === (english ? en : de),
      )!;
      const input = form.querySelector<HTMLInputElement>("input")!;
      const confirmed = input.value;
      for (const draft of [value, ""]) {
        await fill(form, "input", draft);
        await cancelCharging(section, language);
        await click(section, edit);
        expect(input.isConnected).toBe(true);
        expect(input.value).toBe(confirmed);
        expect(fixture.callService).not.toHaveBeenCalled();
      }
      await cancelCharging(section, language);
      const external = String(Number(value) + 2);
      await fixture.update(key, external);
      await click(section, edit);
      expect(input.value).toBe(external);
      expect(
        form.querySelector(".entity-control__value")?.textContent,
      ).toContain(english ? external : external.replace(".", ","));
      expect(fixture.callService).not.toHaveBeenCalled();
    },
  );
  it.each(["de", "en"])(
    "replaces a hidden number draft with the renamed entity's confirmed value in %s",
    async (language) => {
      const fixture = await mountCharging({ type: "dynamic", language });
      const section = fixture.root.querySelector(".electricity-charging")!;
      const english = language === "en";
      const edit = english ? "Edit" : "Bearbeiten";
      await click(section, edit);
      const form = [...section.querySelectorAll(".entity-control")].find(
        (form) =>
          form.querySelector("label")?.textContent ===
          (english ? "Grid and solar (%)" : "Netz und Solar (%)"),
      )!;
      await fill(form, "input", "85");
      await cancelCharging(section, language);
      await fixture.rename("max_soc", "number.new_charge_limit", "90");
      await click(section, edit);
      expect(form.querySelector<HTMLInputElement>("input")!.value).toBe("90");
      expect(fixture.callService).not.toHaveBeenCalled();
      await fill(form, "input", "95");
      await applyCharging(section, language);
      expect(fixture.callService).toHaveBeenCalledWith(
        "sax_power",
        "set_charging_settings",
        { device_id: "charging-preview-device", max_soc: 95 },
        undefined,
        false,
      );
    },
  );
  it.each(["de", "en"])(
    "marks the source only when no source was selected in %s",
    async (language) => {
      const fixture = await mount({ type: "dynamic", language });
      fixture.stored.profiles!.dynamic.price_sensor = null;
      const section = fixture.root.querySelector(".electricity-prices")!;
      await click(section, language === "de" ? "Bearbeiten" : "Edit");
      await click(section, language === "de" ? "Übernehmen" : "Apply");
      expect(writes(fixture)).toHaveLength(0);
      const source = section.querySelector('[name="dynamic_price_sensor"]');
      expect(source?.getAttribute("aria-invalid")).toBe("true");
      expect(document.activeElement).toBe(source);
      expect(section.querySelector('[role="alert"]')?.textContent).toBe(
        language === "de"
          ? "Bitte einen Strompreis-Sensor auswählen."
          : "Please select an electricity price sensor.",
      );
    },
  );
  it.each(["-1", "201", "7.861", "NaN"])(
    "identifies invalid feed-in price %s without discarding or blaming the sensor",
    async (value) => {
      const fixture = await mount({ type: "dynamic" });
      const section = fixture.root.querySelector(".electricity-prices")!;
      await click(section, "Bearbeiten");
      await fill(section, '[name="dynamic_feed"]', value);
      await click(section, "Übernehmen");
      expect(writes(fixture)).toHaveLength(0);
      expect(section.querySelector('[role="alert"]')?.textContent).toContain(
        "Bitte die Einspeisevergütung als Zahl von 0 bis 200 ct/kWh",
      );
      const feed = section.querySelector<HTMLInputElement>(
        '[name="dynamic_feed"]',
      )!;
      expect(feed.value).toBe(value);
      expect(document.activeElement).toBe(feed);
      expect(
        section.querySelector<HTMLSelectElement>(
          '[name="dynamic_price_sensor"]',
        )?.value,
      ).toBe("sensor.market_price");
    },
  );
  it.each(
    ["de", "en"].flatMap((language) =>
      [
        [
          "price_sensor_not_configured",
          "price_sensor",
          "Strompreis-Sensor",
          "electricity price sensor",
        ],
        ["price_sensor_missing", "price_sensor", "nicht gefunden", "not found"],
        ["price_unit_unsupported", "price_unit", "Einheit", "unit"],
        [
          "pv_sensor_missing",
          "pv_sensor",
          "PV-Prognose-Sensor",
          "PV forecast sensor",
        ],
        [
          "invalid_price_attribute",
          "price_attribute",
          "Attributnamen",
          "attribute name",
        ],
        [
          "invalid_feed_in_price",
          "feed",
          "Einspeisevergütung",
          "feed-in remuneration",
        ],
        ["invalid_pv_factor", "pv_factor", "PV-Anteil", "PV percentage"],
      ].map(([code, field, german, english]) => [
        language,
        code,
        field,
        language === "de" ? german : english,
      ]),
    ),
  )(
    "focuses the field behind %s error %s and preserves the draft",
    async (language, code, field, expected) => {
      const fixture = await mount({ type: "dynamic", language });
      const section = fixture.root.querySelector(".electricity-prices")!;
      await click(section, language === "de" ? "Bearbeiten" : "Edit");
      await fill(section, '[name="dynamic_feed"]', "9,25");
      fixture.callWS.mockRejectedValueOnce({ code });
      await click(section, language === "de" ? "Übernehmen" : "Apply");
      const input = section.querySelector(`[name="dynamic_${field}"]`)!;
      expect(input.getAttribute("aria-invalid")).toBe("true");
      expect(document.activeElement).toBe(input);
      const alert = section.querySelector('[role="alert"]')!;
      expect(alert.textContent).toContain(expected);
      expect(input.getAttribute("aria-describedby")).toBe(alert.id);
      if (input.closest("details"))
        expect(input.closest("details")?.open).toBe(true);
      expect(
        section.querySelector<HTMLInputElement>('[name="dynamic_feed"]')?.value,
      ).toBe("9,25");
      expect(
        section.querySelector<HTMLSelectElement>(
          '[name="dynamic_price_sensor"]',
        )?.value,
      ).toBe("sensor.market_price");
    },
  );
  it.each(["conflict", "invalid_tariff", "forbidden"])(
    "keeps a dynamic draft on %s",
    async (code) => {
      const fixture = await mount({ type: "dynamic" });
      const section = fixture.root.querySelector(".electricity-prices")!;
      await click(section, "Bearbeiten");
      await fill(section, '[name="dynamic_feed"]', "9,25");
      fixture.callWS.mockRejectedValueOnce({ code });
      await click(section, "Übernehmen");
      expect(
        section.querySelector<HTMLInputElement>('[name="dynamic_feed"]')?.value,
      ).toBe("9,25");
      expect(fixture.root.querySelector('[role="alert"]')).not.toBeNull();
    },
  );
  // REQ-VUE-ELECTRICITY-TARIFF / #244: a server guard never discards the price draft.
  it.each([
    ["time_of_use", "de"],
    ["time_of_use", "en"],
    ["dynamic", "de"],
    ["dynamic", "en"],
  ])(
    "explains the required PV start source and preserves the %s draft in %s",
    async (type, language) => {
      const fixture = await mount({ type, language });
      const english = language === "en";
      const profile =
        type === "dynamic"
          ? fixture.stored.profiles!.dynamic
          : fixture.stored.profiles!.time_of_use;
      profile.pv_sensor = "sensor.market_price";
      await fixture.update("bridge_charge_enabled", "on");
      const section = fixture.root.querySelector(
        type === "dynamic" ? ".electricity-prices" : ".tariff-plan",
      )!;
      await click(section, english ? "Edit" : "Bearbeiten");
      const field =
        type === "dynamic" ? '[name="dynamic_feed"]' : '[name="base_price"]';
      await fill(section, field, english ? "9.25" : "9,25");
      const source = section.querySelectorAll<HTMLSelectElement>(
        ".sensor-picker select",
      )[type === "dynamic" ? 1 : 0]!;
      expect(source.value).toBe("sensor.market_price");
      if (type === "time_of_use")
        expect(source.closest("label")?.textContent).toContain(
          english ? "(required)" : "(erforderlich)",
        );
      source.value = "";
      source.dispatchEvent(new Event("change", { bubbles: true }));
      await flush();
      fixture.callWS.mockRejectedValueOnce({
        code: "bridge_pv_start_required",
      });
      await click(section, english ? "Apply" : "Übernehmen");
      expect(
        fixture.root.querySelector('[role="alert"]')?.textContent,
      ).toContain(
        english
          ? "Choose a source or turn off this charging plan first."
          : "Wähle eine Quelle oder schalte diese Ladeplanung zuerst aus.",
      );
      expect(section.querySelector<HTMLInputElement>(field)?.value).toBe(
        english ? "9.25" : "9,25",
      );
      expect(source.value).toBe("");
      expect(writes(fixture)).toHaveLength(1);
      expect(writes(fixture)[0]?.[0].profile).toMatchObject({
        pv_sensor: null,
      });
      expect(profile.pv_sensor).toBe("sensor.market_price");
      expect(fixture.callService).not.toHaveBeenCalled();
      source.value = "sensor.market_price";
      source.dispatchEvent(new Event("change", { bubbles: true }));
      await flush();
      await click(section, english ? "Apply" : "Übernehmen");
      expect(section.querySelector("form")).toBeNull();
      expect(writes(fixture)[1]?.[0].profile).toMatchObject({
        pv_sensor: "sensor.market_price",
      });
    },
  );
  it("blocks tariff writes for readers and while disconnected", async () => {
    const reader = await mount({ readonly: true });
    expect(button(reader.root, "Tarif wechseln").disabled).toBe(true);
    const fixture = await mount({ type: "dynamic" });
    await click(
      fixture.root.querySelector(".electricity-prices")!,
      "Bearbeiten",
    );
    await fixture.disconnect();
    expect(button(fixture.root, "Übernehmen").disabled).toBe(true);
    expect(writes(fixture)).toHaveLength(0);
  });
  it("separates global SOC and TOU target/minimum, then collapses charging settings", async () => {
    const fixture = await mountCharging();
    const section = fixture.root.querySelector(".electricity-charging")!;
    await click(section, "Bearbeiten");
    expect(section.textContent).toContain("Gesamtgrenze (%)");
    expect(section.textContent).toContain("Netzladeziel (%)");
    expect(section.textContent).toContain("Ladestart");
    expect(section.textContent).toContain("Aktive Monate");
    await cancelCharging(section);
    expect(section.querySelector(".electricity-charging-editor")).toBeNull();
  });
  it.each(["fixed", "disabled"])(
    "displays a disabled all-low tariff choice when the active tariff is %s",
    async (type) => {
      const fixture = await mountCharging({ type });
      expect(button(fixture.root, "Alle Niedrigtarife").disabled).toBe(true);
      expect(
        fixture.root.querySelector(".electricity-charging-editor"),
      ).toBeNull();
      expect(writes(fixture)).toHaveLength(0);
    },
  );
  it.each(["de", "en"])(
    "guides charging choices with relevant fields and accurate effects in %s",
    async (language) => {
      const fixture = await mountCharging({ type: "dynamic", language });
      const section = fixture.root.querySelector(".electricity-charging")!;
      await click(section, language === "de" ? "Bearbeiten" : "Edit");
      const english = language === "en";
      expect(
        section.querySelector(".dynamic-charging-editor details"),
      ).toBeNull();
      expect(section.querySelectorAll("[data-strategy] small")).toHaveLength(5);
      expect(
        section.querySelector('[data-strategy="all_low_tariffs"]'),
      ).toBeNull();
      expect(section.querySelector(".rule-preview")?.textContent).toContain(
        english ? "Grid and solar" : "Netz und Solar",
      );
      expect(section.textContent).toContain(
        english ? "Maximum price for charging" : "Höchster Preis zum Laden",
      );
      expect(section.textContent).not.toContain(
        english ? "Maximum charging time" : "Maximale Ladezeit",
      );
      expect(
        section.querySelector(".dynamic-charging-settings details"),
      ).toBeNull();
      expect(
        section.querySelector(".dynamic-charging-editor")?.textContent,
      ).toContain(
        english
          ? "Preserve battery energy below"
          : "Speicher bei günstigem Strom schonen bis",
      );
      expect(
        section.querySelector(".dynamic-charging-neutral-summary"),
      ).toBeNull();
      await fixture.update("price_charge_strategy", "smart");
      expect(section.textContent).toContain(
        english
          ? "Maximum charging time per 24 hours"
          : "Maximale Ladezeit je 24 Stunden",
      );
      expect(section.textContent).not.toContain(
        english ? "Maximum price for charging" : "Höchster Preis zum Laden",
      );
      expect(
        section.querySelector(".dynamic-charging-summary")?.textContent,
      ).toContain("4 h");
      expect(
        section.querySelector(".dynamic-charging-summary")?.textContent,
      ).toContain("80 %");
      await fixture.update("price_charge_strategy", "relative");
      await fixture.update("price_charge_strategy", "off");
      expect(section.querySelector(".entity-control")).toBeNull();
      expect(fixture.callService).not.toHaveBeenCalled();
      expect(writes(fixture)).toHaveLength(0);
    },
  );
  it("shows an ineffective neutral threshold and preserves its value across methods", async () => {
    const fixture = await mountCharging({ type: "dynamic" });
    await fixture.update("price_charge_neutral_price", "-10");
    const section = fixture.root.querySelector(".electricity-charging")!;
    expect(
      section.querySelector(".dynamic-charging-neutral-summary")?.textContent,
    ).toContain("ohne Wirkung");
    await fixture.update("price_charge_strategy", "relative");
    expect(
      section.querySelector(".dynamic-charging-neutral-summary")?.textContent,
    ).toContain("-10 ct/kWh");
    expect(fixture.callService).not.toHaveBeenCalled();
  });
  it.each(["", " ", "unavailable", "invalid"])(
    "does not infer a neutral threshold from %s",
    async (state) => {
      const fixture = await mountCharging({ type: "dynamic" });
      await fixture.update("price_charge_neutral_price", state);
      const summary = fixture.root.querySelector(
        ".dynamic-charging-neutral-summary",
      )!;
      expect(summary.textContent).toContain("nicht verfügbar");
      expect(summary.textContent).not.toContain("ohne Wirkung");
      expect(summary.textContent).not.toContain("0 ct/kWh");
    },
  );
  it.each(["smart", "relative", "off"])(
    "sends %s through the existing select service only after applying the draft",
    async (method) => {
      const fixture = await mountCharging({ type: "dynamic" });
      const section = fixture.root.querySelector(".electricity-charging")!;
      await click(section, "Bearbeiten");
      let resolve!: () => void;
      fixture.callService.mockImplementationOnce(
        () =>
          new Promise<void>((done) => {
            resolve = done;
          }),
      );
      const choice = section.querySelector<HTMLButtonElement>(
        `[data-strategy="${method}"]`,
      )!;
      choice.click();
      await flush();
      expect(
        section
          .querySelector('[data-strategy="absolute"]')
          ?.getAttribute("aria-pressed"),
      ).toBe("false");
      expect(choice.getAttribute("aria-pressed")).toBe("true");
      expect(fixture.callService).not.toHaveBeenCalled();
      expect(
        section.querySelector(".dynamic-charging-summary")?.textContent,
      ).toContain("Preisgrenze");
      await applyCharging(section);

      expect(choice.disabled).toBe(true);
      expect(section.querySelector('[aria-busy="true"]')).not.toBeNull();
      expect(section.textContent).toContain("Ladeweise wird übernommen …");
      choice.click();
      expect(fixture.callService).toHaveBeenCalledTimes(1);
      expect(fixture.callService).toHaveBeenCalledWith(
        "select",
        "select_option",
        { option: method },
        { entity_id: "select.renamed_price_charge_strategy" },
        false,
      );
      resolve();
      await flush();
      expect(choice.getAttribute("aria-pressed")).toBe("false");
      await fixture.update("price_charge_strategy", method);
      expect(choice.getAttribute("aria-pressed")).toBe("true");
      expect(writes(fixture)).toHaveLength(0);
    },
  );
  it.each(["de", "en"])(
    "applies all changed dynamic numbers together from the header with cancellation below in %s",
    async (language) => {
      const fixture = await mountCharging({ type: "dynamic", language });
      await fixture.update("price_charge_strategy", "smart");
      const section = fixture.root.querySelector(".electricity-charging")!;
      await click(section, language === "de" ? "Bearbeiten" : "Edit");
      const controls = [...section.querySelectorAll(".entity-control")];
      expect(
        controls.every((control) => !control.querySelector("button")),
      ).toBe(true);
      for (const selector of [
        "header .editor-actions",
        ".electricity-actions",
      ]) {
        expect(
          [...section.querySelectorAll(`${selector} button`)].map((button) =>
            button.textContent?.trim(),
          ),
        ).toEqual(
          language === "de"
            ? ["Regel übernehmen", "Abbrechen"]
            : ["Apply rule", "Cancel"],
        );
      }
      for (const [label, value] of [
        [language === "de" ? "Netz und Solar (%)" : "Grid and solar (%)", "85"],
        [
          language === "de"
            ? "Maximale Ladezeit je 24 Stunden"
            : "Maximum charging time per 24 hours",
          "3",
        ],
        [
          language === "de"
            ? "Speicher bei günstigem Strom schonen bis (ct/kWh)"
            : "Preserve battery energy below (ct/kWh)",
          "12.5",
        ],
      ]) {
        const control = controls.find(
          (control) => control.querySelector("label")?.textContent === label,
        )!;
        await fill(control, "input", value!);
      }
      expect(fixture.callService).not.toHaveBeenCalled();
      await applyCharging(section, language);
      expect(fixture.callService).toHaveBeenCalledExactlyOnceWith(
        "sax_power",
        "set_charging_settings",
        {
          device_id: "charging-preview-device",
          max_soc: 85,
          price_charge_hours: 3,
          price_charge_neutral_price: 12.5,
        },
        undefined,
        false,
      );
      expect(section.querySelector(".electricity-charging-editor")).toBeNull();
      expect(writes(fixture)).toHaveLength(0);
    },
  );
  it.each(["dynamic", "time_of_use"])(
    "uses the shared save when a %s number is submitted with Enter",
    async (type) => {
      const fixture = await mountCharging({ type });
      const section = fixture.root.querySelector(".electricity-charging")!;
      await click(section, "Bearbeiten");
      const form = [...section.querySelectorAll(".entity-control")].find(
        (form) =>
          form.querySelector("label")?.textContent ===
          (type === "dynamic" ? "Netz und Solar (%)" : "Netzladeziel (%)"),
      )!;
      const value = type === "dynamic" ? "85" : "75";
      await fill(form, "input", value);
      form.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );
      await flush();
      expect(fixture.callService).toHaveBeenCalledExactlyOnceWith(
        "sax_power",
        "set_charging_settings",
        {
          device_id: "charging-preview-device",
          [type === "dynamic" ? "max_soc" : "timed_charge_max_soc"]:
            Number(value),
        },
        undefined,
        false,
      );
      expect(section.querySelector(".electricity-charging-editor")).toBeNull();
    },
  );
  it("saves only the visible dynamic method fields and retains the other method's draft", async () => {
    const fixture = await mountCharging({ type: "dynamic" });
    const section = fixture.root.querySelector(".electricity-charging")!;
    await click(section, "Bearbeiten");
    const find = (label: string) =>
      [...section.querySelectorAll(".entity-control")].find(
        (form) => form.querySelector("label")?.textContent === label,
      )!;
    await fill(find("Höchster Preis zum Laden (ct/kWh)"), "input", "12.5");
    await fixture.update("price_charge_strategy", "smart");
    await fill(find("Maximale Ladezeit je 24 Stunden"), "input", "3");
    await applyCharging(section);
    expect(fixture.callService).toHaveBeenCalledExactlyOnceWith(
      "sax_power",
      "set_charging_settings",
      {
        device_id: "charging-preview-device",
        price_charge_hours: 3,
      },
      undefined,
      false,
    );
    await click(section, "Bearbeiten");
    await fixture.update("price_charge_strategy", "absolute");
    expect(
      find("Höchster Preis zum Laden (ct/kWh)").querySelector<HTMLInputElement>(
        "input",
      )?.value,
    ).toBe("12.5");
  });
  it.each(["dynamic", "time_of_use"])(
    "does not write unchanged visible values and closes %s settings",
    async (type) => {
      const fixture = await mountCharging({ type });
      const section = fixture.root.querySelector(".electricity-charging")!;
      await click(section, "Bearbeiten");
      await applyCharging(section);
      expect(fixture.callService).not.toHaveBeenCalled();
      expect(section.querySelector(".electricity-charging-editor")).toBeNull();
    },
  );
  it.each(["dynamic", "time_of_use"])(
    "keeps %s settings open with every draft and confirmed value after a batch failure",
    async (type) => {
      const fixture = await mountCharging({ type });
      const section = fixture.root.querySelector(".electricity-charging")!;
      await click(section, "Bearbeiten");
      const controls = [...section.querySelectorAll(".entity-control")].filter(
        (control) => control.querySelector('input[type="number"]'),
      );
      const before = controls.map(
        (control) =>
          control.querySelector(".entity-control__value")?.textContent,
      );
      const drafts =
        type === "dynamic" ? ["85", "12.5", "20"] : ["25", "75", "90"];
      for (const [index, control] of controls.entries())
        await fill(control, "input", drafts[index]!);
      fixture.callService.mockRejectedValueOnce(new Error("offline"));
      await applyCharging(section);
      expect(
        section.querySelector(".electricity-charging-editor"),
      ).not.toBeNull();
      expect(
        controls.map(
          (control) => control.querySelector<HTMLInputElement>("input")?.value,
        ),
      ).toEqual(drafts);
      expect(
        controls.map(
          (control) =>
            control.querySelector(".entity-control__value")?.textContent,
        ),
      ).toEqual(before);
      expect(section.querySelector('[role="alert"]')?.textContent).toContain(
        "fehlgeschlagen",
      );
      expect(fixture.callService).toHaveBeenCalledTimes(1);
    },
  );
  it.each([
    ["dynamic", "strategy"],
    ["dynamic", "number"],
    ["time_of_use", "number"],
  ])(
    "keeps pending changes and late failures visible and prevents cancelling %s %s numbers",
    async (type, control) => {
      const fixture = await mountCharging({ type });
      const section = fixture.root.querySelector(".electricity-charging")!;
      await click(section, "Bearbeiten");
      let reject!: (cause: unknown) => void;
      fixture.callService.mockImplementationOnce(
        () =>
          new Promise<void>((_, fail) => {
            reject = fail;
          }),
      );
      if (control === "strategy") {
        section
          .querySelector<HTMLButtonElement>('[data-strategy="relative"]')!
          .click();
        await flush();
        expect(fixture.callService).not.toHaveBeenCalled();
        await applyCharging(section);
      } else {
        const form = [...section.querySelectorAll(".entity-control")].find(
          (form) =>
            form.querySelector("label")?.textContent ===
            (type === "dynamic" ? "Netz und Solar (%)" : "Netzladeziel (%)"),
        )!;
        await fill(form, "input", type === "time_of_use" ? "75" : "85");
        await applyCharging(section);
      }
      await cancelCharging(section);
      expect(
        section.querySelector(".electricity-charging-editor") === null,
      ).toBe(false);
      expect(
        section.querySelector(
          '.dynamic-charging-settings [role="status"], .tou-charging-settings [role="status"], .electricity-charging-feedback [role="status"]',
        )?.textContent,
      ).toContain(
        control === "strategy"
          ? "Ladeweise wird übernommen"
          : "Änderung wird an Home Assistant gesendet",
      );
      reject(new Error("Service failed"));
      await flush();
      expect(
        section.querySelector(
          '.dynamic-charging-settings [role="status"], .tou-charging-settings [role="status"], .electricity-charging-feedback [role="status"]',
        ),
      ).toBeNull();
      expect(section.querySelector('[role="alert"]')?.textContent).toContain(
        "fehlgeschlagen",
      );
      if (control === "strategy")
        expect(
          section.querySelector(".dynamic-charging-summary")?.textContent,
        ).toContain("Preisgrenze");
      expect(fixture.callService).toHaveBeenCalledTimes(1);
    },
  );
  it.each(["de", "en"])(
    "explains the required solar forecast quantity and date in %s",
    async (language) => {
      const fixture = await mount({ type: "dynamic", language });
      const section = fixture.root.querySelector(".electricity-prices")!;
      await click(section, language === "de" ? "Bearbeiten" : "Edit");
      expect(section.textContent).toContain(
        language === "de"
          ? "PV-Gesamtertrag für morgen als Energie in kWh oder Wh"
          : "total solar energy forecast for tomorrow in kWh or Wh",
      );
      expect(section.textContent).toContain(
        language === "de"
          ? "keine aktuelle Leistung und keinen heutigen Restertrag"
          : "not current power or today's remaining production",
      );
    },
  );
  it("keeps custom price settings visible as a summary and preserves them when saving basic fields", async () => {
    const fixture = await mount({ type: "dynamic" });
    fixture.stored.profiles!.dynamic.price_attribute = "raw_today";
    const section = fixture.root.querySelector(".electricity-prices")!;
    await click(section, "Bearbeiten");
    expect(
      section.querySelector<HTMLDetailsElement>(".electricity-price-advanced")
        ?.open,
    ).toBe(false);
    expect(
      section.querySelector(".electricity-additional-settings")?.textContent,
    ).toContain("raw_today");
    expect(
      section.querySelector(".electricity-additional-settings")?.textContent,
    ).toContain("70");
    await fill(section, '[name="dynamic_feed"]', "8.5");
    await click(section, "Übernehmen");
    expect(writes(fixture)[0]?.[0].profile).toMatchObject({
      price_attribute: "raw_today",
      price_unit: "ct_kwh",
      pv_factor: 70,
      feed_in_price_ct_kwh: 8.5,
    });
  });
  it.each(["readonly", "unavailable", "disconnected"])(
    "prevents changing the charging method when %s",
    async (state) => {
      const fixture = await mountCharging({
        type: "dynamic",
        readonly: state === "readonly",
      });
      if (state === "unavailable")
        await fixture.update("price_charge_strategy", "unavailable");
      if (state === "disconnected") await fixture.disconnect();
      await click(
        fixture.root.querySelector(".electricity-charging")!,
        "Bearbeiten",
      );
      expect(
        [
          ...fixture.root.querySelectorAll<HTMLButtonElement>(
            "[data-strategy]",
          ),
        ].every((choice) => choice.disabled),
      ).toBe(true);
      if (state !== "readonly")
        expect(
          fixture.root.querySelector('[data-strategy][aria-pressed="true"]'),
        ).toBeNull();
      expect(fixture.callService).not.toHaveBeenCalled();
    },
  );
  it("reports delayed automation changes immediately and preserves the confirmed switch on failure", async () => {
    const fixture = await mountCharging({ type: "dynamic" });
    let reject!: (cause: unknown) => void;
    fixture.callWS.mockImplementationOnce(
      () =>
        new Promise<TariffProfile>((_, fail) => {
          reject = fail;
        }),
    );
    const master = fixture.root.querySelector<HTMLInputElement>(
      ".electricity-master input",
    )!;
    master.click();
    await flush();
    expect(master.checked).toBe(false);
    expect(master.disabled).toBe(true);
    expect(master.closest("label")?.getAttribute("aria-busy")).toBe("true");
    expect(
      fixture.root.querySelector(".electricity-master-status")?.textContent,
    ).toContain("Einschalten wird übernommen …");
    master.click();
    expect(writes(fixture)).toHaveLength(1);
    reject({ code: "failed" });
    await flush();
    expect(master.checked).toBe(false);
    expect(master.disabled).toBe(false);
    expect(
      fixture.root.querySelector(".electricity-master-status")?.textContent,
    ).toBe("");
    expect(fixture.root.querySelector('[role="alert"]')?.textContent).toContain(
      "fehlgeschlagen",
    );
  });
});
describe("REQ-VUE-ELECTRICITY-TARIFF: activation feedback inside grid charging", () => {
  it.each([
    ["time_of_use", "failed"],
    ["time_of_use", "conflict"],
    ["dynamic", "failed"],
    ["dynamic", "conflict"],
  ])(
    "keeps delayed %s/%s feedback and recovery beside the confirmed switch",
    async (type, code) => {
      const fixture = await mountCharging({ type });
      let reject!: (cause: unknown) => void;
      fixture.callWS.mockImplementationOnce(
        () =>
          new Promise<TariffProfile>((_, fail) => {
            reject = fail;
          }),
      );
      const section = fixture.root.querySelector(".electricity-activation")!;
      const master = section.querySelector<HTMLInputElement>("input")!;
      master.click();
      await flush();
      expect(master.checked).toBe(false);
      expect(master.disabled).toBe(true);
      expect(section.querySelector("[role=status]")?.textContent).toContain(
        "Einschalten wird übernommen",
      );
      master.click();
      expect(writes(fixture)).toHaveLength(1);
      reject({ code });
      await flush();
      expect(master.checked).toBe(false);
      expect(master.disabled).toBe(false);
      const alert = section.querySelector<HTMLElement>("[role=alert]")!;
      expect(alert.textContent).toContain(
        code === "conflict" ? "inzwischen geändert" : "fehlgeschlagen",
      );
      expect(master.getAttribute("aria-describedby")).toContain(alert.id);
      expect(
        fixture.root.querySelector(".electricity-tariff-bar [role=alert]"),
      ).toBeNull();
      if (code === "conflict") {
        const reload = button(
          section,
          "Gespeicherte Einstellungen laden (Entwurf verwerfen)",
        );
        expect(reload).toBeTruthy();
        reload.click();
        await flush();
        expect(section.querySelector("[role=alert]")).toBeNull();
      }
    },
  );

  it.each(["readonly", "disconnected"])(
    "explains %s beside the unavailable activation switch",
    async (reason) => {
      const fixture = await mountCharging({ readonly: reason === "readonly" });
      if (reason === "disconnected") await fixture.disconnect();
      const section = fixture.root.querySelector(".electricity-activation")!;
      expect(section.querySelector<HTMLInputElement>("input")?.disabled).toBe(
        true,
      );
      expect(section.textContent).toContain(
        reason === "readonly" ? "Keine Berechtigung" : "Keine Verbindung",
      );
      expect(writes(fixture)).toHaveLength(0);
    },
  );
});
describe("REQ-VUE-ELECTRICITY-TARIFF: exact price steps and gaps", () => {
  it("draws separate paths across gaps and keeps negative prices below zero", () => {
    const chart = tariffChart(sampleSeries());
    expect(chart.path.match(/M/g)).toHaveLength(2);
    expect(chart.path).toContain(" V ");
    expect(chart.y(-2.5)).toBeGreaterThan(chart.y(0));
    expect(chart.ticks).toContain(0);
    expect(chart.ticks).toEqual([...chart.ticks].sort((a, b) => a - b));
    expect(chart.slots).toHaveLength(3);
  });
  it("distinguishes the repeated autumn hour only on a daylight-saving transition day", async () => {
    const root = document.createElement("div");
    document.body.append(root);
    const value = shallowRef<TariffPriceSeries>({
      ...sampleSeries(),
      start: "2026-10-25T00:00:00+02:00",
      end: "2026-10-26T00:00:00+01:00",
      slots: [
        {
          start: "2026-10-25T02:00:00+02:00",
          end: "2026-10-25T02:00:00+01:00",
          price_ct_kwh: 5,
        },
      ],
    });
    const app = createApp({
      render: () =>
        h(TariffPriceChart, {
          series: value.value,
          hass: { language: "de", states: {} },
        }),
    });
    apps.push(app);
    app.mount(root);
    await flush();
    expect(root.querySelector("table")?.textContent).toContain("02:00 GMT+2");
    expect(root.querySelector("table")?.textContent).toContain("02:00 GMT+1");
    root
      .querySelector("svg")
      ?.dispatchEvent(new KeyboardEvent("keydown", { key: "Home" }));
    await flush();
    expect(
      root.querySelector(".tariff-price-chart__detail")?.textContent,
    ).toContain("02:00 GMT+2–02:00 GMT+1");
    value.value = sampleSeries();
    await flush();
    expect(root.querySelector("table")?.textContent).not.toContain("GMT");
  });
  it("does not display invalid overlapping intervals", () => {
    const series = sampleSeries();
    series.slots[1]!.start = series.slots[0]!.start;
    expect(tariffChart(series).slots).toHaveLength(0);
  });
  it("uses actual 23-hour daylight-saving day bounds", () => {
    const series = {
      ...sampleSeries(),
      start: "2026-03-29T00:00:00+01:00",
      end: "2026-03-30T00:00:00+02:00",
      slots: [],
    };
    const chart = tariffChart(series, 320);
    expect(chart.end - chart.start).toBe(23 * 3600000);
    expect(chart.x(chart.start)).toBe(48);
    expect(chart.x(chart.end)).toBe(308);
  });
});

describe("REQ-VUE-ELECTRICITY-TARIFF: consistent dynamic setup", () => {
  it.each(["de", "en"])(
    "groups prices separately from charging and its activation (%s)",
    async (language) => {
      const fixture = await mount({ type: "dynamic", language });
      expect(
        fixture.root.querySelector(".electricity-prices h2")?.textContent,
      ).toBe(language === "de" ? "Preise & Zeiten" : "Prices & times");
      expect(
        fixture.root.querySelector<HTMLDetailsElement>(
          ".electricity-price-details",
        )?.open,
      ).toBe(false);
      expect(
        fixture.root.querySelector(
          ".electricity-price-details .electricity-days",
        ),
      ).not.toBeNull();
      expect(fixture.root.querySelector(".electricity-master")).toBeNull();
      await fixture.showCharging();
      expect(
        fixture.root.querySelectorAll(".electricity-master input"),
      ).toHaveLength(1);
      expect(fixture.root.querySelector(".electricity-price-card")).toBeNull();
      expect(
        fixture.root.querySelector(".electricity-activation h2")?.textContent,
      ).toBe(language === "de" ? "Netzladung" : "Grid charging");
      expect(
        fixture.root.querySelector(".electricity-activation")?.textContent,
      ).toContain(
        language === "de"
          ? "Automatische Netzladung ist ausgeschaltet."
          : "Automatic grid charging is off.",
      );
      await click(
        fixture.root.querySelector(".electricity-charging")!,
        language === "de" ? "Bearbeiten" : "Edit",
      );
      expect(
        [
          ...fixture.root.querySelectorAll(".dynamic-charging-settings h3"),
        ].every((heading) => !/^\d\./.test(heading.textContent ?? "")),
      ).toBe(true);
      expect(writes(fixture)).toHaveLength(0);
      expect(fixture.callService).not.toHaveBeenCalled();
    },
  );

  it("shows only PV energy accounted for by the backend plan with its matching dynamic source", async () => {
    const fixture = await mountCharging({ type: "dynamic", enabled: true });
    await fixture.update("price_charge_status_text", "Warten auf Preisabfall");
    fixture.stored.profiles!.dynamic.pv_sensor = "sensor.tomorrow_solar";
    await fixture.dashboard.loadTariff();
    const id = fixture.dashboard.entity("sensor", "price_charge_status_text")!
      .metadata.entity_id;
    const setPlan = async (source: unknown, value: unknown) => {
      fixture.hass.value = {
        ...fixture.hass.value,
        states: {
          ...fixture.hass.value.states,
          [id]: {
            ...fixture.hass.value.states[id]!,
            attributes: { pv_prognose_sensor: source, pv_prognose_kwh: value },
          },
        },
      };
      await flush();
    };
    expect(
      fixture.root.querySelector(".electricity-plan")?.textContent,
    ).not.toContain("24,3");
    await setPlan("sensor.tomorrow_solar", 6.75);
    expect(
      fixture.root.querySelector(".electricity-planned-pv")?.textContent,
    ).toContain("6,8 kWh");
    for (const [source, value] of [
      ["sensor.grid_serving_source", 24.3],
      ["sensor.tomorrow_solar", null],
      ["sensor.tomorrow_solar", -1],
      ["sensor.tomorrow_solar", "NaN"],
    ]) {
      await setPlan(source, value);
      expect(fixture.root.querySelector(".electricity-planned-pv")).toBeNull();
    }
    await setPlan("sensor.tomorrow_solar", 0);
    expect(
      fixture.root.querySelector(".electricity-planned-pv")?.textContent,
    ).toContain("0,0 kWh");
    fixture.stored.automation_enabled = false;
    await fixture.dashboard.loadTariff();
    await flush();
    expect(fixture.root.querySelector(".electricity-planned-pv")).toBeNull();
    expect(
      fixture.root.querySelector(".electricity-plan")?.textContent,
    ).toContain("Automatische Netzladung ist ausgeschaltet.");
    await fixture.disconnect();
    expect(fixture.root.querySelector(".electricity-planned-pv")).toBeNull();
  });
});

describe("PV forecast content inside the always-visible charging plan", () => {
  for (const type of ["time_of_use", "dynamic"] as const) {
    for (const language of ["de", "en"]) {
      it(`${type} distinguishes a pending yield from an error and preserves numbers in ${language}`, async () => {
        const fixture = await mountCharging({ type, language });
        fixture.stored.profiles![type].pv_sensor = "sensor.pv_forecast";
        await fixture.dashboard.loadTariff();
        const summary = () =>
          fixture.root.querySelector(".electricity-pv-summary dd")!.textContent;
        expect(
          fixture.root.querySelector(".electricity-pv-summary dt")!.textContent,
        ).toBe(
          language === "de" ? "PV-Ertragsprognose" : "Solar yield forecast",
        );
        const waiting =
          language === "de"
            ? "Warte auf Ertragswert …"
            : "Waiting for yield data …";
        const failure =
          language === "de"
            ? "Ertragswert derzeit nicht abrufbar"
            : "Yield data currently unavailable";
        await fixture.update("charging_pv_forecast", "unknown", {
          reading_status: "waiting",
        });
        expect(summary()).toBe(waiting);
        await fixture.update("charging_pv_forecast", "unknown", {
          reading_status: "error",
        });
        expect(summary()).toBe(failure);
        fixture.stored.profiles![type].pv_sensor = "sensor.new_plant";
        await fixture.dashboard.loadTariff();
        expect(summary()).toBe(waiting);
        await fixture.update("charging_pv_forecast", "0", {
          source_entity_id: "sensor.new_plant",
          reading_status: "available",
        });
        expect(summary()).toBe("0 kWh");
        await fixture.update("charging_pv_forecast", "14.8");
        expect(summary()).toBe(language === "de" ? "14,8 kWh" : "14.8 kWh");
        await fixture.disconnect();
        expect(summary()).toBe(failure);
        await fixture.reconnect();
        expect(summary()).toBe(language === "de" ? "14,8 kWh" : "14.8 kWh");
        expect(fixture.callService).not.toHaveBeenCalled();
        expect(writes(fixture)).toHaveLength(0);
      });

      it(`${type} shows the cached value and unit in ${language}, including zero and HA updates`, async () => {
        const fixture = await mountCharging({ type, language });
        expect(
          fixture.root.querySelector("section.electricity-plan"),
        ).not.toBeNull();
        expect(
          fixture.root.querySelector(".electricity-plan")?.closest("details"),
        ).toBeNull();
        expect(
          fixture.root.querySelector(".electricity-plan > summary"),
        ).toBeNull();
        fixture.stored.profiles![type].pv_sensor = "sensor.pv_forecast";
        fixture.hass.value = {
          ...fixture.hass.value,
          states: {
            ...fixture.hass.value.states,
            "sensor.pv_forecast": {
              entity_id: "sensor.pv_forecast",
              state: "unavailable",
              attributes: {
                friendly_name: "PV-Ertragsprognose Prognose heute",
                unit_of_measurement: "kWh",
              },
            },
          },
        };
        await fixture.dashboard.loadTariff();
        await flush();
        expect(
          fixture.root.querySelectorAll(".electricity-pv-summary"),
        ).toHaveLength(1);
        const summary = () =>
          fixture.root.querySelector(
            ".electricity-rules > .electricity-pv-summary dd",
          )!.textContent;
        expect(summary()).toBe(language === "de" ? "12,4 kWh" : "12.4 kWh");
        expect(summary()).not.toContain("PV-Ertragsprognose");
        await fixture.update("charging_pv_forecast", "0");
        expect(summary()).toBe("0 kWh");
        await fixture.update("charging_pv_forecast", "14.8");
        expect(summary()).toBe(language === "de" ? "14,8 kWh" : "14.8 kWh");
        await fixture.rename(
          "charging_pv_forecast",
          "sensor.renamed_pv_reading",
          "9.1",
        );
        expect(summary()).toBe(language === "de" ? "9,1 kWh" : "9.1 kWh");
        expect(fixture.callService).not.toHaveBeenCalled();
      });
    }
  }

  it("does not show a previous source's value and distinguishes an unconfigured source", async () => {
    const fixture = await mountCharging();
    const summary = () =>
      fixture.root.querySelector(".electricity-pv-summary dd")!.textContent;
    expect(summary()).toBe("Nicht eingerichtet");
    fixture.stored.profiles!.time_of_use.pv_sensor = "sensor.pv_forecast";
    await fixture.dashboard.loadTariff();
    await fixture.update("charging_pv_forecast", "unavailable");
    expect(summary()).toBe("Warte auf Ertragswert …");
    await fixture.update("charging_pv_forecast", "12.4");
    expect(summary()).toBe("12,4 kWh");
    fixture.stored.profiles!.time_of_use.pv_sensor = "sensor.another_plant";
    await fixture.dashboard.loadTariff();
    await flush();
    expect(summary()).toBe("Warte auf Ertragswert …");
  });
});
