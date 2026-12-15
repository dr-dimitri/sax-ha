import { expect, test, type Locator } from "@playwright/test";
import type { HomeAssistant } from "../src/types";

async function readings(panel: Locator, values: Record<string, string>) {
  await panel.evaluate((element, changes) => {
    const host = element as HTMLElement & { hass: HomeAssistant };
    const states = { ...host.hass.states };
    for (const [name, state] of Object.entries(changes)) {
      const id = "sensor." + name;
      states[id] = { ...states[id], state };
    }
    host.hass = { ...host.hass, states };
  }, values);
}

async function overviewLayout(panel: Locator) {
  return panel
    .locator(".storage-summary,.energy-diagram,.battery-level")
    .evaluateAll((elements) =>
      elements.map((element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return { x, y, width, height };
      }),
    );
}

for (const expanded of [true, false]) {
  const layout = expanded ? "expanded" : "compact";
  test(`power updates preserve the ${layout} overview layout`, async ({
    page,
  }, info) => {
    await page.goto("/sax-power-vue/allgemein" + (expanded ? "" : "?no-pv"));
    if (info.project.name.endsWith("en")) {
      await page.locator("#language").click();
      await page.locator("#theme").click();
    }
    const panel = page.locator("sax-power-vue-panel");
    await expect(panel.locator(".battery-level")).toBeVisible();
    const widths = info.project.name.startsWith("mobile")
      ? [390, 320]
      : [1440, 1058];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 1000 });
      await readings(panel, {
        demo_charge_power: "1820",
        demo_discharge_power: "0",
        demo_smartmeter_power: "2750",
        solar_east: "0",
        solar_west: "0",
        garage: "0",
      });
      await expect(panel.locator("[data-flow='grid-battery']")).toHaveCount(1);
      const power = panel.locator(".energy-battery");
      await expect(power).toContainText(/Lädt mit|Charging at/);
      await expect(power).toContainText(/1[,.]82 kW/);
      await expect(panel.locator(".storage-info")).not.toContainText(/kW/);
      const [grid, battery, home] = await Promise.all(
        [".energy-grid", ".energy-battery", ".energy-home"].map((selector) =>
          panel.locator(selector).boundingBox(),
        ),
      );
      expect(battery!.x).toBeGreaterThanOrEqual(grid!.x + grid!.width - 1);
      expect(battery!.x + battery!.width).toBeLessThanOrEqual(home!.x + 1);
      expect(Math.abs(battery!.y - home!.y)).toBeLessThan(2);
      await expect(panel.locator(".energy-note")).toBeHidden();
      const initial = await overviewLayout(panel);
      if (expanded) {
        await readings(panel, { solar_east: "1400", garage: "1.1" });
        await expect(panel.locator(".energy-note")).toContainText(
          /Rechnerische Verteilung|Estimated distribution/,
        );
        expect(await overviewLayout(panel)).toEqual(initial);
      }
      await readings(panel, {
        demo_charge_power: "0",
        demo_smartmeter_power: "0",
        solar_east: "0",
        garage: "0",
      });
      await expect(panel.locator(".energy-route")).toHaveCount(0);
      await expect(panel.locator(".energy-home")).toContainText("0 W");
      await expect(power).toContainText("0 W");
      expect(await overviewLayout(panel)).toEqual(initial);
      await readings(panel, {
        demo_discharge_power: "900",
        demo_smartmeter_power: "-200",
      });
      await expect(panel.locator("[data-flow='battery-grid']")).toHaveCount(1);
      await expect(panel.locator(".energy-home")).toContainText("700 W");
      await expect(power).toContainText(/Entlädt mit|Discharging at/);
      await expect(power).toContainText("900 W");
      expect(await overviewLayout(panel)).toEqual(initial);
      await readings(panel, { demo_charge_power: "500" });
      await expect(power).toContainText("↓ 500 W");
      await expect(power).toContainText("↑ 900 W");
      await expect(panel.locator(".storage-status strong")).toHaveText(
        /Ladestatus unklar|Status unknown/,
      );
      expect(await overviewLayout(panel)).toEqual(initial);
      await readings(panel, {
        demo_charge_power: "0",
        demo_discharge_power: "unavailable",
      });
      await expect(panel.locator(".energy-home")).toContainText("–");
      await expect(power).toContainText("–");
      await expect(panel.locator(".energy-note")).toContainText(
        /unvollständig|Incomplete/,
      );
      expect(await overviewLayout(panel)).toEqual(initial);
    }
    await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  });
}

test("the overview follows the HA day and independent charging months", async ({
  page,
}, info) => {
  const en = info.project.name.endsWith("en");
  await page.clock.install({ time: new Date("2026-09-13T21:59:30Z") });
  await page.goto("/sax-power-vue/allgemein?bridge-plan");
  if (en) await page.locator("#language").click();
  const panel = page.locator("sax-power-vue-panel");
  const status = panel.locator(".storage-status");
  const first = status.locator("strong"),
    second = status.locator(".storage-status__text span");
  const planned = en
    ? "Grid charge planned today at 01:00"
    : "Heute 01:00 · Netzladung geplant";
  await expect(first).toHaveText(
    en ? "Charging from solar" : "Lädt mit Solarstrom",
  );
  await expect(status).not.toContainText("01:00");
  await page.clock.fastForward(60000);
  await expect(second).toHaveText(planned);
  async function month(key: string, value: string) {
    await panel.evaluate(
      (element, { key, value }) => {
        const host = element as HTMLElement & { hass: HomeAssistant };
        const id = "switch.demo_" + key + "_month_9";
        const states = host.hass.states;
        if (!states[id]) throw Error("Missing " + id);
        host.hass = {
          ...host.hass,
          states: { ...states, [id]: { ...states[id], state: value } },
        };
      },
      { key, value },
    );
  }
  await month("grid_serving", "off");
  await expect(second).toHaveText(planned);
  await month("timed_charge", "off");
  await expect(second).toHaveText(
    en ? "Grid charging off this month" : "Netzladung diesen Monat aus",
  );
  await month("timed_charge", "on");
  await expect(second).toHaveText(planned);
  await page.clock.fastForward(3600000);
  await expect(status).not.toContainText("01:00");
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("the plan fits two lines without resizing when charging stops", async ({
  page,
}, info) => {
  const en = info.project.name.endsWith("en");
  await page.clock.setFixedTime(new Date("2026-09-13T22:15:00Z"));
  await page.goto("/sax-power-vue/allgemein?bridge-plan");
  if (en) await page.locator("#language").click();
  const panel = page.locator("sax-power-vue-panel");
  const status = panel.locator(".storage-status");
  const first = status.locator("strong");
  const second = status.locator(".storage-status__text span");
  const planned = en
    ? "Grid charge planned today at 01:00"
    : "Heute 01:00 · Netzladung geplant";
  const cardLayout = () =>
    status.evaluate((card) => {
      const { x, y, width, height } = card.getBoundingClientRect();
      const lines = Array.from(
        card.querySelectorAll(".storage-status__text > *"),
        (el) =>
          Math.round(
            el.clientHeight / parseFloat(getComputedStyle(el).lineHeight),
          ),
      );
      return { x, y, width, height, lines };
    });
  await expect(second).toHaveText(planned);
  for (const width of info.project.name.startsWith("mobile")
    ? [320, 366, 390]
    : [728, 972, 1058, 1150, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    const size = await cardLayout();
    expect(size.lines).toEqual([1, 1]);
    if (width <= 390) expect(size.height).toBeLessThanOrEqual(76);
    const layout = await overviewLayout(panel);
    await readings(panel, {
      demo_charge_power: "0",
      demo_discharge_power: "0",
    });
    await expect(first).toHaveText(en ? "Not charging" : "Lädt gerade nicht");
    await expect(second).toHaveText(planned);
    expect(await cardLayout()).toEqual(size);
    expect(await overviewLayout(panel)).toEqual(layout);
    await readings(panel, { demo_charge_power: "1820" });
    await expect(first).toHaveText(
      en ? "Charging from solar" : "Lädt mit Solarstrom",
    );
    expect(await overviewLayout(panel)).toEqual(layout);
  }
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("all battery images share live routes, with net EV supply and reduced motion", async ({
  page,
}, info) => {
  await page.goto("/sax-power-vue/allgemein");
  if (info.project.name.endsWith("en")) {
    await page.locator("#language").click();
    await page.locator("#theme").click();
  }
  const panel = page.locator("sax-power-vue-panel");
  await expect(panel.locator(".energy-pv")).toContainText(/5[,.]48 kW/);
  await expect(panel.locator(".energy-home")).toContainText(/1[,.]84 kW/);
  await expect(panel.locator("[data-flow='pv-battery']")).toHaveCount(1);
  await expect(panel.locator("[data-flow='pv-ev']")).toHaveCount(1);
  for (const image of ["ring", "glass", "segments"]) {
    await expect(panel.locator(".battery-level")).toHaveAttribute(
      "data-variant",
      image,
    );
    await expect(panel.locator(".energy-diagram > use")).toHaveCount(4);
    await panel.locator(".battery-cycle").click();
  }
  await readings(panel, { solar_east: "0", solar_west: "0", garage: "-3.5" });
  await expect(panel.locator("[data-flow='ev-battery']")).toHaveCount(1);
  await expect(panel.locator("[data-flow='ev-home']")).toHaveCount(1);
  await expect(panel.locator("[data-flow='ev-grid']")).toHaveCount(1);
  await expect(panel.locator(".energy-home")).toContainText(/1[,.]26 kW/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(panel.locator(".energy-pulses").first()).toHaveCSS(
    "display",
    "none",
  );
  await readings(panel, { solar_east: "unavailable" });
  await expect(panel.locator(".energy-route")).toHaveCount(0);
  await expect(panel.locator(".energy-pv")).toContainText("–");
  await expect(panel.locator(".energy-home")).toContainText("–");
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("the overview validates sources above the closed device details and preserves drafts", async ({
  page,
}, info) => {
  if (info.project.name.startsWith("mobile"))
    await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/sax-power-vue/allgemein?no-pv");
  const panel = page.locator("sax-power-vue-panel");
  await expect(panel.locator("[data-flow='grid-battery']")).toHaveCount(1);
  await expect(panel.locator(".energy-pv,.energy-ev")).toHaveCount(0);
  const diagram = panel.locator(".energy-diagram");
  const compactHeight = await diagram.evaluate((el) => el.clientHeight);
  const settings = panel.locator(".general-view > .energy-settings");
  await expect(settings.locator("+ .device-details:not([open])")).toBeVisible();
  await expect(settings.getByRole("button")).toHaveCount(1);
  await expect(panel.locator(".device-details + .setup-start")).toBeVisible();
  await settings.locator(".energy-edit").click();
  await expect(panel.locator(".setup-start")).toBeHidden();
  await panel.locator("[name=pv_mode]").selectOption("inverters");
  await panel.locator("[name=pv_0]").selectOption("sensor.solar_east");
  await panel.locator(".energy-add-pv").click();
  await panel.locator("[name=pv_1]").selectOption("sensor.solar_west");
  await panel.locator(".energy-add-box").click();
  await panel.locator("[name=wallbox_0]").selectOption("sensor.solar_east");
  await expect(panel.locator(".energy-save")).toBeDisabled();
  await panel.locator("[name=wallbox_0]").selectOption("sensor.garage");
  await panel.locator("[name=bidirectional_0]").check();
  await panel.locator("[name=invert_0]").selectOption({ index: 1 });
  await panel.locator(".energy-add-box").click();
  await panel.locator("[name=wallbox_1]").selectOption("sensor.carport");
  await page.locator("#failure").click();
  await panel.locator(".energy-save").click();
  await expect(panel.locator(".energy-settings [role=alert]")).toBeVisible();
  await expect(panel.locator("[name=wallbox_1]")).toHaveValue("sensor.carport");
  await expect(panel.locator(".energy-pv,.energy-ev")).toHaveCount(0);
  await page.locator("#hold-action").click();
  await panel.locator(".energy-save").click();
  await expect(panel.locator(".energy-save")).toBeDisabled();
  await expect(panel.locator(".energy-settings [role=status]")).toBeVisible();
  expect(await diagram.evaluate((el) => el.clientHeight)).toBe(compactHeight);
  await page.locator("#release-action").click();
  await expect(panel.locator(".energy-ev")).toContainText("1,10 kW");
  await expect(panel.locator(".energy-pv")).toContainText("5,48 kW");
  await expect(panel.locator(".energy-home")).toContainText("7,51 kW");
  expect(await diagram.evaluate((el) => el.clientHeight)).toBeGreaterThan(
    compactHeight,
  );
  await expect(panel.locator(".setup-start")).toBeVisible();
  await expect(panel.locator(".device-details")).not.toHaveAttribute("open");
  await panel.locator(".energy-edit").click();
  await panel.locator("[name=pv_mode]").selectOption("meter");
  await expect(panel.locator("[name=pv_1]")).toHaveCount(0);
  await panel.locator("[name=pv_0]").selectOption("sensor.solar_west");
  await panel.locator(".energy-box button").first().click();
  await panel.locator(".energy-box button").first().click();
  await panel.locator(".energy-save").click();
  await expect(panel.locator(".energy-ev")).toHaveCount(0);
  await expect(panel.locator(".energy-pv")).toContainText("3,36 kW");
  await expect(page.locator("#actions")).toContainText("3: energy_flow");
  expect(
    await panel.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
});

test("first setup can be completed and reopened without enabling charging", async ({
  page,
}) => {
  await page.goto("/sax-power-vue/allgemein?setup");
  const panel = page.locator("sax-power-vue-panel");
  const next = panel.locator(".guide-next");
  await expect(panel.locator(".setup-guide")).toBeVisible();
  await panel.locator(".energy-add-box").click();
  await expect(next).toBeDisabled();
  await panel.locator(".energy-box button").click();
  await next.click();
  await expect(panel.locator(".electricity-price-card")).toBeVisible();
  await next.click();
  await expect(panel.locator(".electricity-charging")).toBeVisible();
  await next.click();
  await expect(panel.locator(".grid-serving-source")).toBeVisible();
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  await next.click();
  await expect(panel.locator(".overview")).toBeVisible();
  await expect(page.locator("#actions")).toContainText('"sources":null');
  await panel.locator(".setup-start").click();
  await expect(panel.locator(".setup-guide")).toBeVisible();
  await panel.locator(".guide-close").click();
  await expect(panel.locator(".overview")).toBeVisible();
  await expect(page.locator("#actions")).toContainText("1: energy_flow");
});

test("setup without a tariff uses the existing time window and leaves the switch off", async ({
  page,
}) => {
  await page.goto("/sax-power-vue/allgemein?setup&no-tariff");
  const panel = page.locator("sax-power-vue-panel");
  await panel.locator(".guide-next").click();
  await panel.locator(".guide-next").click();
  await expect(panel.locator(".time-window-control")).toBeVisible();
  await expect(panel.locator(".entity-control input")).not.toBeChecked();
  const start = panel.locator(".time-window-control input").first();
  await start.fill("20:30");
  await start.blur();
  await expect(panel.locator(".guide-next")).toBeDisabled();
  await panel.locator(".time-window-control__cancel").click();
  await panel.locator(".guide-next").click();
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("read-only users see the diagram without the admin assistant or editor", async ({
  page,
}) => {
  await page.goto("/sax-power-vue/allgemein?read-only");
  const panel = page.locator("sax-power-vue-panel");
  await expect(panel.locator(".energy-diagram")).toBeVisible();
  await panel.locator(".device-details summary").click();
  await expect(
    panel.locator(".setup-guide,.setup-start,.energy-settings"),
  ).toHaveCount(0);
});
