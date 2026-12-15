import { expect, test, type Locator, type Page } from "@playwright/test";
import type { HomeAssistant, TariffProfile } from "../src/types";

for (const type of ["time_of_use", "dynamic"] as const) {
  test(`${type} price header and footer Apply share validation, pending feedback and retry`, async ({
    page,
  }, testInfo) => {
    const english = testInfo.project.name.endsWith("en");
    await page.goto("/sax-power-vue/stromtarif");
    if (english) await page.locator("#language").click();
    if (type === "dynamic") await page.locator("#tariff-dynamic").click();
    const panel = page.locator("sax-power-vue-panel");
    const prices = panel.locator(
      type === "dynamic" ? ".electricity-prices" : ".tariff-plan",
    );
    const top = prices.locator("header .editor-actions > button:first-child");
    await top.click();
    const form = prices.locator("form");
    const footer = form.locator('button[type="submit"]');
    const cancel = form.getByRole("button", {
      name: english ? "Cancel" : "Abbrechen",
      exact: true,
    });
    const apply = english ? "Apply" : "Übernehmen";
    await expect(top).toHaveText(apply);
    await expect(footer).toHaveText(apply);
    await expect(
      prices.getByRole("button", { name: apply, exact: true }),
    ).toHaveCount(2);
    const feed = form.locator(
      type === "dynamic" ? '[name="dynamic_feed"]' : '[name="feed_in_price"]',
    );
    await feed.fill("");
    await top.click();
    await expect(prices.getByRole("alert")).toBeVisible();
    await expect(feed).toBeFocused();
    await expect(feed).toHaveCSS("border-top-color", "rgb(219, 68, 55)");
    await expect(form).toBeVisible();
    await expect(page.locator("#actions")).toHaveText("Keine Aktion");
    await feed.fill(english ? "9.25" : "9,25");
    await expect(feed).not.toHaveAttribute("aria-invalid", "true");
    await expect(feed).not.toHaveCSS("border-top-color", "rgb(219, 68, 55)");
    await page.locator("#hold-action").click();
    await page.locator("#failure").click();
    await top.click();
    await expect(form).toHaveAttribute("aria-busy", "true");
    await expect(top).toBeDisabled();
    await expect(footer).toBeDisabled();
    await expect(cancel).toBeDisabled();
    await top.evaluate((button: HTMLButtonElement) => button.click());
    await footer.evaluate((button: HTMLButtonElement) => button.click());
    await cancel.evaluate((button: HTMLButtonElement) => button.click());
    await expect(panel).toHaveAttribute("data-tariff-configure-requests", "1");
    await page.locator("#release-action").click();
    await expect(panel.getByRole("alert")).toBeVisible();
    await expect(form).toHaveAttribute("aria-busy", "false");
    await expect(feed).toHaveValue(english ? "9.25" : "9,25");
    await expect(top).toBeEnabled();
    await expect(footer).toBeEnabled();
    await footer.click();
    await expect(form).toHaveCount(0);
    await expect(top).toHaveText(english ? "Edit" : "Bearbeiten");
    await expect(panel).toHaveAttribute("data-tariff-configure-requests", "2");
    await expect(page.locator("#actions")).toContainText(
      '"feed_in_price_ct_kwh":9.25',
    );
  });
}

test("missing window price has a local error, focus and a themed border until corrected @webkit", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  await page.goto("/sax-power-vue/stromtarif");
  if (english) await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
  const panel = page.locator("sax-power-vue-panel");
  await panel.evaluate((host) =>
    (host as HTMLElement).style.setProperty(
      "--error-color",
      "rgb(224, 56, 76)",
    ),
  );
  const tariff = panel.locator(".tariff-plan");
  await tariff.locator("header button").first().click();
  await tariff.locator(".tariff-plan__remove").last().click();
  const base = tariff.locator('[name="base_price"]');
  const end = tariff.locator(".tariff-plan__time").last();
  const price = tariff.locator(".tariff-plan__price");
  const save = tariff.locator('button[type="submit"]');
  await base.fill("26,00");
  await end.fill("05:00");
  await tariff.locator('[name="feed_in_price"]').fill("7,75");
  await price.fill("");
  await save.click();
  const message = english
    ? "Time window 1: Enter an import price."
    : "Zeitfenster 1: Bitte einen Arbeitspreis eingeben.";
  await expect(tariff.getByRole("alert")).toHaveText(message);
  await expect(price).toHaveAccessibleDescription(message);
  await expect(price).toBeFocused();
  await expect(tariff.locator('[aria-invalid="true"]')).toHaveCount(1);
  const red = "rgb(224, 56, 76)";
  await expect(price).toHaveCSS("border-top-color", red);
  await expect(base).not.toHaveCSS("border-top-color", red);
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  await price.fill("17.555");
  await base.fill("");
  await end.fill("05");
  await save.click();
  await expect(base).toBeFocused();
  for (const field of [base, end, price])
    await expect(field).toHaveCSS("border-top-color", red);
  await base.fill("26,00");
  await end.fill("0500");
  await price.fill("17,55");
  await expect(tariff.getByRole("alert")).toHaveCount(0);
  await expect(price).not.toHaveCSS("border-top-color", red);
  await save.click();
  await expect(page.locator("#actions")).toContainText(
    '"start":"00:00:00","end":"05:00:00","price_ct_kwh":17.55',
  );
  await expect(panel).toHaveAttribute("data-tariff-configure-requests", "1");
});

async function enterTime(page: Page, field: Locator, time: string) {
  const [hour, minute] = time.split(":");
  await field.fill("");
  await field.pressSequentially(hour);
  await expect(field).toHaveValue(hour);
  // A live HA update must preserve the visible, partly entered time.
  await page.evaluate(() => {
    const panel = document.querySelector(
      "sax-power-vue-panel",
    ) as HTMLElement & {
      hass: HomeAssistant;
    };
    const id = "sensor.demo_soc";
    panel.hass = {
      ...panel.hass,
      states: {
        ...panel.hass.states,
        [id]: { ...panel.hass.states[id], state: "64" },
      },
    };
  });
  await expect(field).toBeFocused();
  await expect(field).toHaveValue(hour);
  await field.pressSequentially(`:${minute}`);
  await expect(field).toHaveValue(time);
}

test("two separate low tariffs accept keyboard entry while HA states update @webkit @logic", async ({
  page,
}) => {
  await page.goto("/sax-power-vue/stromtarif");
  const tariff = page.locator("sax-power-vue-panel .tariff-plan");
  await tariff.getByRole("button", { name: "Bearbeiten", exact: true }).click();
  await tariff.locator('[name="base_price"]').fill("26");
  while (await tariff.locator(".tariff-plan__window").count())
    await tariff.locator(".tariff-plan__remove").last().click();
  for (const [start, end] of [
    ["00:00", "04:59"],
    ["12:30", "15:30"],
  ]) {
    await tariff
      .getByRole("button", { name: "+ Zeitfenster hinzufügen", exact: true })
      .click();
    const row = tariff.locator(".tariff-plan__window").last();
    const fields = row.locator(".tariff-plan__time");
    await enterTime(page, fields.nth(0), start);
    await enterTime(page, fields.nth(1), end);
    await row.locator(".tariff-plan__price").fill("16");
  }
  await tariff
    .locator(".tariff-plan__header")
    .getByRole("button", { name: "Übernehmen", exact: true })
    .click();
  await expect(tariff.locator("form")).toHaveCount(0);
  await expect(tariff.getByRole("alert")).toHaveCount(0);
  await expect(page.locator("#actions")).toContainText(
    '"start":"00:00:00","end":"04:59:00"',
  );
  await expect(page.locator("#actions")).toContainText(
    '"start":"12:30:00","end":"15:30:00"',
  );
});

test("partial hours stay visibly incomplete and numeric times normalize on blur @webkit @logic", async ({
  page,
}) => {
  await page.goto("/sax-power-vue/stromtarif");
  const tariff = page.locator("sax-power-vue-panel .tariff-plan");
  await tariff.getByRole("button", { name: "Bearbeiten", exact: true }).click();
  await tariff.locator(".tariff-plan__remove").last().click();
  await tariff.locator(".tariff-plan__time").nth(1).fill("04:59");
  await tariff
    .getByRole("button", { name: "+ Zeitfenster hinzufügen", exact: true })
    .click();
  const row = tariff.locator(".tariff-plan__window").last();
  const start = row.locator(".tariff-plan__time").nth(0);
  const end = row.locator(".tariff-plan__time").nth(1);
  await expect(start).toHaveAttribute("type", "text");
  await expect(start).toHaveAttribute("placeholder", "HH:MM");
  await start.pressSequentially("12");
  await end.fill("15:30");
  await row.locator(".tariff-plan__price").fill("16");
  await expect(start).toHaveValue("12");
  const save = tariff
    .locator(".tariff-plan__header")
    .getByRole("button", { name: "Übernehmen", exact: true });
  await save.click();
  await expect(tariff.getByRole("alert")).toContainText("Zeitfenster 2");
  await expect(start).toBeFocused();
  await expect(start).toHaveValue("12");
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  await start.pressSequentially("30");
  await expect(start).toHaveValue("1230");
  await start.press("Tab");
  await expect(start).toHaveValue("12:30");
  await expect(tariff.getByRole("alert")).toHaveCount(0);
  await page.locator("#failure").click();
  await save.click();
  await expect(tariff.getByRole("alert")).toContainText("nicht gespeichert");
  await expect(start).toHaveValue("12:30");
  await expect(end).toHaveValue("15:30");
  await save.click();
  await expect(tariff.locator("form")).toHaveCount(0);
  await expect(page.locator("#actions")).toContainText(
    '"start":"12:30:00","end":"15:30:00"',
  );
});

for (const notification of ["change", "submit"] as const) {
  // Cover a DOM value committed without an input event as well as real typing.
  test(`time values committed through ${notification} are saved from the visible fields @webkit @logic`, async ({
    page,
  }) => {
    await page.goto("/sax-power-vue/stromtarif");
    const tariff = page.locator("sax-power-vue-panel .tariff-plan");
    await tariff
      .getByRole("button", { name: "Bearbeiten", exact: true })
      .click();
    await tariff.locator(".tariff-plan__remove").last().click();
    await tariff.locator(".tariff-plan__time").nth(1).fill("04:59");
    await tariff
      .getByRole("button", { name: "+ Zeitfenster hinzufügen", exact: true })
      .click();
    const row = tariff.locator(".tariff-plan__window").last();
    await row.locator(".tariff-plan__price").fill("18");
    await row.locator(".tariff-plan__time").evaluateAll((fields, event) => {
      for (const [index, field] of fields.entries()) {
        (field as HTMLInputElement).value = ["12:30", "14:30"][index];
        if (event === "change")
          field.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }, notification);
    await expect(row.locator(".tariff-plan__time").nth(0)).toHaveValue("12:30");
    await expect(row.locator(".tariff-plan__time").nth(1)).toHaveValue("14:30");
    await tariff
      .locator(".tariff-plan__header")
      .getByRole("button", { name: "Übernehmen", exact: true })
      .click();
    await expect(tariff.locator("form")).toHaveCount(0);
    await expect(tariff.getByRole("alert")).toHaveCount(0);
    await expect(page.locator("#actions")).toContainText(
      '"start":"12:30:00","end":"14:30:00"',
    );
  });
}

// REQ-VUE-TARIFF-EDITOR: exercise the bundled UI against the simulated HA API.
test("tariff editor saves cents explicitly and remains compact after editing on desktop and mobile @matrix", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/sax-power-vue/stromtarif");
  if (english) await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
  const panel = page.locator("sax-power-vue-panel");
  const tariff = panel.locator(".tariff-plan");
  await expect(tariff).toBeVisible();
  await expect(tariff.locator("form")).toHaveCount(0);
  const compactHeight = (await tariff.boundingBox())!.height;
  const edit = tariff.getByRole("button", {
    name: english ? "Edit" : "Bearbeiten",
    exact: true,
  });
  if (testInfo.project.name.startsWith("mobile")) {
    await page.setViewportSize({ width: 320, height: 844 });
    expect((await edit.boundingBox())!.height).toBeLessThanOrEqual(48);
  }
  await edit.click();
  const base = tariff.locator('[name="base_price"]');
  const feed = tariff.locator('[name="feed_in_price"]');
  await expect(base).toBeFocused();
  await expect(base).toHaveValue(english ? "32.00" : "32,00");
  await expect(tariff.locator(".tariff-plan__window")).toHaveCount(2);
  await expect(tariff.locator(".tariff-plan__time").first()).toHaveAttribute(
    "inputmode",
    "numeric",
  );
  await base.fill("31,25");
  await feed.fill("8.12");
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  const add = tariff.getByRole("button", {
    name: english ? "+ Add time window" : "+ Zeitfenster hinzufügen",
    exact: true,
  });
  await add.click();
  const last = tariff.locator(".tariff-plan__window").last();
  await last.locator(".tariff-plan__time").nth(0).fill("22:00");
  await last.locator(".tariff-plan__time").nth(1).fill("03:00");
  await last.locator(".tariff-plan__price").fill("-2,50");
  const save = tariff.locator(".tariff-plan__header").getByRole("button", {
    name: english ? "Apply" : "Übernehmen",
    exact: true,
  });
  await save.click();
  await expect(tariff.getByRole("alert")).toContainText(
    english ? "overlap" : "überschneiden",
  );
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  await last.locator(".tariff-plan__time").nth(1).fill("00:00");
  for (const width of testInfo.project.name.startsWith("mobile")
    ? [390, 320]
    : [1440, 1100]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(save).toBeVisible();
    if (width <= 400) {
      const fields = tariff.locator("input:visible,select:visible");
      for (const field of await fields.all()) {
        const box = (await field.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(box.width).toBeGreaterThanOrEqual(150);
      }
    }
    await testInfo.attach(`tariff-editor-${width}-${testInfo.project.name}`, {
      body: await page.screenshot({ fullPage: true }),
      contentType: "image/png",
    });
  }
  await page.locator("#failure").click();
  await save.click();
  await expect(tariff.getByRole("alert")).toContainText(
    english ? "not saved" : "nicht gespeichert",
  );
  await expect(base).toHaveValue("31,25");
  await save.click();
  await expect(tariff.locator("form")).toHaveCount(0);
  await expect(edit).toBeFocused();
  await expect(panel.locator(".electricity-current-price")).toContainText(
    english ? "31.25 ct/kWh" : "31,25 ct/kWh",
  );
  await expect(tariff).toContainText(english ? "-2.50 ct/kWh" : "-2,50 ct/kWh");
  await expect(page.locator("#actions")).toContainText(
    '"base_price_ct_kwh":31.25',
  );
  await page.setViewportSize(
    testInfo.project.use.viewport ?? { width: 1440, height: 1000 },
  );
  expect((await tariff.boundingBox())!.height).toBeLessThan(compactHeight + 90);
  await edit.click();
  await base.fill("99");
  await tariff
    .getByRole("button", {
      name: english ? "Cancel" : "Abbrechen",
      exact: true,
    })
    .last()
    .click();
  await expect(edit).toBeFocused();
  await expect(tariff).not.toContainText("99,00");
  await expect(panel.locator(".electricity-current-price")).toContainText(
    english ? "31.25" : "31,25",
  );
  expect(
    await panel.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await panel.locator("nav a[href='/sax-power-vue/ersparnis']").click();
  await expect(tariff).toHaveCount(0);
  await panel.locator("nav a[href$='/stromtarif']").click();
  await expect(panel.locator(".electricity-current-price")).toContainText(
    english ? "31.25 ct/kWh" : "31,25 ct/kWh",
  );
  await edit.click();
  await expect(base).toHaveValue(english ? "31.25" : "31,25");
  expect(errors).toEqual([]);
});

// REQ-VUE-ELECTRICITY-TARIFF / #244: the backend owns the PV-source guard.
test("active consumption plan keeps the tariff draft after a required PV source rejection", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/sax-power-vue/stromtarif?bridge-plan");
  if (english) await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
  const panel = page.locator("sax-power-vue-panel");
  const tariff = panel.locator(".tariff-plan");
  await expect(tariff).toBeVisible();
  await page.evaluate(() => {
    const panel = document.querySelector(
      "sax-power-vue-panel",
    ) as HTMLElement & { hass: HomeAssistant };
    const original = panel.hass.callWS!;
    const source = "sensor.demo_pv_start";
    panel.hass = {
      ...panel.hass,
      states: {
        ...panel.hass.states,
        [source]: {
          entity_id: source,
          state: "2026-09-14T07:00:00+02:00",
          attributes: { friendly_name: "PV start", device_class: "timestamp" },
        },
      },
      callWS: async <T>(
        request: Readonly<Record<string, unknown>>,
      ): Promise<T> => {
        if (request.type === "sax_power/dashboard/tariff/get") {
          const result = await original<TariffProfile>(request);
          return {
            ...result,
            profiles: {
              ...result.profiles,
              time_of_use: {
                ...result.profiles!.time_of_use,
                pv_sensor: source,
              },
            },
          } as T;
        }
        if (
          request.type === "sax_power/dashboard/tariff/configure" &&
          (request.profile as { pv_sensor?: string | null } | undefined)
            ?.pv_sensor === null &&
          panel.hass.states["switch.demo_bridge_charge_enabled"]?.state === "on"
        ) {
          panel.dataset.rejectedTariff = JSON.stringify(request);
          throw { code: "bridge_pv_start_required" };
        }
        return original<T>(request);
      },
    };
  });
  await tariff
    .getByRole("button", { name: english ? "Edit" : "Bearbeiten", exact: true })
    .click();
  const source = tariff.locator(".sensor-picker select");
  await expect(tariff.locator(".sensor-picker")).toContainText(
    english ? "(required)" : "(erforderlich)",
  );
  await expect(source).toHaveValue("sensor.demo_pv_start");
  await source.selectOption("");
  const base = tariff.locator('[name="base_price"]');
  await base.fill(english ? "31.25" : "31,25");
  const windowPrice = tariff
    .locator(".tariff-plan__window .tariff-plan__price")
    .first();
  await windowPrice.fill(english ? "17.75" : "17,75");
  const save = tariff.locator(".tariff-plan__header").getByRole("button", {
    name: english ? "Apply" : "Übernehmen",
    exact: true,
  });
  await save.click();
  await expect(tariff.getByRole("alert")).toContainText(
    english
      ? "Choose a source or turn off this charging plan first."
      : "Wähle eine Quelle oder schalte diese Ladeplanung zuerst aus.",
  );
  await expect(base).toHaveValue(english ? "31.25" : "31,25");
  await expect(windowPrice).toHaveValue(english ? "17.75" : "17,75");
  await expect(source).toHaveValue("");
  await expect(source).toBeFocused();
  await expect(source).toHaveAttribute("aria-invalid", "true");
  await expect(source).toHaveCSS("border-top-color", "rgb(219, 68, 55)");
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  expect(
    await panel.evaluate(
      (element) =>
        JSON.parse((element as HTMLElement).dataset.rejectedTariff!).profile
          .pv_sensor,
    ),
  ).toBeNull();
  await source.selectOption("sensor.demo_pv_start");
  await expect(source).not.toHaveAttribute("aria-invalid", "true");
  await save.click();
  await expect(tariff.locator("form")).toHaveCount(0);
  await expect(page.locator("#actions")).toContainText(
    '"pv_sensor":"sensor.demo_pv_start"',
  );
  expect(
    await panel.evaluate(
      (element) =>
        (element as HTMLElement & { hass: HomeAssistant }).hass.states[
          "switch.demo_bridge_charge_enabled"
        ]?.state,
    ),
  ).toBe("on");
  expect(errors).toEqual([]);
});

for (const type of ["time_of_use", "dynamic"] as const) {
  test(`${type} PV yield distinguishes waiting and failure while preserving the independent plan`, async ({
    page,
  }, testInfo) => {
    const english = testInfo.project.name.endsWith("en");
    await page.goto("/sax-power-vue/stromtarif?bridge-plan");
    if (english) await page.locator("#language").click();
    if (type === "dynamic") await page.locator("#tariff-dynamic").click();
    await page.evaluate((type) => {
      const panel = document.querySelector(
        "sax-power-vue-panel",
      ) as HTMLElement & { hass: HomeAssistant };
      const original = panel.hass.callWS!;
      const source = "sensor.pv_forecast";
      panel.hass = {
        ...panel.hass,
        states: {
          ...panel.hass.states,
          [source]: {
            entity_id: source,
            state: "unavailable",
            attributes: {
              friendly_name: "PV-Ertragsprognose Prognose heute",
              unit_of_measurement: "kWh",
            },
          },
        },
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
              [type]: { ...profile.profiles![type], pv_sensor: source },
            },
          } as T;
        },
      };
    }, type);
    const panel = page.locator("sax-power-vue-panel");
    const prices = panel.locator(
      type === "dynamic" ? ".electricity-prices" : ".tariff-plan",
    );
    await prices.locator("header .editor-actions > button:first-child").click();
    await prices
      .getByRole("button", {
        name: english ? "Cancel" : "Abbrechen",
        exact: true,
      })
      .last()
      .click();
    await panel.locator("nav a[href$='/laden']").click();
    const plan = panel.locator(".electricity-rules");
    const value = plan.locator(".electricity-pv-summary dd");
    await expect(plan.locator(".electricity-pv-summary dt")).toHaveText(
      english ? "Solar yield forecast" : "PV-Ertragsprognose",
    );
    await expect(plan.locator("summary")).toHaveCount(0);
    await expect(value).toBeVisible();
    await expect(value).toHaveText(english ? "12.4 kWh" : "12,4 kWh");
    await expect(value).not.toContainText("PV-Ertragsprognose");
    const chargingPlan = panel.locator(".electricity-activation");
    const description =
      type === "time_of_use" ? await chargingPlan.innerText() : null;
    if (description) expect(description).toContain("07:00");
    for (const status of ["waiting", "error"]) {
      await panel.evaluate((element, status) => {
        const host = element as HTMLElement & { hass: HomeAssistant };
        const id = "sensor.demo_charging_pv_forecast";
        host.hass = {
          ...host.hass,
          states: {
            ...host.hass.states,
            [id]: {
              ...host.hass.states[id],
              state: "unknown",
              attributes: {
                ...host.hass.states[id].attributes,
                reading_status: status,
              },
            },
          },
        };
      }, status);
      await expect(value).toHaveText(
        status === "waiting"
          ? english
            ? "Waiting for yield data …"
            : "Warte auf Ertragswert …"
          : english
            ? "Yield data currently unavailable"
            : "Ertragswert derzeit nicht abrufbar",
      );
      if (description)
        await expect(chargingPlan).toHaveText(description, {
          useInnerText: true,
        });
      const fits = await value.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      );
      expect(fits).toBe(true);
      await plan.screenshot({
        path: testInfo.outputPath(`pv-yield-${status}.png`),
      });
    }
    await page.evaluate(() => {
      const panel = document.querySelector(
        "sax-power-vue-panel",
      ) as HTMLElement & { hass: HomeAssistant };
      const id = "sensor.demo_charging_pv_forecast";
      panel.hass = {
        ...panel.hass,
        states: {
          ...panel.hass.states,
          [id]: {
            ...panel.hass.states[id],
            state: "0",
            attributes: {
              ...panel.hass.states[id].attributes,
              reading_status: "available",
            },
          },
        },
      };
    });
    await expect(value).toHaveText("0 kWh");
    const charging = panel.locator(".electricity-charging");
    await charging
      .locator("header .editor-actions > button:first-child")
      .click();
    await expect(value).toBeVisible();
    await charging
      .locator("header .editor-actions > button:last-child")
      .click();
    await expect(value).toBeVisible();
    await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  });
}
