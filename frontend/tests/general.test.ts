import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createApp, h, nextTick, provide, shallowRef, type App } from "vue";
import GeneralView from "../src/views/GeneralView.vue";
import { SAX_DASHBOARD_KEY, useSaxDashboard } from "../src/ha";
import type {
  DashboardEntityMetadata,
  DashboardMetadata,
  EntityDomain,
  HassConnection,
  HassEntity,
  HomeAssistant,
} from "../src/types";

const applications: App[] = [];
const dialogMethods = {
  showModal: Object.getOwnPropertyDescriptor(
    HTMLDialogElement.prototype,
    "showModal",
  ),
  close: Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, "close"),
};
const entities: readonly (readonly [EntityDomain, string])[] = [
  ["sensor", "soc"],
  ["sensor", "storage_max_cell_temp"],
  ["switch", "storage_switch"],
  ["number", "max_soc"],
  ["sensor", "charge_power"],
  ["sensor", "discharge_power"],
  ["sensor", "smartmeter_power"],
  ["sensor", "battery_capacity"],
  ["sensor", "energy_charged"],
  ["sensor", "energy_discharged"],
  ["sensor", "battery_cycles"],
  ["sensor", "sun_version_master"],
  ["sensor", "sun_version_gateway"],
  ["sensor", "sun_serial_number"],
  ["sensor", "storage_event_text"],
  ["sensor", "ic_control_mode_text"],
  ["binary_sensor", "cell_calibration_active"],
  ["sensor", "next_cell_calibration"],
];
const names: Record<string, string> = {
  soc: "Ladezustand",
  storage_max_cell_temp: "Max. Zelltemperatur",
  storage_switch: "Speicher",
  max_soc: "Max. Ladezustand",
  charge_power: "Ladeleistung",
  discharge_power: "Entladeleistung",
  smartmeter_power: "Netzleistung",
  battery_capacity: "Speicherkapazität",
  energy_charged: "Energie geladen",
  energy_discharged: "Energie entladen",
  battery_cycles: "Ladezyklen",
  sun_version_master: "Firmware Master",
  sun_version_gateway: "Firmware Gateway",
  sun_serial_number: "Seriennummer",
  storage_event_text: "Speicherereignis",
  ic_control_mode_text: "Steuermodus",
  cell_calibration_active: "Zellkalibrierung aktiv",
  next_cell_calibration: "Nächste Zellkalibrierung",
};

async function flush(): Promise<void> {
  await Promise.resolve();
  await nextTick();
  await nextTick();
}

async function mount(
  options: {
    keys?: string[];
    language?: string;
    deferMetadata?: boolean;
    values?: Record<string, string>;
  } = {},
) {
  const selected = entities.filter(
    ([, key]) => !options.keys || options.keys.includes(key),
  );
  const metadata = selected.map(([domain, key]): DashboardEntityMetadata => ({
    domain,
    key,
    entity_id: `${domain}.renamed_${key}`,
    name: names[key],
    states: {},
    can_control: domain === "switch" || domain === "number",
  }));
  const states: Record<string, HassEntity> = Object.fromEntries(
    metadata.map((item) => {
      const attributes =
        item.key === "soc" || item.key === "max_soc"
          ? { unit_of_measurement: "%", min: 0, max: 100, step: 1 }
          : item.key === "storage_max_cell_temp"
            ? { unit_of_measurement: "°C" }
            : item.key === "battery_capacity"
              ? { unit_of_measurement: "Wh" }
              : item.key.includes("power")
                ? { unit_of_measurement: "W" }
                : item.key.startsWith("energy_")
                  ? { unit_of_measurement: "kWh" }
                  : item.key === "next_cell_calibration"
                    ? { device_class: "date" }
                    : {};
      return [
        item.entity_id,
        {
          entity_id: item.entity_id,
          state:
            options.values?.[item.key] ??
            (item.domain === "switch"
              ? "on"
              : item.domain === "binary_sensor"
                ? "off"
                : item.key === "next_cell_calibration"
                  ? "2026-09-14"
                  : "42"),
          attributes,
        },
      ];
    }),
  );
  let emitMetadata: (data: DashboardMetadata) => void = () => {};
  let connected = true;
  const listeners = new Map<string, Set<() => void>>();
  const connection: HassConnection = {
    get connected() {
      return connected;
    },
    async subscribeMessage<T>(callback: (message: T) => void) {
      emitMetadata = (data) => callback(data as T);
      if (!options.deferMetadata) emitMetadata({ entities: metadata });
      return () => {};
    },
    addEventListener(event, callback) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event)!.add(callback);
    },
    removeEventListener(event, callback) {
      listeners.get(event)?.delete(callback);
    },
  };
  const callService = vi
    .fn<NonNullable<HomeAssistant["callService"]>>()
    .mockResolvedValue(undefined);
  const hass = shallowRef<HomeAssistant>({
    language: options.language ?? "de",
    connection,
    states,
    callService,
    config: { time_zone: "Europe/Berlin" },
    locale: { time_format: "twenty_four" },
  });
  const root = document.createElement("div");
  document.body.append(root);
  const app = createApp({
    setup() {
      provide(
        SAX_DASHBOARD_KEY,
        useSaxDashboard(
          () => hass.value,
          () => "entry-1",
        ),
      );
      return () => h(GeneralView, { hass: hass.value, entryId: "entry-1" });
    },
  });
  applications.push(app);
  app.mount(root);
  await flush();
  return {
    root,
    hass,
    callService,
    metadata,
    async disconnect() {
      connected = false;
      for (const callback of listeners.get("disconnected") ?? []) callback();
      await flush();
    },
    async emit(items = metadata, energy?: DashboardMetadata["energy_flow"]) {
      emitMetadata({ entities: items, energy_flow: energy });
      await flush();
    },
    async update(key: string, value: string, unit?: string) {
      const entityId = metadata.find((item) => item.key === key)!.entity_id;
      const state = hass.value.states[entityId];
      hass.value = {
        ...hass.value,
        states: {
          ...hass.value.states,
          [entityId]: {
            ...state,
            state: value,
            attributes:
              unit === undefined
                ? state.attributes
                : { ...state.attributes, unit_of_measurement: unit },
          },
        },
      };
      await flush();
    },
  };
}

beforeEach(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.open = true;
      },
    },
    close: {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.open = false;
        this.dispatchEvent(new Event("close"));
      },
    },
  });
});

function switchInput(root: HTMLElement): HTMLInputElement {
  return root.querySelector<HTMLInputElement>('input[role="switch"]')!;
}

async function requestSwitch(root: HTMLElement): Promise<HTMLDialogElement> {
  const input = switchInput(root);
  input.checked = !input.checked;
  input.dispatchEvent(new Event("change", { bubbles: true }));
  await flush();
  const dialog = root.querySelector<HTMLDialogElement>(
    "dialog.entity-control__confirmation[open]",
  );
  expect(dialog).not.toBeNull();
  return dialog!;
}

function dialogButton(
  dialog: HTMLDialogElement,
  label: string,
): HTMLButtonElement {
  const button = [...dialog.querySelectorAll("button")].find(
    (item) => item.textContent?.trim() === label,
  );
  expect(button).toBeDefined();
  return button!;
}

afterEach(() => {
  for (const app of applications.splice(0)) app.unmount();
  document.body.replaceChildren();
  for (const [name, descriptor] of Object.entries(dialogMethods)) {
    if (descriptor)
      Object.defineProperty(HTMLDialogElement.prototype, name, descriptor);
    else Reflect.deleteProperty(HTMLDialogElement.prototype, name);
  }
});

describe("REQ-VUE-GENERAL: general dashboard view", () => {
  it("renders all general entities with capacity first and storage last in Device", async () => {
    const { root, callService } = await mount();
    expect(
      [
        ...root.querySelectorAll(
          ".storage-soc summary > span, .entity-control__name, .entity-value__name",
        ),
      ].map((item) => item.textContent),
    ).toEqual(
      [
        "soc",
        "max_soc",
        "battery_capacity",
        "energy_charged",
        "energy_discharged",
        "battery_cycles",
        "cell_calibration_active",
        "next_cell_calibration",
        "sun_serial_number",
        "sun_version_master",
        "sun_version_gateway",
        "storage_event_text",
        "ic_control_mode_text",
        "storage_switch",
      ].map((key) => names[key]),
    );
    expect(
      [...root.querySelectorAll(".general-view__card h2")].map(
        (item) => item.textContent,
      ),
    ).toEqual(["Speicher und Energie", "System und Betrieb"]);
    const device = root.querySelector(".device-grid")!;
    expect(device.querySelector(".entity-gauge")).toBeNull();
    const deviceRows = [
      ...device.querySelectorAll(".entity-control__name, .entity-value__name"),
    ].map((item) => item.textContent);
    expect(deviceRows.slice(0, 4)).toEqual([
      "Speicherkapazität",
      "Energie geladen",
      "Energie entladen",
      "Ladezyklen",
    ]);
    expect(deviceRows.at(-1)).toBe("Speicher");
    expect(root.querySelector(".energy-grid")?.textContent).toContain(
      "Netzbezug42 W",
    );
    expect(root.textContent).toContain("Steuermodus");
    expect(root.querySelectorAll("input")).toHaveLength(2);
    expect(callService).not.toHaveBeenCalled();
  });

  it("keeps live summaries readable before opening the controls and handles power direction", async () => {
    const { root, update, callService } = await mount({
      values: {
        soc: "63.5",
        max_soc: "80",
        charge_power: "1820",
        discharge_power: "0",
        smartmeter_power: "-420",
      },
    });
    expect(root.querySelector(".storage-level")?.textContent).toBe("63,5 %");
    expect(root.querySelector(".storage-flow")?.textContent).toBe(
      "Lädt mit 1,82 kW",
    );
    expect(root.querySelector(".energy-grid")?.textContent).toContain(
      "Einspeisung420 W",
    );
    expect(
      root.querySelector<HTMLDetailsElement>(".device-details")?.open,
    ).toBe(false);
    expect(root.querySelector<HTMLDetailsElement>(".storage-limit")?.open).toBe(
      false,
    );
    expect(root.querySelector(".storage-limit summary")?.textContent).toContain(
      "80 %",
    );
    await update("max_soc", "90");
    expect(root.querySelector(".storage-limit summary")?.textContent).toContain(
      "90 %",
    );
    await update("smartmeter_power", "1600");
    expect(root.querySelector(".energy-grid")?.textContent).toContain(
      "Netzbezug1,60 kW",
    );
    await update("smartmeter_power", "-0.003", "kW");
    expect(root.querySelector(".energy-grid")?.textContent).toContain(
      "Einspeisung3 W",
    );
    await update("charge_power", "0");
    await update("discharge_power", "780");
    expect(root.querySelector(".storage-flow")?.textContent).toBe(
      "Entlädt mit 780 W",
    );
    await update("soc", "19");
    expect(root.querySelector(".battery-level--low")).not.toBeNull();
    await update("soc", "20");
    expect(root.querySelector(".battery-level--medium")).not.toBeNull();
    await update("soc", "unavailable");
    expect(root.querySelector(".battery-level")).toBeNull();
    expect(root.querySelector(".storage-level")?.textContent).toBe(
      "Nicht verfügbar",
    );
    await update("smartmeter_power", "unknown");
    expect(root.querySelector(".energy-grid")?.textContent).toContain(
      "NetzleistungUnbekannt",
    );
    expect(callService).not.toHaveBeenCalled();
  });

  it("reads a stable image name across mounts, sensor outages and language changes", async () => {
    const key = "sax_power.battery_style.entry-1";
    localStorage.setItem(key, "future-variant");
    try {
      const { root, update, callService } = await mount();
      const image = () =>
        root.querySelector(".battery-level")?.getAttribute("data-variant");
      const button = () =>
        root.querySelector<HTMLButtonElement>(".battery-cycle")!;
      expect(image()).toBe("ring");
      expect(localStorage.getItem(key)).toBe("future-variant");
      for (const variant of ["glass", "segments", "ring"]) {
        button().click();
        await flush();
        expect(image()).toBe(variant);
        expect(localStorage.getItem(key)).toBe(variant);
        await update("soc", "unavailable");
        expect(root.querySelector(".battery-cycle")).toBeNull();
        await update("soc", "75");
        expect(image()).toBe(variant);
        const remounted = await mount({ language: "en-GB" });
        expect(
          remounted.root
            .querySelector(".battery-level")
            ?.getAttribute("data-variant"),
        ).toBe(variant);
        expect(remounted.callService).not.toHaveBeenCalled();
      }
      expect(callService).not.toHaveBeenCalled();
    } finally {
      localStorage.removeItem(key);
    }
  });

  it("renders real fill levels and the same color thresholds in each illustration", async () => {
    const { root, update } = await mount({ keys: ["soc"] });
    const key = "sax_power.battery_style.entry-1";
    try {
      for (const variant of ["ring", "glass", "segments"]) {
        const image = root.querySelector<SVGElement>(".battery-level")!;
        expect(image.dataset.variant).toBe(variant);
        for (const value of [0, 19.9, 20, 49.9, 50, 100]) {
          await update("soc", String(value));
          expect(image.classList.contains("battery-level--low")).toBe(
            value < 20,
          );
          expect(image.classList.contains("battery-level--medium")).toBe(
            value >= 20 && value < 50,
          );
          expect(image.querySelector(".battery-display")?.textContent).toBe(
            String(value).replace(".", ","),
          );
          if (variant === "ring")
            expect(
              image
                .querySelector("g[stroke-dasharray]")
                ?.getAttribute("stroke-dasharray"),
            ).toBe(value === 0 ? undefined : `${value} 100`);
          else if (variant === "glass")
            expect(
              image
                .querySelector("path[fill$='-water)']")
                ?.parentElement?.getAttribute("transform"),
            ).toBe(
              value === 0 ? undefined : `translate(0 ${212 - 2.08 * value})`,
            );
          else
            expect(
              Number(
                image
                  .querySelector("clipPath[id$='-lit'] rect")
                  ?.getAttribute("y"),
              ),
            ).toBeCloseTo(204 - 1.92 * value);
        }
        root.querySelector<HTMLButtonElement>(".battery-cycle")!.click();
        await flush();
      }
    } finally {
      localStorage.removeItem(key);
    }
  });

  it("keeps switching locally if storage is blocked", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("blocked");
    });
    const { root, callService } = await mount();
    expect(
      root.querySelector(".battery-level")?.getAttribute("data-variant"),
    ).toBe("ring");
    root.querySelector<HTMLButtonElement>(".battery-cycle")!.click();
    await flush();
    expect(
      root.querySelector(".battery-level")?.getAttribute("data-variant"),
    ).toBe("glass");
    expect(root.querySelector(".battery-warning")?.textContent).toContain(
      "nicht speichern",
    );
    expect(callService).not.toHaveBeenCalled();
  });

  it("shows the cycle counter as reported by the registered entity", async () => {
    const { root, update, emit, metadata } = await mount({
      keys: ["energy_discharged", "battery_cycles"],
      values: { battery_cycles: "0" },
    });
    const row = root.querySelector(".entity-value:last-child")!;
    const value = row.querySelector(".entity-value__state")!;
    expect(row.querySelector(".entity-value__name")?.textContent).toBe(
      "Ladezyklen",
    );
    expect(value.textContent).toBe("0");
    await update("battery_cycles", "1234");
    expect(value.textContent).toBe("1.234");
    await update("battery_cycles", "unknown");
    expect(value.textContent).toBe("Unbekannt");
    await update("battery_cycles", "unavailable");
    expect(value.textContent).toBe("Nicht verfügbar");
    await emit(metadata.filter((item) => item.key !== "battery_cycles"));
    expect(root.querySelectorAll(".entity-value")).toHaveLength(1);
    expect(root.textContent).toContain("Energie entladen");
    expect(root.textContent).not.toContain("Ladezyklen");
  });

  it("calculates cycle equivalents from charged energy until a device count arrives", async () => {
    const { root, update, disconnect } = await mount({
      keys: [
        "battery_capacity",
        "energy_charged",
        "energy_discharged",
        "battery_cycles",
      ],
      values: {
        battery_capacity: "5300",
        energy_charged: "66.25",
        energy_discharged: "24",
        battery_cycles: "unknown",
      },
    });
    const rows = root.querySelectorAll(".entity-value");
    const value = rows[3].querySelector(".entity-value__state")!;
    expect(rows[2].querySelector(".entity-value__name")?.textContent).toBe(
      "Energie entladen",
    );
    expect(rows[3].querySelector(".entity-value__name")?.textContent).toBe(
      "Ladezyklen",
    );
    expect(value.textContent).toBe("12,5 (Errechnet)");
    await update("battery_cycles", "0");
    expect(value.textContent).toBe("0");
    await update("battery_cycles", "unavailable");
    expect(value.textContent).toBe("12,5 (Errechnet)");
    await update("energy_charged", "74.2");
    expect(value.textContent).toBe("14,0 (Errechnet)");
    await update("energy_charged", "0");
    expect(value.textContent).toBe("0,0 (Errechnet)");
    await disconnect();
    expect(root.textContent).not.toContain("(Errechnet)");
  });

  it("calculates cycles with user-selected energy units and no device counter entity", async () => {
    const { root, update } = await mount({
      language: "en",
      keys: ["battery_capacity", "energy_charged"],
    });
    await update("battery_capacity", "5.3", "kWh");
    await update("energy_charged", "66250", "Wh");
    const row = root.querySelector(".entity-value:last-child")!;
    const value = row.querySelector(".entity-value__state")!;
    expect(row.querySelector(".entity-value__name")?.textContent).toBe(
      "Battery cycles",
    );
    expect(value.textContent).toBe("12.5 (Calculated)");
    await update("battery_capacity", "19080000", "J");
    await update("energy_charged", "0.06625", "MWh");
    expect(value.textContent).toBe("12.5 (Calculated)");
  });

  it.each([
    ["battery_capacity", "0", "Wh"],
    ["battery_capacity", "unavailable", "Wh"],
    ["battery_capacity", "5", "W"],
    ["energy_charged", "-1", "kWh"],
    ["energy_charged", "unknown", "kWh"],
    ["energy_charged", "NaN", "kWh"],
  ])(
    "keeps the cycle count unknown when %s is %s %s",
    async (key, state, unit) => {
      const { root, update } = await mount({
        keys: ["battery_capacity", "energy_charged", "battery_cycles"],
        values: {
          battery_capacity: "5300",
          energy_charged: "66.25",
          battery_cycles: "unknown",
        },
      });
      await update(key, state, unit);
      expect(
        root.querySelector(".entity-value:last-child .entity-value__state")
          ?.textContent,
      ).toBe("Unbekannt");
    },
  );

  it("renders and updates the device-reported capacity with registry metadata and Wh", async () => {
    const { root, update, emit, metadata, callService } = await mount({
      keys: ["battery_capacity"],
      values: { battery_capacity: "5300" },
    });
    expect(root.querySelector(".entity-value__name")?.textContent).toBe(
      "Speicherkapazität",
    );
    expect(root.querySelector(".entity-value__state")?.textContent).toBe(
      "5.300 Wh",
    );
    await update("battery_capacity", "8000");
    expect(root.querySelector(".entity-value__state")?.textContent).toBe(
      "8.000 Wh",
    );
    await emit(metadata.map((item) => ({ ...item, name: "SAX-Kapazität" })));
    expect(root.querySelector(".entity-value__name")?.textContent).toBe(
      "SAX-Kapazität",
    );
    expect(callService).not.toHaveBeenCalled();
  });

  it.each([
    ["unknown", "Unbekannt"],
    ["unavailable", "Nicht verfügbar"],
  ])("labels capacity %s without a fabricated value", async (state, label) => {
    const { root, update } = await mount({
      keys: ["battery_capacity"],
      values: { battery_capacity: "5300" },
    });
    await update("battery_capacity", state);
    expect(root.querySelector(".entity-value__name")?.textContent).toBe(
      "Speicherkapazität",
    );
    expect(root.querySelector(".entity-value__state")?.textContent).toBe(label);
  });

  it("keeps a registered capacity without state unavailable and omits an absent entity", async () => {
    const { root, hass, emit, metadata } = await mount({
      keys: ["battery_capacity", "energy_charged"],
    });
    const states = { ...hass.value.states };
    delete states["sensor.renamed_battery_capacity"];
    hass.value = { ...hass.value, states };
    await flush();
    expect(root.querySelector(".entity-value__state")?.textContent).toBe(
      "Nicht verfügbar",
    );
    await emit(metadata.filter((item) => item.key !== "battery_capacity"));
    expect(root.textContent).not.toContain("Speicherkapazität");
    expect(root.textContent).toContain("Energie geladen");
    expect(root.querySelectorAll(".entity-value")).toHaveLength(1);
  });

  it("keeps only the expandable SOC scale and lists temperature once", async () => {
    const { root } = await mount({
      keys: ["soc", "storage_max_cell_temp"],
      values: { soc: "50", storage_max_cell_temp: "32" },
    });
    const meters = root.querySelectorAll('[role="meter"]');
    expect(
      [...meters].map((item) => [
        item.getAttribute("aria-valuemin"),
        item.getAttribute("aria-valuemax"),
        item.getAttribute("aria-valuenow"),
        item.getAttribute("aria-valuetext"),
      ]),
    ).toEqual([["0", "100", "50", "50 % · Hoch"]]);
    expect(
      [...meters[0].querySelectorAll(".entity-gauge__segment")].map((item) => [
        item.getAttribute("class")?.split("--")[1],
        item.getAttribute("stroke-dasharray"),
        item.getAttribute("stroke-dashoffset"),
      ]),
    ).toEqual([
      ["red", "20 100", "0"],
      ["yellow", "30 100", "-20"],
      ["green", "50 100", "-50"],
    ]);
    expect(meters[0].getAttribute("aria-label")).toBe("Ladezustand");
    expect(root.querySelector(".storage-facts")?.textContent).toContain(
      "32 °C",
    );
    expect(root.querySelector(".device-details")).toBeNull();
  });

  it.each([
    [0, "Niedrig"],
    [19.9, "Niedrig"],
    [20, "Mittel"],
    [49.9, "Mittel"],
    [50, "Hoch"],
    [100, "Hoch"],
  ] as const)(
    "positions the SOC needle and describes the range for %s percent",
    async (value, range) => {
      const { root } = await mount({
        keys: ["soc"],
        values: { soc: String(value) },
      });
      expect(
        root.querySelector('[role="meter"]')?.getAttribute("aria-valuenow"),
      ).toBe(String(value));
      expect(
        root.querySelector(".entity-gauge__needle")?.getAttribute("transform"),
      ).toBe(`rotate(${(value / 100) * 180 - 90} 120 110)`);
      expect(root.querySelector(".entity-gauge__range")?.textContent).toBe(
        range,
      );
      expect(
        root.querySelector('[role="meter"]')?.getAttribute("aria-valuetext"),
      ).toContain(range);
    },
  );

  it.each(["unknown", "unavailable", "", "NaN", "Infinity"])(
    "shows %s without inventing a gauge reading",
    async (state) => {
      const { root } = await mount({ keys: ["soc"], values: { soc: state } });
      expect(root.querySelector('[role="meter"]')).toBeNull();
      expect(root.querySelector(".entity-gauge__needle")).toBeNull();
      expect(root.querySelector(".entity-gauge__range")).toBeNull();
      expect(root.querySelector(".storage-level")?.textContent).toBe(
        state === "unavailable" ? "Nicht verfügbar" : "Unbekannt",
      );
      expect(root.querySelector(".storage-level")?.textContent).not.toContain(
        "0",
      );
    },
  );

  it.each(["-3", "0", "5", "32", "44", "unavailable"])(
    "keeps a standalone temperature reading without a duplicate gauge for %s",
    async (state) => {
      const { root } = await mount({
        keys: ["storage_max_cell_temp"],
        values: { storage_max_cell_temp: state },
      });
      expect(root.querySelector(".storage-facts")?.textContent).toBe(
        "Zelltemperatur" +
          (state === "unavailable" ? "Nicht verfügbar" : state + " °C"),
      );
      expect(root.querySelector(".device-details, .entity-gauge")).toBeNull();
    },
  );

  it("hides absent optional rows and whole empty cards", async () => {
    const { root, emit } = await mount({ keys: ["soc", "charge_power"] });
    expect(root.querySelectorAll(".entity-gauge")).toHaveLength(1);
    expect(root.querySelector(".device-details")).toBeNull();
    expect(root.querySelector(".storage-flow")?.textContent).toBe(
      "Lädt mit 42 W",
    );
    expect(root.querySelector("input")).toBeNull();
    expect(root.querySelector(".general-view__card--device")).toBeNull();
    await emit([]);
    expect(root.querySelectorAll("section, form, .overview")).toHaveLength(0);
    expect(root.querySelector('[role="status"]')?.textContent).toBe(
      "Für diese Ansicht sind keine Entitäten verfügbar.",
    );
  });

  it("offers source editing and setup without empty device details", async () => {
    const { root, emit } = await mount({ keys: [] });
    await emit([], {
      can_edit: true,
      revision: 1,
      setup_pending: false,
      sources: { pv_mode: "none", pv: [], wallboxes: [] },
    });
    expect(
      root.querySelector(".device-details, .general-view__status"),
    ).toBeNull();
    expect(root.querySelector(".energy-edit")?.textContent).toBe("Bearbeiten");
    expect(root.querySelector(".setup-start")?.textContent).toBe(
      "Einrichtungsassistent",
    );
  });

  it("distinguishes loading from an empty metadata result", async () => {
    const { root, emit } = await mount({ keys: [], deferMetadata: true });
    expect(root.querySelector('[role="status"]')?.textContent).toBe(
      "Die Entitäten werden geladen …",
    );
    await emit();
    expect(root.querySelector('[role="status"]')?.textContent).toBe(
      "Für diese Ansicht sind keine Entitäten verfügbar.",
    );
  });

  it("closes the limit only on a successful submission and keeps the last HA reading", async () => {
    const { root, callService, update } = await mount({ keys: ["max_soc"] });
    const editor = root.querySelector<HTMLDetailsElement>(".storage-limit")!;
    editor.open = true;
    await update("max_soc", "70");
    expect(editor.open).toBe(true);
    const input = editor.querySelector("input")!;
    const submit = editor.querySelector<HTMLButtonElement>(
      'button[type="submit"]',
    )!;
    input.value = "101";
    input.dispatchEvent(new Event("input"));
    submit.click();
    await flush();
    expect(editor.open).toBe(true);
    expect(callService).not.toHaveBeenCalled();
    input.value = "85";
    input.dispatchEvent(new Event("input"));
    submit.click();
    await flush();
    expect(editor.open).toBe(false);
    expect(editor.querySelector("summary")?.textContent).toContain("70 %");
    await update("max_soc", "85");
    expect(editor.querySelector("summary")?.textContent).toContain("85 %");
  });

  it("uses live HA formatting, enum state, calendar date and renamed entity IDs", async () => {
    const { root, hass, callService, update } = await mount();
    expect(root.textContent).toContain("14.09.2026");
    expect(root.textContent).toContain("Aus");
    await update("charge_power", "1250.5");
    expect(root.textContent).toContain("1.250,5 W");
    hass.value = {
      ...hass.value,
      formatEntityState: (entity) => `HA: ${entity.state}`,
    };
    await flush();
    expect(root.textContent).toContain("HA: 1250.5");
    const input = root.querySelector<HTMLInputElement>('input[type="number"]')!;
    input.value = "80";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await flush();
    expect(callService).not.toHaveBeenCalled();
    input
      .closest("form")!
      .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    await flush();
    expect(callService).toHaveBeenCalledExactlyOnceWith(
      "number",
      "set_value",
      { value: 80 },
      { entity_id: "number.renamed_max_soc" },
      false,
    );
    expect(root.textContent).toContain("Bestätigter Wert: HA: 42");
  });

  it("renders English section headings and empty-state copy", async () => {
    const { root, emit } = await mount({ language: "en-GB" });
    expect(
      [...root.querySelectorAll(".general-view__card h2")].map(
        (item) => item.textContent,
      ),
    ).toEqual(["Battery and energy", "System and operation"]);
    expect(root.textContent).toContain("Confirmed value");
    expect(
      [...root.querySelectorAll(".entity-gauge__range")].map(
        (item) => item.textContent,
      ),
    ).toEqual(["Medium"]);
    await emit([]);
    expect(root.textContent).toBe("No entities are available for this view.");
  });

  it.each([
    ["de", "on", "Speicher ausschalten?", "Übernehmen", "turn_off"],
    ["de", "off", "Speicher einschalten?", "Übernehmen", "turn_on"],
    ["en", "on", "Turn off the battery?", "Apply", "turn_off"],
    ["en", "off", "Turn on the battery?", "Apply", "turn_on"],
  ] as const)(
    "confirms the %s storage action from %s exactly once and waits for HA state",
    async (language, initial, title, action, service) => {
      const { root, callService, update } = await mount({
        keys: ["storage_switch"],
        language,
        values: { storage_switch: initial },
      });
      let finish!: () => void;
      callService.mockReturnValueOnce(
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
      );
      const input = switchInput(root);
      const feedback = root.querySelector(".entity-control__feedback")!;
      const dialog = await requestSwitch(root);
      expect(dialog.textContent).toContain(title);
      expect(input.checked).toBe(initial === "on");
      expect(root.querySelector(".entity-control__value")).toBeNull();
      expect(input.getAttribute("aria-describedby")).toBe(feedback.id);
      expect(callService).not.toHaveBeenCalled();
      const confirm = dialogButton(dialog, action);
      confirm.click();
      confirm.click();
      await flush();
      expect(root.querySelector("dialog[open]")).toBeNull();
      expect(callService).toHaveBeenCalledExactlyOnceWith(
        "switch",
        service,
        {},
        { entity_id: "switch.renamed_storage_switch" },
        false,
      );
      expect(input.disabled).toBe(true);
      expect(input.checked).toBe(initial === "on");
      expect(feedback.querySelector('[role="status"]')?.textContent).toBe(
        language === "de"
          ? "Änderung wird an Home Assistant gesendet …"
          : "Sending change to Home Assistant …",
      );
      finish();
      await flush();
      expect(input.checked).toBe(initial === "on");
      expect(root.querySelector(".entity-control__value")).toBeNull();
      await update("storage_switch", initial === "on" ? "off" : "on");
      expect(input.checked).toBe(initial !== "on");
      expect(root.querySelector(".entity-control__value")).toBeNull();
    },
  );

  it.each(["on", "off"])(
    "cancels storage from %s by button or Escape without a service call",
    async (initial) => {
      const { root, callService } = await mount({
        keys: ["storage_switch"],
        values: { storage_switch: initial },
      });
      const dialog = await requestSwitch(root);
      dialogButton(dialog, "Abbrechen").click();
      await flush();
      expect(root.querySelector("dialog[open]")).toBeNull();
      expect(switchInput(root).checked).toBe(initial === "on");
      const reopened = await requestSwitch(root);
      if (reopened.dispatchEvent(new Event("cancel", { cancelable: true }))) {
        reopened.close();
      }
      await flush();
      expect(root.querySelector("dialog[open]")).toBeNull();
      expect(switchInput(root).checked).toBe(initial === "on");
      expect(callService).not.toHaveBeenCalled();
    },
  );

  it("shows a late storage error even if device details were folded", async () => {
    const { root, callService } = await mount({ keys: ["storage_switch"] });
    const details = root.querySelector<HTMLDetailsElement>(".device-details")!;
    details.open = true;
    let fail!: (cause: Error) => void;
    callService.mockReturnValueOnce(
      new Promise<void>((_, reject) => {
        fail = reject;
      }),
    );
    const dialog = await requestSwitch(root);
    dialogButton(dialog, "Übernehmen").click();
    await flush();
    details.open = false;
    fail(new Error("timeout"));
    await flush();
    expect(details.open).toBe(true);
    expect(details.querySelector('[role="alert"]')).not.toBeNull();
    expect(switchInput(root).checked).toBe(true);
    expect(callService).toHaveBeenCalledTimes(1);
  });

  it("does not bypass storage confirmation through a form submission", async () => {
    const { root, callService } = await mount({ keys: ["storage_switch"] });
    const form = switchInput(root).closest("form")!;
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
    await flush();
    expect(callService).not.toHaveBeenCalled();
    expect(root.querySelector("dialog[open]")).toBeNull();
    const dialog = await requestSwitch(root);
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
    await flush();
    expect(dialog.open).toBe(true);
    expect(callService).not.toHaveBeenCalled();
  });

  it.each([
    "state",
    "entity_id",
    "permission",
    "unavailable",
    "removed",
    "disconnect",
  ])(
    "invalidates an open storage confirmation when %s changes",
    async (change) => {
      const { root, metadata, hass, emit, update, disconnect, callService } =
        await mount({
          keys: ["storage_switch"],
        });
      const dialog = await requestSwitch(root);
      const staleConfirm = dialogButton(dialog, "Übernehmen");
      if (change === "state") await update("storage_switch", "off");
      if (change === "unavailable")
        await update("storage_switch", "unavailable");
      if (change === "permission")
        await emit(metadata.map((item) => ({ ...item, can_control: false })));
      if (change === "entity_id") {
        const entityId = "switch.new_storage_id";
        hass.value = {
          ...hass.value,
          states: {
            ...hass.value.states,
            [entityId]: {
              ...hass.value.states[metadata[0].entity_id],
              entity_id: entityId,
            },
          },
        };
        await emit(metadata.map((item) => ({ ...item, entity_id: entityId })));
      }
      if (change === "removed") await emit([]);
      if (change === "disconnect") await disconnect();
      expect(root.querySelector("dialog[open]")).toBeNull();
      staleConfirm.click();
      await flush();
      expect(callService).not.toHaveBeenCalled();
    },
  );
});
