import { afterEach, expect, it, vi } from "vitest";
import { createApp, h, nextTick, provide, reactive, type App } from "vue";
import { SAX_DASHBOARD_KEY, useSaxDashboard } from "../src/ha";
import type { PvSnapshot } from "../src/pv-forecast";
import type { HomeAssistant } from "../src/types";
import PvForecastView from "../src/views/PvForecastView.vue";

let app: App;
const snapshot: PvSnapshot = {
  revision: "1",
  can_edit: true,
  internal: false,
  time_zone: "Europe/Berlin",
  external: { tomorrow: null, remaining: "sensor.rest", bridge: null },
  forecast: { remaining: 0, tomorrow: null },
};

async function mount(initial = snapshot) {
  vi.useFakeTimers();
  const callWS = vi.fn().mockResolvedValue(initial);
  const pause = reactive({
    entity_id: "sensor.pause",
    state: "2.5",
    attributes: { internal_pv: initial.internal, unit_of_measurement: "kWh" },
  });
  const hass: HomeAssistant = {
    language: "de",
    states: {
      "sensor.pause": pause,
      "sensor.rest": {
        entity_id: "sensor.rest",
        state: "0",
        attributes: { unit_of_measurement: "kWh" },
      },
    },
    callWS,
    connection: {
      connected: true,
      async subscribeMessage<T>(callback: (data: T) => void) {
        callback({
          entities: [
            {
              domain: "sensor",
              key: "grid_serving_forecast",
              entity_id: pause.entity_id,
              states: {},
              can_control: false,
              name: null,
            },
          ],
        } as T);
        return () => {};
      },
      addEventListener() {},
      removeEventListener() {},
    },
  };
  const root = document.createElement("div");
  document.body.append(root);
  app = createApp({
    setup() {
      provide(
        SAX_DASHBOARD_KEY,
        useSaxDashboard(
          () => hass,
          () => "demo",
        ),
      );
      return () => h(PvForecastView, { hass, entryId: "demo", language: "de" });
    },
  });
  app.mount(root);
  await vi.advanceTimersByTimeAsync(0);
  return { root, callWS, pause };
}
afterEach(() => {
  app.unmount();
  document.body.replaceChildren();
  vi.useRealTimers();
});

it("ignores internal device ticks but reacts to a change of source", async () => {
  const { callWS, pause } = await mount({
    ...snapshot,
    internal: true,
    can_edit: false,
  });
  pause.state = "2.49";
  await nextTick();
  expect(callWS).toHaveBeenCalledTimes(1);
  pause.attributes.internal_pv = false;
  await nextTick();
  expect(callWS).toHaveBeenCalledTimes(2);
});

it("distinguishes zero yield from a gap and removes stale values after a weather error", async () => {
  const { root, callWS } = await mount();
  expect(callWS).toHaveBeenCalledTimes(1);
  expect(root.querySelector(".status-metric")?.textContent).toBe("0,00 kWh");
  expect(root.querySelector(".status-fact strong")?.textContent).toBe("—");
  callWS.mockResolvedValue({
    ...snapshot,
    revision: "2",
    internal: true,
    status: "error",
    forecast: undefined,
  });
  await vi.advanceTimersByTimeAsync(60000);
  expect(root.querySelector(".status-metric")).toBeNull();
  expect(root.textContent).toContain("Wetterabruf");
});

it("retains a draft through a failed refresh and detects concurrent edits", async () => {
  const { root, callWS } = await mount();
  const remaining = root.querySelector<HTMLSelectElement>(
    "[name=pv_remaining]",
  )!;
  remaining.value = "";
  remaining.dispatchEvent(new Event("change", { bubbles: true }));
  await nextTick();
  callWS.mockRejectedValueOnce({ code: "unavailable" });
  await vi.advanceTimersByTimeAsync(60000);
  const reload = () =>
    root.querySelector<HTMLButtonElement>("[role=alert] button")!.click();
  reload();
  await vi.advanceTimersByTimeAsync(0);
  expect(remaining.value).toBe("");
  callWS.mockResolvedValue({
    ...snapshot,
    revision: "2",
    forecast: { remaining: 5, tomorrow: null },
  });
  await vi.advanceTimersByTimeAsync(60000);
  expect(root.querySelector("[role=alert]")?.textContent).toContain(
    "inzwischen geändert",
  );
  expect(root.querySelector(".status-metric")?.textContent).toBe("5,00 kWh");
  expect(remaining.value).toBe("");
  expect(
    root.querySelector<HTMLButtonElement>("button[type=submit]")!.disabled,
  ).toBe(true);
  reload();
  await vi.advanceTimersByTimeAsync(0);
  expect(remaining.value).toBe("sensor.rest");
  expect(root.querySelector("[role=alert]")).toBeNull();
});

it("shows incomplete hours separately from a day without production", async () => {
  const { root } = await mount({
    ...snapshot,
    internal: true,
    can_edit: false,
    forecast: {
      today: null,
      remaining: null,
      tomorrow: 0,
      days: ["2026-09-10T00:00Z", "2026-09-11T00:00Z", "2026-09-12T00:00Z"],
      hours: Array.from({ length: 48 }, (_, hour) => ({
        start: new Date(Date.UTC(2026, 8, 10, hour)).toISOString(),
        kw: hour === 9 ? null : 0,
      })),
    },
  });
  expect(root.textContent).toContain("fehlen Stundenwerte");
  expect(root.querySelector(".pv-plot")).toBeNull();
  root.querySelector<HTMLButtonElement>(".pv-days button:last-child")!.click();
  await nextTick();
  expect(root.querySelectorAll(".pv-chart tbody tr")).toHaveLength(24);
  expect(root.querySelector(".pv-peak")).toBeNull();
});
