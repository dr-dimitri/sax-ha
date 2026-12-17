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
  test(`power updates preserve the ${layout} overview layout @matrix`, async ({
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
      const power = panel.locator(".storage-info .overview-output");
      await expect(power).toContainText(/Lädt mit|Charging at/);
      await expect(power).toContainText(/1[,.]82 kW/);
      await expect(panel.locator(".energy-flow")).not.toContainText(
        /Lädt mit|Charging at/,
      );
      const [soc, battery, diagram] = await Promise.all(
        [".storage-soc", ".overview-output", ".energy-diagram"].map(
          (selector) => panel.locator(selector).boundingBox(),
        ),
      );
      expect(Math.abs(battery!.x - soc!.x)).toBeLessThan(1);
      expect(battery!.y).toBeGreaterThan(soc!.y + soc!.height);
      if (width > 390)
        expect(battery!.x + battery!.width).toBeLessThanOrEqual(diagram!.x);
      else expect(battery!.y + battery!.height).toBeLessThanOrEqual(diagram!.y);
      expect(
        await power
          .locator("strong")
          .evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
      ).toBeGreaterThanOrEqual(width > 390 ? 40 : 36);
      await expect(panel.locator(".energy-note")).toBeHidden();
      const initial = await overviewLayout(panel);
      const notice = panel.locator(".energy-note");
      if (expanded) {
        await readings(panel, { solar_east: "1400", garage: "1.1" });
        await expect(notice).toContainText(
          /Rechnerische Verteilung|Estimated distribution/,
        );
        expect(await overviewLayout(panel)).toEqual(initial);
        await readings(panel, { garage: "2.43" });
        await expect(panel.locator(".energy-home")).toContainText("0 W");
        await expect(notice).not.toContainText("100 W");
        await readings(panel, { garage: "2.44" });
        await expect(notice).toContainText(/Ursache unklar|Cause unclear/);
        await expect(notice).toContainText(/Wege geschätzt|Estimated flows/);
        await expect(panel.locator(".energy-pv")).toContainText(/1[,.]40 kW/);
        await expect(panel.locator(".energy-ev")).toContainText(/2[,.]44 kW/);
        await expect(panel.locator("[data-flow='pv-battery']")).toHaveCount(1);
        await expect(panel.locator("[data-flow='grid-ev']")).toHaveCount(1);
      } else {
        await readings(panel, { demo_smartmeter_power: "1600" });
        await expect(
          panel.locator("[data-flow='unknown-battery']"),
        ).toHaveCount(1);
        await expect(panel.locator("[data-flow='grid-battery']")).toHaveCount(
          1,
        );
      }
      await expect(notice).toHaveAttribute("role", "status");
      await expect(notice).toContainText("100 W");
      await expect(panel.locator(".energy-home")).toContainText("–");
      await expect(power).toContainText(/1[,.]82 kW/);
      expect(await overviewLayout(panel)).toEqual(initial);
      await readings(panel, {
        demo_charge_power: "0",
        demo_smartmeter_power: "0",
        solar_east: "0",
        garage: "0",
      });
      await expect(panel.locator(".energy-route")).toHaveCount(0);
      await expect(notice).toBeHidden();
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
      await expect(power.locator(".energy-description")).toContainText(
        /500 W.*900 W/,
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

test("isolated readings disappear and return without hiding SAX flows", async ({
  page,
}, info) => {
  await page.goto("/sax-power-vue/allgemein?no-pv");
  if (info.project.name.endsWith("en")) {
    await page.locator("#language").click();
    await page.locator("#theme").click();
  }
  const panel = page.locator("sax-power-vue-panel");
  const note = panel.locator(".energy-note");
  const home = panel.locator(".energy-home");
  const ev = panel.locator(".energy-ev");
  const pv = panel.locator(".energy-pv");
  await panel.locator(".energy-edit").click();
  await panel.locator(".energy-add-box").click();
  await panel.locator("[name=wallbox_0]").selectOption("sensor.garage");
  await panel.locator(".energy-save").click();
  await expect(ev).toContainText("–");
  await expect(note).toContainText(/Wallbox ausgeblendet|Charger hidden/);
  await expect(note).toContainText("100 W");
  await expect(home).toContainText(/Haus \+ Auto|Home \+ EV/);
  await expect(home).toContainText("930 W");
  await expect(panel.locator("[data-flow='grid-ev']")).toHaveCount(0);
  await expect(panel.locator("[data-flow='grid-battery']")).toHaveCount(1);
  const initial = await overviewLayout(panel);
  await readings(panel, { garage: "1.03" });
  await expect(ev).toContainText(/1[,.]03 kW/);
  await expect(home).toContainText("0 W");
  await expect(note).toBeHidden();
  await expect(panel.locator("[data-flow='grid-ev']")).toHaveCount(1);
  expect(await overviewLayout(panel)).toEqual(initial);

  await panel.locator(".energy-edit").click();
  await panel.locator("[name=pv_mode]").selectOption("meter");
  await panel.locator("[name=pv_0]").selectOption("sensor.solar_east");
  await panel.locator(".energy-save").click();
  await expect(pv).toContainText(/2[,.]12 kW/);
  const withPv = await overviewLayout(panel);
  await readings(panel, { solar_east: "500", demo_smartmeter_power: "1000" });
  await expect(note).toContainText(/PV-Wert ausgeblendet|Solar reading hidden/);
  await expect(pv).toContainText("–");
  await expect(ev).toContainText(/1[,.]03 kW/);
  await expect(home).toContainText("–");
  await expect(panel.locator(".energy-grid")).toContainText(/1[,.]00 kW/);
  await expect(panel.locator("[data-flow='grid-battery']")).toHaveCount(1);
  const description = panel.locator(".energy-flow .energy-description");
  await expect(description).toContainText(/Quelle unbekannt|Unknown source/);
  await expect(description).toContainText("820 W");
  await expect(description).not.toContainText("500 W");
  expect(await overviewLayout(panel)).toEqual(withPv);
  await readings(panel, { demo_smartmeter_power: "-200" });
  await expect(panel.locator("[data-flow='unknown-grid'] text")).toHaveText(
    "?",
  );
  await expect(panel.locator("[data-flow='unknown-battery'] text")).toHaveText(
    "?",
  );
  await expect(panel.locator("[data-flow^='pv-']")).toHaveCount(0);
  await readings(panel, { solar_east: "2000", demo_smartmeter_power: "1000" });
  await expect(pv).toContainText(/2[,.]00 kW/);
  await expect(home).toContainText("150 W");
  await expect(note).not.toContainText("100 W");
  await expect(panel.locator(".energy-route--unknown")).toHaveCount(0);
  expect(await overviewLayout(panel)).toEqual(withPv);
  await expect(page.locator("#actions")).toContainText("2: energy_flow");
});

test("the shortcut shows the same demand and HA solar time as the consumption page", async ({
  page,
}, info) => {
  const en = info.project.name.endsWith("en");
  await page.goto("/sax-power-vue/allgemein?consumption&bridge-plan&read-only");
  if (en) await page.locator("#language").click();
  const panel = page.locator("sax-power-vue-panel");
  const link = panel.locator(".overview-links a[href$='/verbrauchsprognose']");
  await expect(link).toContainText(
    en ? "Consumption forecast" : "Verbrauchsprognose",
  );
  const value = en ? "2.49 kWh" : "2,49 kWh";
  await expect(link).toContainText(value);
  await expect(link.locator(".forecast-time")).toHaveText(
    en ? "until 07:15" : "bis 07:15 Uhr",
  );
  await link.click();
  await expect(panel.locator(".consumption-view .status-metric")).toHaveText(
    value,
  );
  await expect(panel.locator(".consumption-view .status-card")).toContainText(
    "07:15",
  );
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

// REQ-VUE-GENERAL: keep the WebKit checks short and isolate each size group.
for (const { group, mobile, desktop } of [
  { group: "narrow", mobile: [320], desktop: [728, 850] },
  { group: "medium", mobile: [366], desktop: [972, 1058] },
  { group: "wide", mobile: [390], desktop: [1150, 1440] },
]) {
  test(`the forecast fits ${group} screens and stays put as power changes @matrix @webkit`, async ({
    page,
  }, info) => {
    await page.goto("/sax-power-vue/allgemein?consumption&bridge-plan");
    if (info.project.name.endsWith("en"))
      await page.locator("#language").click();
    if (info.project.name.includes("dark"))
      await page.locator("#theme").click();
    const panel = page.locator("sax-power-vue-panel");
    const link = panel.locator(
      ".overview-links a[href$='/verbrauchsprognose']",
    );
    await expect(link).toContainText("07:15");
    for (const width of info.project.name.startsWith("mobile")
      ? mobile
      : desktop) {
      // The cards use container queries. Resize the HA panel directly to
      // avoid slow window resizes on the macOS runner.
      const actualWidth = await panel.evaluate((element, width) => {
        (element as HTMLElement).style.width = `${width}px`;
        return element.clientWidth;
      }, width);
      expect(actualWidth).toBe(width);
      const size = await link.boundingBox();
      expect(
        await link
          .locator(".overview-value")
          .evaluate((el) => el.scrollWidth - el.clientWidth),
        String(width),
      ).toBeLessThanOrEqual(1);
      expect(
        await panel.evaluate((el) => el.scrollWidth - el.clientWidth),
      ).toBeLessThanOrEqual(1);
      if (width <= 390) expect(size!.height).toBeLessThanOrEqual(76);
      const layout = await overviewLayout(panel);
      await readings(panel, {
        demo_charge_power: "0",
        demo_discharge_power: "530",
      });
      await expect(panel.locator(".overview-output")).toContainText("530 W");
      await expect(link).toContainText("07:15");
      expect(await link.boundingBox()).toEqual(size);
      expect(await overviewLayout(panel)).toEqual(layout);
      await readings(panel, {
        demo_charge_power: "1820",
        demo_discharge_power: "0",
      });
      await expect(panel.locator(".overview-output")).toContainText(
        /1[,.]82 kW/,
      );
      expect(await overviewLayout(panel)).toEqual(layout);
    }
    await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  });
}

test("all battery images share live routes, with net EV supply and reduced motion @webkit", async ({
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

test("first setup can be completed and reopened without enabling charging @logic", async ({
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

test("setup without a tariff uses the existing time window and leaves the switch off @logic", async ({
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

test("read-only users see the diagram without the admin assistant or editor @logic", async ({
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
