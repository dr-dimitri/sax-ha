import { expect, test, type Locator, type TestInfo } from "@playwright/test";
import type { HomeAssistant, TariffProfile } from "../src/types";

test("the charging plan follows the confirmed master switch while the bridge sensor still reports its previous plan", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  await page.goto("/sax-power-vue/laden?bridge-plan");
  if (english) await page.locator("#language").click();
  const panel = page.locator("sax-power-vue-panel");
  const master = panel.locator(".electricity-activation").getByRole("switch");
  const plan = panel.locator(".electricity-plan");
  const disabled = plan.getByText(
    english
      ? "Automatic grid charging is off."
      : "Automatische Netzladung ist ausgeschaltet.",
    { exact: true },
  );
  const scheduled = plan.locator(".charge-plan--scheduled");
  await expect(master).toBeChecked();
  await expect(scheduled).toBeVisible();
  for (const enabled of [false, true]) {
    await page.locator("#hold-action").click();
    await master.click();
    await expect(master).toBeDisabled();
    await expect(master).toBeChecked({ checked: !enabled });
    await expect(scheduled).toBeVisible({ visible: !enabled });
    await expect(disabled).toBeVisible({ visible: enabled });
    await page.locator("#release-action").click();
    await expect(master).toBeChecked({ checked: enabled });
    await expect(scheduled).toBeVisible({ visible: enabled });
    await expect(disabled).toBeVisible({ visible: !enabled });
    if (!enabled) {
      await expect(plan).not.toContainText(
        english ? "Grid charge planned" : "Netzladung im Niedertarif",
      );
      await expect(plan.locator(".charge-plan__target")).toHaveCount(0);
      await expect(plan.locator(".charge-plan__forecast")).toContainText(
        "800 W",
      );
      await expect(panel.locator(".electricity-pv-summary")).toBeVisible();
    }
  }
});

test("confirmed charging decisions update only the colored heading suffix", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  await page.goto("/sax-power-vue/laden?bridge-plan");
  if (english) await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
  const panel = page.locator("sax-power-vue-panel");
  const card = panel.locator(".charge-plan");
  const heading = card.locator("h2");
  const suffix = heading.locator(".charge-plan__demand");
  const scheduled = {
    charge_start: "2026-09-13T23:00:00Z",
    charge_end: "2026-09-14T00:00:00Z",
    pv_start: "2026-09-14T05:00:00Z",
    target_soc: 60,
    shortfall_kwh: 0,
  };
  const evaluated = {
    ...scheduled,
    completed_at: scheduled.charge_end,
    completion_evaluated_at: "2026-09-14T00:02:00Z",
  };
  const charging = {
    ...scheduled,
    charging_active: true,
    charging_power_w: 1450,
    charging_target_soc: 60,
    charging_max_soc: 80,
    charging_remaining_seconds: 3661,
  };
  const cases: [string, Record<string, unknown>, string][] = [
    ["not_needed", {}, "not-needed"],
    ["planned", scheduled, "needed"],
    ["charging", scheduled, "needed"],
    ["charging", { ...charging, charging_active: false }, "needed"],
    ["charging", charging, "charging"],
    ["off", charging, "charging"],
    ["waiting_for_data", charging, "unknown"],
    ["paused", scheduled, "needed"],
    ["paused", {}, "unknown"],
    ["insufficient", { ...evaluated, shortfall_kwh: 0.56 }, "needed"],
    ["off", scheduled, "off"],
    [
      "waiting_for_data",
      { ...evaluated, completion_evaluated_at: null, shortfall_kwh: null },
      "unknown",
    ],
    ["complete", evaluated, "not-needed"],
    ["complete", { ...evaluated, shortfall_kwh: 0.56 }, "unknown"],
    ["complete", { ...evaluated, post_charge_status: "unknown" }, "unknown"],
    [
      "complete",
      { ...evaluated, post_charge_status: "not_needed" },
      "not-needed",
    ],
    ["complete", { ...evaluated, post_charge_status: "needed" }, "needed"],
    ["unavailable", charging, "unavailable"],
  ];
  const labels: Record<string, string> = english
    ? {
        "not-needed": "No charging needed",
        needed: "Charging likely needed",
        charging: "Charging in progress",
        unknown: "Charging need unknown",
        unavailable: "Plan status unavailable",
      }
    : {
        "not-needed": "Keine Ladung nötig",
        needed: "Ladung voraussichtlich nötig",
        charging: "Ladung läuft",
        unknown: "Ladebedarf offen",
        unavailable: "Planstatus unbekannt",
      };
  for (const [state, attributes, demand] of cases) {
    await panel.evaluate(
      (element, next) => {
        const host = element as HTMLElement & { hass: HomeAssistant };
        const entityId = "sensor.demo_bridge_charge_plan";
        host.hass = {
          ...host.hass,
          states: {
            ...host.hass.states,
            [entityId]: {
              entity_id: entityId,
              state: next.state,
              attributes: next.attributes,
            },
          },
        };
      },
      { state, attributes },
    );
    if (state === "planned") {
      await expect(card.locator(".status-metric")).toHaveText(/01:00 – 02:00/);
      await expect(card.locator(".status-caption")).toContainText(
        english ? "Planned" : "geplant",
      );
      continue;
    }
    if (demand === "off") {
      await expect(heading).toHaveText(
        english ? "Charging plan" : "Ladeplanung",
      );
      await expect(suffix).toHaveCount(0);
      continue;
    }
    await expect(heading).toHaveText(
      `${english ? "Charging plan" : "Ladeplanung"}: ${labels[demand]}`,
    );
    await expect(suffix).toHaveClass(
      `charge-plan__demand charge-plan__demand--${demand === "unavailable" ? "unknown" : demand}`,
    );
    await expect(suffix).toHaveAttribute("aria-live", "polite");
    const colors = await suffix.evaluate((element) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const context = canvas.getContext("2d")!;
      function rgb(value: string) {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = value;
        context.fillRect(0, 0, 1, 1);
        return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
      }
      return {
        suffix: rgb(getComputedStyle(element).color),
        heading: rgb(getComputedStyle(element.parentElement!).color),
        card: rgb(getComputedStyle(element.closest(".charge-plan")!).color),
        background: rgb(
          getComputedStyle(element.closest(".status-card")!).backgroundColor,
        ),
      };
    });
    expect(colors.heading).toEqual(colors.card);
    {
      const [red, green, blue] = colors.suffix;
      if (demand === "not-needed") {
        expect(green).toBeGreaterThan(red);
        expect(green).toBeGreaterThan(blue);
      } else if (demand === "needed" || demand === "charging") {
        expect(blue).toBeGreaterThan(red);
        expect(blue).toBeGreaterThan(green);
      } else {
        expect(red).toBeGreaterThan(green);
        expect(green).toBeGreaterThan(blue);
      }
      const luminance = (color: number[]) =>
        color.reduce((sum, channel, index) => {
          const value = channel / 255;
          const linear =
            value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
          return sum + linear * [0.2126, 0.7152, 0.0722][index];
        }, 0);
      const foreground = luminance(colors.suffix);
      const background = luminance(colors.background);
      expect(
        (Math.max(foreground, background) + 0.05) /
          (Math.min(foreground, background) + 0.05),
      ).toBeGreaterThanOrEqual(4.5);
    }
  }
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("acknowledged charging replaces the forecast with a live estimate and returns to the current decision after stopping", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  await page.goto("/sax-power-vue/laden?bridge-plan");
  if (english) await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
  const panel = page.locator("sax-power-vue-panel");
  const card = panel.locator(".charge-plan");
  const active = {
    charging_active: true,
    charging_power_w: 1450,
    charging_target_soc: 60,
    charging_max_soc: 80,
    charging_remaining_seconds: 3661,
  };
  const stopped = {
    charging_active: false,
    charging_remaining_seconds: null,
    completed_at: "2026-09-14T00:00:00Z",
    completion_evaluated_at: "2026-09-14T00:02:00Z",
    shortfall_kwh: 0,
    pv_start: "2026-09-14T05:00:00Z",
    post_charge_status: "unknown",
  };
  async function publish(state: string, attributes: Record<string, unknown>) {
    await panel.evaluate(
      (element, next) => {
        const host = element as HTMLElement & { hass: HomeAssistant };
        const entityId = "sensor.demo_bridge_charge_plan";
        host.hass = {
          ...host.hass,
          states: {
            ...host.hass.states,
            [entityId]: { entity_id: entityId, ...next },
          },
        };
      },
      { state, attributes },
    );
  }
  await publish("charging", { ...active, charging_active: false });
  await expect(card).toContainText(
    english ? "Charging power not yet confirmed" : "Ladefluss noch unbestätigt",
  );
  await expect(card).not.toContainText(
    english ? "Charging in progress" : "Ladung läuft",
  );
  for (const state of ["charging", "off"]) {
    await publish(state, active);
    await expect(card.locator("h2")).toHaveText(
      english
        ? "Charging plan: Charging in progress"
        : "Ladeplanung: Ladung läuft",
    );
    await expect(card).toContainText(
      english ? "1 hour 2 minutes" : "1 Stunde 2 Minuten",
    );
    await expect(card).toContainText(english ? "1,450 W" : "1.450 W");
    await expect(card).toContainText(english ? "target 60%" : "Ladeziel 60 %");
    await expect(card).toContainText(
      english ? "grid charging limit 80%" : "Netzladegrenze 80 %",
    );
    await expect(card).not.toContainText("800 W");
    await expect(card).not.toContainText("14.09.2026");
    await verifyCardGeometry(card);
  }
  await attachScreenshot(
    card,
    testInfo,
    "charging-progress",
    page.viewportSize()!.width,
  );
  await publish("charging", {
    ...active,
    charging_remaining_seconds: null,
  });
  await expect(card).toContainText(
    english ? "remaining time unknown" : "Restdauer unbekannt",
  );
  await expect(card).not.toContainText(english ? "0 minutes" : "0 Minuten");
  await publish("complete", stopped);
  await expect(card.locator(".charge-plan__demand--unknown")).toBeVisible();
  await expect(card).toContainText(
    english
      ? "Demand after charging is assessed from fresh consumption readings"
      : "Nach Ladeende wird der Bedarf mit neuen Verbrauchsdaten geprüft",
  );
  await expect(card).not.toContainText("800 W");
  for (const [status, css] of [
    ["not_needed", "not-needed"],
    ["needed", "needed"],
  ]) {
    await publish("complete", {
      ...stopped,
      post_charge_status: status,
      post_charge_forecast_attributes: {
        observation_minutes: 1.5,
        average_discharge_w: 321,
        observed_at: "2026-09-14T00:03:30Z",
        discharge_at:
          status === "not_needed"
            ? "2026-09-14T10:30:00Z"
            : "2026-09-14T08:30:00Z",
        pv_start: "2026-09-14T09:00:00Z",
      },
    });
    await expect(card.locator(`.charge-plan__demand--${css}`)).toBeVisible();
    await expect(card).toContainText("321 W");
    await expect(card).toContainText(english ? "over 2 min" : "über 2 min");
    await expect(card).not.toContainText("800 W");
    await expect(card).toContainText("11:00");
    await expect(card).not.toContainText("07:00");
    await expect(card).not.toContainText(
      english ? "Charging in progress" : "Ladung läuft",
    );
    await expect(card).not.toContainText(
      english ? "1 hour 2 minutes" : "1 Stunde 2 Minuten",
    );
    await verifyCardGeometry(card);
  }
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("matching forecast and no-charge plan form one permanently visible description", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  await page.goto("/sax-power-vue/laden?bridge-plan");
  if (english) await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
  const panel = page.locator("sax-power-vue-panel");
  await panel.evaluate((element) => {
    const host = element as HTMLElement & { hass: HomeAssistant };
    const observation = { observation_minutes: 7.3, average_discharge_w: 342 };
    const planId = "sensor.demo_bridge_charge_plan";
    const forecastId = "sensor.demo_discharge_forecast";
    const original = host.hass.callWS!;
    host.hass = {
      ...host.hass,
      callWS: async <T>(
        request: Readonly<Record<string, unknown>>,
      ): Promise<T> => {
        const result = await original<T>(request);
        if (request.type !== "sax_power/dashboard/tariff/get") return result;
        const profile = result as TariffProfile;
        return {
          ...profile,
          profiles: {
            ...profile.profiles,
            time_of_use: {
              ...profile.profiles!.time_of_use,
              pv_sensor: "sensor.pv_forecast",
            },
          },
        } as T;
      },
      states: {
        ...host.hass.states,
        [planId]: {
          ...host.hass.states[planId]!,
          state: "not_needed",
          attributes: {
            ...observation,
            discharge_at: "2026-10-11T11:46:00Z",
            pv_start: "2026-10-11T06:00:00Z",
          },
        },
        [forecastId]: {
          ...host.hass.states[forecastId]!,
          state: "2026-10-11T11:46:00Z",
          attributes: observation,
        },
      },
    };
  });
  await panel.locator("nav a[href$='/stromtarif']").click();
  const prices = panel.locator(".tariff-plan");
  await prices.locator("header .editor-actions > button:first-child").click();
  await prices
    .getByRole("button", {
      name: english ? "Cancel" : "Abbrechen",
      exact: true,
    })
    .last()
    .click();
  await panel.locator("nav a[href$='/laden']").click();
  await expect(panel.locator(".electricity-pv-summary dd")).toHaveText(
    english ? "12.4 kWh" : "12,4 kWh",
  );
  const card = panel.locator(".charge-plan");
  await expect(card).toBeVisible();
  await expect(card.locator("h2, h3")).toHaveText([
    english
      ? "Charging plan: No charging needed"
      : "Ladeplanung: Keine Ladung nötig",
  ]);
  await expect(card.locator("p")).toHaveCount(1);
  const content = await card.innerText();
  expect(content.match(/342 W/g)).toHaveLength(1);
  expect(content.match(/13:46/g)).toHaveLength(1);
  expect(content).toContain(english ? "over 7 min" : "über 7 min");
  expect(await card.locator("p").innerText()).not.toMatch(
    /no (grid )?charging (is )?needed|Keine Ladung nötig|Netzladung ist nicht erforderlich/i,
  );
  expect(
    content.match(english ? /11 Oct 2026/g : /11\.10\.2026/g),
  ).toHaveLength(1);
  expect(content).toContain("08:00");
  expect(content).not.toContain(
    english ? "An estimate based on measured" : "Schätzung aus dem gemessenen",
  );
  await expect(
    panel.locator("details.electricity-plan, .electricity-plan > summary"),
  ).toHaveCount(0);
  await verifyCardGeometry(card);
  await panel.screenshot({ path: testInfo.outputPath("combined-plan.png") });
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("completion and missing assessment remain distinct after a forecast gap", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  const mobile = testInfo.project.name.startsWith("mobile");
  await page.goto("/sax-power-vue/laden?bridge-plan");
  if (english) await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
  const panel = page.locator("sax-power-vue-panel");
  const card = panel.locator(".charge-plan");
  await expect(card).toBeVisible();
  await page.setViewportSize({ width: mobile ? 320 : 1440, height: 1000 });

  for (const state of ["waiting_for_data", "insufficient", "complete"]) {
    await panel.evaluate((element, state) => {
      const host = element as HTMLElement & { hass: HomeAssistant };
      const entityId = "sensor.demo_bridge_charge_plan";
      const previous = host.hass.states[entityId];
      host.hass = {
        ...host.hass,
        states: {
          ...host.hass.states,
          [entityId]: {
            ...previous,
            state,
            attributes: {
              ...previous.attributes,
              completed_at: "2026-09-14T00:00:00Z",
              completion_evaluated_at:
                state === "waiting_for_data" ? null : "2026-09-14T00:02:00Z",
              shortfall_kwh:
                state === "waiting_for_data"
                  ? null
                  : state === "insufficient"
                    ? 0.56
                    : 0,
              reason:
                state === "insufficient"
                  ? "charge_shortfall"
                  : "measurements_missing",
              data_gap_reason: "pv_start_missing",
            },
          },
        },
      };
    }, state);
    await expect(card).toContainText(
      english
        ? "solar forecast was temporarily"
        : "fehlte zeitweise die PV-Prognose",
    );
    if (state === "waiting_for_data") {
      await expect(card).toContainText(
        english
          ? "shortfall is unknown"
          : "Fehlmenge ohne aktuelle Batteriedaten noch unbekannt",
      );
      await expect(card).not.toContainText("0,00 kWh");
      await expect(card).not.toContainText("0.00 kWh");
    } else if (state === "insufficient") {
      await expect(card).toContainText(
        english ? "0.56 kWh" : "fehlen voraussichtlich 0,56 kWh",
      );
      await expect(card).not.toContainText(
        english ? "charging is planned" : "Aufladung im Niedertarif ist",
      );
    } else {
      await expect(card).toContainText(
        english ? "Grid charging ended" : "Netzladung beendet",
      );
    }
    await verifyCardGeometry(card);
    await attachScreenshot(
      card,
      testInfo,
      `completion-${state}`,
      mobile ? 320 : 1440,
    );
  }
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

async function verifyCardGeometry(card: Locator) {
  const geometry = await card.evaluate((element) => {
    const bounds = element.getBoundingClientRect();
    const violations = [...element.querySelectorAll("h2, p")]
      .filter((paragraph) => {
        const style = getComputedStyle(paragraph);
        const rect = paragraph.getBoundingClientRect();
        const content = document.createRange();
        content.selectNodeContents(paragraph);
        return (
          rect.width === 0 ||
          rect.height === 0 ||
          style.visibility === "hidden" ||
          parseFloat(style.fontSize) < 13.99 ||
          style.textOverflow === "ellipsis" ||
          [...content.getClientRects()].some(
            (line) =>
              line.left < bounds.left - 1 ||
              line.right > bounds.right + 1 ||
              line.top < bounds.top - 1 ||
              line.bottom > bounds.bottom + 1,
          )
        );
      })
      .map((paragraph) => paragraph.textContent);
    return {
      left: bounds.left,
      right: bounds.right,
      pageWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
      violations,
    };
  });
  expect(geometry.left).toBeGreaterThanOrEqual(0);
  expect(geometry.right).toBeLessThanOrEqual(geometry.viewportWidth);
  expect(geometry.pageWidth).toBeLessThanOrEqual(geometry.viewportWidth);
  expect(geometry.violations).toEqual([]);
}

async function attachScreenshot(
  card: Locator,
  testInfo: TestInfo,
  state: string,
  width: number,
) {
  const screenshotPath = testInfo.outputPath(`bridge-${state}-${width}.png`);
  await card.page().screenshot({ path: screenshotPath, fullPage: true });
  await testInfo.attach(`bridge-${state}-${width}-${testInfo.project.name}`, {
    path: screenshotPath,
    contentType: "image/png",
  });
}

test("consumption-based bridge plan explains the charge and no-charge decision without obsolete controls or overflow", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const english = testInfo.project.name.endsWith("en");
  const mobile = testInfo.project.name.startsWith("mobile");
  await page.goto("/sax-power-vue/laden?bridge-plan");
  const panel = page.locator("sax-power-vue-panel");
  const plan = panel.locator(".charge-plan");
  await expect(plan).toBeVisible();
  await expect(
    panel.locator("details.electricity-plan, .electricity-plan > summary"),
  ).toHaveCount(0);
  if (english) await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
  await expect(panel.getByRole("heading", { level: 1 })).toHaveText(
    english ? "Charging" : "Laden",
  );
  const facts = panel.locator(".status-card__facts");
  await expect(plan.locator(".status-metric")).toHaveText(
    english ? "01:00 – 02:00" : "01:00 – 02:00 Uhr",
  );
  await expect(plan.locator(".status-caption")).toHaveText(
    english
      ? "14 Sept 2026 · Planned at low tariff"
      : "14.09.2026 · Im Niedertarif geplant",
  );
  await expect(facts).toContainText(english ? "over 12 min" : "über 12 min");
  await expect(facts).toContainText(
    english ? "average 800 W" : "durchschnittlich 800 W",
  );
  await expect(facts.locator("strong")).toHaveText(
    english ? ["03:15", "07:00"] : ["03:15 Uhr", "07:00 Uhr"],
  );
  await expect(plan).toContainText(english ? "Target 60%" : "Ladeziel 60 %");
  await expect(panel.locator(".time-window-control")).toHaveCount(0);
  await expect(
    panel.locator(".entity-control__name").filter({
      hasText: english ? "Grid charge min. SOC" : "Netzladung Min. SOC",
    }),
  ).toHaveCount(0);
  await expect(panel.locator(".tariff-plan")).toHaveCount(0);
  await expect(plan.getByRole("switch")).toHaveCount(0);

  for (const width of mobile ? [390, 320] : [1440, 1100]) {
    await page.setViewportSize({ width, height: mobile ? 844 : 1000 });
    await verifyCardGeometry(plan);
    await attachScreenshot(plan, testInfo, "planned", width);
  }

  await panel.evaluate((element) => {
    const host = element as HTMLElement & { hass: HomeAssistant };
    const entityId = "sensor.demo_bridge_charge_plan";
    const previous = host.hass.states[entityId];
    host.hass = {
      ...host.hass,
      states: {
        ...host.hass.states,
        [entityId]: {
          ...previous,
          state: "not_needed",
          attributes: {
            ...previous.attributes,
            discharge_at: "2026-09-14T06:00:00Z",
            charge_start: null,
            charge_end: null,
            target_soc: null,
          },
        },
      },
    };
  });
  await expect(plan.locator("h2")).toContainText(
    english
      ? "Battery forecast and plan disagree"
      : "Reichweite und Ladeplan weichen ab",
  );
  await expect(plan).toContainText(
    english
      ? "Solar power should cover consumption from 07:00"
      : "PV deckt den Verbrauch voraussichtlich ab 07:00 Uhr",
  );
  await expect(plan).not.toContainText("01:00");
  await expect(plan).not.toContainText("02:00");
  await expect(panel.locator(".time-window-control")).toHaveCount(0);
  for (const width of mobile ? [390, 320] : [1440, 1100]) {
    await page.setViewportSize({ width, height: mobile ? 844 : 1000 });
    await verifyCardGeometry(plan);
    await attachScreenshot(plan, testInfo, "not-needed", width);
  }
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  expect(errors).toEqual([]);
});
