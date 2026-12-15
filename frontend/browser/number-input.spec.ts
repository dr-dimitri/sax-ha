import { expect, test, type Locator, type Page } from "@playwright/test";
import type { HomeAssistant } from "../src/types";

async function typeNumber(input: Locator, value: string) {
  await input.focus();
  await input.press("ControlOrMeta+A");
  await input.press("Backspace");
  await input.pressSequentially(value, { delay: 20 });
}

async function priceControls(page: Page, english: boolean) {
  await page.locator("#tariff-dynamic").click();
  const panel = page.locator("sax-power-vue-panel");
  await panel.locator("nav a[href$='/laden']").click();
  await panel
    .locator(
      ".electricity-charging header .editor-actions > button:first-child",
    )
    .click();
  const settings = panel.locator(".dynamic-charging-settings");
  await settings.locator(".rule-expand:visible").click();
  return [
    {
      key: "price_charge_max_price",
      label: english
        ? "Maximum price for charging (ct/kWh)"
        : "Höchster Preis zum Laden (ct/kWh)",
    },
    {
      key: "price_charge_neutral_price",
      label: english
        ? "Preserve battery energy below (ct/kWh)"
        : "Speicher bei günstigem Strom schonen bis (ct/kWh)",
    },
  ].map(({ key, label }) => {
    const input = settings.getByRole("spinbutton", {
      name: label,
      exact: true,
    });
    const form = settings.locator(".entity-control").filter({
      has: page.getByRole("spinbutton", { name: label, exact: true }),
    });
    return {
      key,
      input,
      form,
      apply: panel
        .locator(".electricity-rules > header")
        .locator(".editor-actions > button:first-child"),
    };
  });
}

async function reopenCharging(page: Page) {
  const charging = page.locator("sax-power-vue-panel .electricity-charging");
  await expect(charging.locator(".electricity-charging-editor")).toHaveCount(0);
  await charging.locator("header .editor-actions > button:first-child").click();
  const extra = charging.locator(
    ".dynamic-charging-settings .rule-expand:visible",
  );
  if (await extra.count()) await extra.click();
}

test.beforeEach(async ({ page }, testInfo) => {
  await page.goto("/sax-power-vue/allgemein");
  if (testInfo.project.name.endsWith("en"))
    await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
});

test("dynamic number fields have full touch targets when entering Charging directly", async ({
  page,
}, testInfo) => {
  await page.goto("/sax-power-vue/laden?dynamic-plan");
  if (testInfo.project.name.endsWith("en"))
    await page.locator("#language").click();
  const panel = page.locator("sax-power-vue-panel");
  await panel.locator(".electricity-rules header button").first().click();
  const inputs = panel
    .locator(".dynamic-charging-editor")
    .getByRole("spinbutton");
  await expect(inputs).toHaveCount(2);
  await panel.locator(".rule-expand:visible").click();
  await expect(inputs).toHaveCount(3);
  for (const input of await inputs.all()) {
    const box = await input.boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    expect(box?.width).toBeGreaterThanOrEqual(100);
  }
});

// REQ-VUE-ENTITY-BINDING / #259: native number inputs have intermediate
// states that assigning a complete .value cannot reproduce.
test("typed negative and decimal prices reach HA unchanged in both price controls", async ({
  page,
}, testInfo) => {
  const controls = await priceControls(
    page,
    testInfo.project.name.endsWith("en"),
  );
  const actions = page.locator("#actions");
  let writes = 0;
  for (const { key, input, apply } of controls) {
    for (const value of ["-4.5", "-5", "0.5", "12.5", "-0.5"]) {
      const before = await actions.innerText();
      await typeNumber(input, value);
      await expect(input).toHaveValue(value);
      await expect(actions).toHaveText(before);
      await apply.click();
      await expect(actions).toHaveText(
        `${++writes}: sax_power.set_charging_settings ${JSON.stringify({ device_id: "demo-device", [key]: Number(value) })}`,
      );
      await reopenCharging(page);
      await expect(input).toBeEnabled();
      await expect(input).toHaveValue(value);
    }
  }
});

test("cursor corrections and replacing selections preserve other digits and signs", async ({
  page,
}, testInfo) => {
  const controls = await priceControls(
    page,
    testInfo.project.name.endsWith("en"),
  );
  for (const [index, { key, input, apply }] of controls.entries()) {
    await typeNumber(input, "-12.5");
    await input.press("ArrowLeft");
    await input.press("ArrowLeft");
    await input.press("Backspace");
    await input.pressSequentially("0");
    await expect(input).toHaveValue("-10.5");
    await page.locator("sax-power-vue-panel").evaluate((element) => {
      const panel = element as HTMLElement & { hass: HomeAssistant };
      const id = "sensor.demo_soc";
      panel.hass = {
        ...panel.hass,
        states: {
          ...panel.hass.states,
          [id]: { ...panel.hass.states[id]!, state: "64" },
        },
      };
    });
    await input.pressSequentially("1");
    await expect(input).toHaveValue("-101.5");
    await input.press("Backspace");
    await expect(input).toHaveValue("-10.5");
    await input.press("ControlOrMeta+A");
    await input.press("ArrowRight");
    await input.press("Shift+ArrowLeft");
    await input.pressSequentially("7");
    await expect(input).toHaveValue("-10.7");
    await input.press("ControlOrMeta+A");
    await input.press("ArrowLeft");
    await input.press("ArrowRight");
    await input.press("Shift+ArrowRight");
    await input.press("Shift+ArrowRight");
    await input.pressSequentially("2");
    await expect(input).toHaveValue("-2.7");
    await apply.click();
    await expect(page.locator("#actions")).toHaveText(
      `${index + 1}: sax_power.set_charging_settings ${JSON.stringify({ device_id: "demo-device", [key]: -2.7 })}`,
    );
    await reopenCharging(page);
    await expect(input).toBeEnabled();
    await expect(input).toHaveValue("-2.7");
  }
});

test("empty, incomplete, out-of-range and off-step prices show a field error without writing", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  const controls = await priceControls(page, english);
  for (const { input, apply, form } of controls) {
    for (const value of ["", "-", "1e", "1e309", "201", "-101", "0.05"]) {
      await typeNumber(input, value);
      const draft = await input.inputValue();
      await expect(apply).toBeEnabled();
      await apply.click();
      await expect(form.getByRole("alert")).toHaveText(
        english
          ? "Please enter a valid value within the allowed range."
          : "Bitte einen gültigen Wert im erlaubten Bereich eingeben.",
      );
      await expect(input).toHaveAttribute("aria-invalid", "true");
      await expect(input).toHaveCSS("border-top-color", "rgb(219, 68, 55)");
      await expect(input).toHaveValue(draft);
      await expect(form.locator(".entity-control__value")).toContainText("-5");
      await expect(page.locator("#actions")).toHaveText("Keine Aktion");
      if (value === "-") {
        await input.focus();
        await input.pressSequentially("5");
        await expect(input).toHaveValue("-5");
        await expect(page.locator("#actions")).toHaveText("Keine Aktion");
      }
    }
    await typeNumber(input, "-5");
  }
});

test("typed prices retain drafts and confirmed values across pending, failure and retry", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  const [{ input, apply, form }] = await priceControls(page, english);
  await typeNumber(input, "-0.5");
  await page.locator("#hold-action").click();
  await page.locator("#failure").click();
  await apply.click({ clickCount: 2 });
  await expect(form).toHaveAttribute("aria-busy", "true");
  await expect(form.getByRole("status")).toHaveText(
    english
      ? "Sending change to Home Assistant …"
      : "Änderung wird an Home Assistant gesendet …",
  );
  await expect(input).toBeDisabled();
  await expect(apply).toBeDisabled();
  await expect(form.locator(".entity-control__value")).toContainText("-5");
  await expect(page.locator("#actions")).toHaveText(
    '1: sax_power.set_charging_settings {"device_id":"demo-device","price_charge_max_price":-0.5}',
  );
  await page.locator("#release-action").click();
  await expect(form.getByRole("alert")).toBeVisible();
  await expect(input).toHaveValue("-0.5");
  await expect(input).toBeEnabled();
  await expect(form.locator(".entity-control__value")).toContainText("-5");
  await page.locator("#hold-action").click();
  await apply.click();
  await expect(form.locator(".entity-control__value")).toContainText("-5");
  await page.locator("#release-action").click();
  await reopenCharging(page);
  await expect(form).toHaveAttribute("aria-busy", "false");
  await expect(form.getByRole("alert")).toHaveCount(0);
  await expect(input).toHaveValue("-0.5");
  await expect(form.locator(".entity-control__value")).toContainText(
    english ? "-0.5" : "-0,5",
  );
  await expect(page.locator("#actions")).toHaveText(
    '2: sax_power.set_charging_settings {"device_id":"demo-device","price_charge_max_price":-0.5}',
  );
});

// REQ-VUE-ELECTRICITY-TARIFF: retry must send the failed draft; pending
// cancellation must not replace it with the confirmed previous value.
test("all dynamic number drafts survive delayed failure and retry while cancellation is blocked", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  await priceControls(page, english);
  const panel = page.locator("sax-power-vue-panel");
  const charging = panel.locator(".electricity-charging");
  const settings = charging.locator(".dynamic-charging-settings");
  const apply = charging.locator("header .editor-actions > button:first-child");
  const actions = page.locator("#actions");
  let writes = 0;
  for (const [key, label, value] of [
    ["max_soc", english ? "Grid and solar (%)" : "Netz und Solar (%)", "85"],
    [
      "price_charge_max_price",
      english
        ? "Maximum price for charging (ct/kWh)"
        : "Höchster Preis zum Laden (ct/kWh)",
      "-0.5",
    ],
    [
      "price_charge_neutral_price",
      english
        ? "Preserve battery energy below (ct/kWh)"
        : "Speicher bei günstigem Strom schonen bis (ct/kWh)",
      "12.5",
    ],
    [
      "price_charge_hours",
      english
        ? "Maximum charging time per 24 hours"
        : "Maximale Ladezeit je 24 Stunden",
      "3",
    ],
  ]) {
    if (key === "price_charge_hours") {
      await settings.locator('[data-strategy="smart"]').click();
      await expect(settings.locator('[data-strategy="smart"]')).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      await apply.click();
      await reopenCharging(page);
      writes++;
    }
    const input = settings.getByRole("spinbutton", {
      name: label,
      exact: true,
    });
    const form = settings.locator(".entity-control").filter({
      has: page.getByRole("spinbutton", { name: label, exact: true }),
    });
    const confirmed = await form.locator(".entity-control__value").innerText();
    await typeNumber(input, value!);
    await page.locator("#hold-action").click();
    await page.locator("#failure").click();
    await apply.click();
    const request = `${++writes}: sax_power.set_charging_settings ${JSON.stringify({ device_id: "demo-device", [key]: Number(value) })}`;
    await expect(actions).toHaveText(request);
    const cancel = charging.locator(
      ".electricity-charging-editor .editor-actions button:last-child",
    );
    await expect(cancel).toBeDisabled();
    await expect(form.getByRole("status")).toContainText(
      english ? "Sending change" : "Änderung wird",
    );
    await expect(input).toHaveValue(value!);
    await expect(input).toBeDisabled();
    await expect(apply).toBeDisabled();
    await apply.evaluate((button: HTMLButtonElement) => button.click());
    await cancel.evaluate((button: HTMLButtonElement) => button.click());
    await expect(
      charging.locator(".electricity-charging-editor"),
    ).toBeVisible();
    await expect(form.locator(".entity-control__value")).toHaveText(confirmed);
    await expect(actions).toHaveText(request);
    await page.locator("#release-action").click();
    await expect(form.getByRole("alert")).toBeVisible();
    await expect(input).toHaveValue(value!);
    await expect(input).toBeEnabled();
    await expect(form.getByRole("alert")).toBeVisible();
    await expect(form.locator(".entity-control__value")).toHaveText(confirmed);
    await apply.click();
    await expect(actions).toHaveText(
      `${++writes}: sax_power.set_charging_settings ${JSON.stringify({ device_id: "demo-device", [key]: Number(value) })}`,
    );
    await reopenCharging(page);
    await expect(input).toBeEnabled();
    await expect(input).toHaveValue(value!);
    await expect(form.getByRole("alert")).toHaveCount(0);
    await expect(form.locator(".entity-control__value")).toContainText(
      english ? value! : value!.replace(".", ","),
    );
  }
});

test("native partial drafts survive invalid Apply and cancellation restores confirmed values", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  const [{ input }] = await priceControls(page, english);
  const charging = page.locator("sax-power-vue-panel .electricity-charging");
  const actions = page.locator("#actions");
  for (const [draft, suffix, result] of [
    ["-", "5", "-5"],
    ["1e", "1", "1e1"],
  ]) {
    await typeNumber(input, draft!);
    await expect(input).toHaveValue("");
    expect(
      await input.evaluate(
        (element: HTMLInputElement) => element.validity.badInput,
      ),
    ).toBe(true);
    await charging
      .locator("header .editor-actions > button:first-child")
      .click();
    await expect(
      charging.locator(".electricity-charging-editor"),
    ).toBeVisible();
    await expect(charging.getByRole("alert")).toBeVisible();
    await expect(input).toHaveValue("");
    expect(
      await input.evaluate(
        (element: HTMLInputElement) => element.validity.badInput,
      ),
    ).toBe(true);
    await input.focus();
    await input.pressSequentially(suffix!);
    await expect(input).toHaveValue(result!);
    await expect(actions).toHaveText("Keine Aktion");
    await charging
      .locator(".electricity-charging-editor .editor-actions button:last-child")
      .click();
    await reopenCharging(page);
    await expect(input).toHaveValue("-5");
    expect(
      await input.evaluate(
        (element: HTMLInputElement) => element.validity.badInput,
      ),
    ).toBe(false);
    await expect(charging.getByRole("alert")).toHaveCount(0);
  }
});

test("the charge limit stays open on failure and collapses after a successful retry", async ({
  page,
}) => {
  const limit = page.locator("sax-power-vue-panel .storage-limit");
  const summary = limit.locator("summary");
  const input = limit.getByRole("spinbutton");
  const apply = limit.locator('button[type="submit"]');
  await summary.click();
  await input.fill("85");
  await page.locator("#hold-action").click();
  await page.locator("#failure").click();
  await apply.click();
  await expect(limit.getByRole("status")).toBeVisible();
  await expect(apply).toBeDisabled();
  await apply.evaluate((button: HTMLButtonElement) => button.click());
  await expect(page.locator("#actions")).toContainText("1: number.set_value");
  await page.locator("#release-action").click();
  await expect(limit.getByRole("alert")).toBeVisible();
  await expect(input).toHaveValue("85");
  await expect(summary).toContainText("80 %");
  await input.press("Enter");
  await expect(limit).not.toHaveAttribute("open");
  await expect(summary).toContainText("85 %");
  await expect(summary).toBeFocused();
  await expect(page.locator("#actions")).toContainText("2: number.set_value");
});

test("max SOC and solar forecast threshold remain usable with keyboard entry", async ({
  page,
}) => {
  const panel = page.locator("sax-power-vue-panel");
  for (const [index, [path, key, value]] of [
    ["allgemein", "max_soc", "75"],
    ["netzdienliches-laden", "grid_serving_forecast_threshold", "12"],
  ].entries()) {
    if (path === "allgemein")
      await panel.locator(".storage-limit summary").click();
    else {
      await panel.locator(".overview-links a[href$='/laden']").click();
      await panel
        .locator("a.status-link[href$='/netzdienliches-laden']")
        .click();
    }
    if (index) await panel.locator(".pause-edit").click();
    const input = panel.getByRole("spinbutton");
    const form = panel.locator(".entity-control").filter({
      has: page.getByRole("spinbutton"),
    });
    await typeNumber(input, value!);
    await expect(input).toHaveValue(value!);
    await form.locator('button[type="submit"]').click();
    await expect(page.locator("#actions")).toHaveText(
      `${index + 1}: number.set_value ${JSON.stringify({ value: Number(value), entity_id: `number.demo_${key}` })}`,
    );
    if (path === "allgemein") {
      await expect(input).toBeHidden();
      const summary = panel.locator(".storage-limit summary");
      await expect(summary).toContainText("75 %");
      await summary.click();
    }
    await expect(input).toBeEnabled();
    await expect(input).toHaveValue(value!);
  }
});

// REQ-TIMED-SOC-CHARGE / #260: HA supplies the effective target while
// preserving the stored target; the dashboard must explain these updates.
test("global SOC remains directly editable and displays the restored confirmed target", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  const panel = page.locator("sax-power-vue-panel");
  await panel.locator("nav a[href$='/laden']").click();
  await panel
    .locator(
      ".electricity-charging header .editor-actions > button:first-child",
    )
    .click();
  const target = panel.getByRole("spinbutton", {
    name: english ? "Grid charge target (%)" : "Netzladeziel (%)",
    exact: true,
  });
  const global = panel.getByRole("spinbutton", {
    name: english ? "Overall limit (%)" : "Gesamtgrenze (%)",
    exact: true,
  });
  await expect(panel.locator(".tou-charging-settings details")).toHaveCount(0);
  await expect(global).toBeVisible();
  for (const [limit, effective] of [
    [90, 80],
    [60, 60],
    [95, 80],
  ]) {
    await panel.evaluate(
      (element, [limit, effective]) => {
        const host = element as HTMLElement & { hass: HomeAssistant };
        const globalId = "number.demo_max_soc";
        const targetId = "number.demo_timed_charge_max_soc";
        host.hass = {
          ...host.hass,
          states: {
            ...host.hass.states,
            [globalId]: {
              ...host.hass.states[globalId]!,
              state: String(limit),
            },
            [targetId]: {
              ...host.hass.states[targetId]!,
              state: String(effective),
            },
          },
        };
      },
      [limit, effective],
    );
    await expect(global).toHaveValue(String(limit));
    await expect(target).toHaveValue(String(effective));
    await expect(panel.locator(".tou-charging-summary")).toContainText(
      `${effective} %`,
    );
    await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  }
});

// REQ-TIMED-SOC-CHARGE: native keyboard input keeps rejected drafts and
// allows equal boundaries and the valid zero start in Chromium and Safari.
test("charge target and start reject crossed drafts and save valid SOC values together", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  const panel = page.locator("sax-power-vue-panel");
  const charging = panel.locator(".electricity-charging");
  await panel.locator("nav a[href$='/laden']").click();
  await charging.locator("header .editor-actions > button:first-child").click();
  const actions = page.locator("#actions");
  const start = charging.getByRole("spinbutton", {
    name: english ? "Start threshold (%)" : "Ladestart unter (%)",
    exact: true,
  });
  const target = charging.getByRole("spinbutton", {
    name: english ? "Grid charge target (%)" : "Netzladeziel (%)",
    exact: true,
  });
  const global = charging.getByRole("spinbutton", {
    name: english ? "Overall limit (%)" : "Gesamtgrenze (%)",
    exact: true,
  });
  const apply = charging.locator("header .editor-actions > button:first-child");
  await expect(charging.locator(".entity-control button")).toHaveCount(0);
  await typeNumber(start, "85");
  await typeNumber(target, "75");
  await apply.click();
  for (const input of [start, target]) {
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(
      input.locator("xpath=ancestor::form").getByRole("alert"),
    ).toHaveText(
      english
        ? "The grid charge target must be at least as high as the start threshold."
        : "Das Netzladeziel muss mindestens so hoch wie der Ladestart sein.",
    );
  }
  await expect(actions).toHaveText("Keine Aktion");
  await typeNumber(target, "90");
  await typeNumber(global, "100");
  await global.press("Enter");
  await expect(actions).toHaveText(
    '1: sax_power.set_charging_settings {"device_id":"demo-device","timed_charge_min_soc":85,"timed_charge_max_soc":90,"max_soc":100}',
  );
  await reopenCharging(page);
  await expect(start).toHaveValue("85");
  await expect(target).toHaveValue("90");
  await expect(global).toHaveValue("100");
  await typeNumber(start, "0");
  await typeNumber(target, "0");
  await apply.click();
  await expect(actions).toHaveText(
    '2: sax_power.set_charging_settings {"device_id":"demo-device","timed_charge_min_soc":0,"timed_charge_max_soc":0}',
  );
  await reopenCharging(page);
  await expect(charging.locator(".tou-charging-threshold")).toContainText(
    english ? "Start at" : "Start bei",
  );
  await expect(start).toHaveValue("0");
  await expect(target).toHaveValue("0");
});

test("bridge minimum and SOC buffer validate and save together after retry", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  await page.goto("/sax-power-vue/laden?bridge-plan");
  if (english) await page.locator("#language").click();
  const charging = page.locator("sax-power-vue-panel .electricity-charging");
  const apply = charging.locator("header .editor-actions > button:first-child");
  await apply.click();
  const minimum = charging.getByRole("spinbutton", {
    name: english ? "Minimum charging energy (kWh)" : "Mindestlademenge (kWh)",
    exact: true,
  });
  const maximum = charging.getByRole("spinbutton", {
    name: english ? "Overall limit (%)" : "Gesamtgrenze (%)",
    exact: true,
  });
  const form = minimum.locator("xpath=ancestor::form");
  const buffer = charging.getByRole("spinbutton", {
    name: english ? "SOC buffer (%)" : "SOC-Puffer (%)",
    exact: true,
  });
  const bufferForm = buffer.locator("xpath=ancestor::form");
  const summary = charging.locator(".tou-charging-summary");
  const actions = page.locator("#actions");
  const batch =
    'sax_power.set_charging_settings {"device_id":"demo-device","max_soc":85,"bridge_charge_min_energy_kwh":0,"bridge_charge_soc_buffer":10}';

  await expect(minimum).toHaveValue("1");
  await expect(summary).toContainText("1 kWh");
  for (const invalid of ["0.4", "0.55", "100.1"]) {
    await typeNumber(minimum, invalid);
    await apply.click();
    await expect(form.getByRole("alert")).toBeVisible();
    await expect(minimum).toHaveValue(invalid);
    await expect(actions).toHaveText("Keine Aktion");
  }

  await typeNumber(minimum, "0");
  await typeNumber(buffer, "10.5");
  await apply.click();
  await expect(bufferForm.getByRole("alert")).toBeVisible();
  await expect(actions).toHaveText("Keine Aktion");
  await typeNumber(buffer, "10");
  await typeNumber(maximum, "85");
  await page.locator("#hold-action").click();
  await page.locator("#failure").click();
  await maximum.press("Enter");
  await expect(actions).toHaveText(`1: ${batch}`);
  await expect(form.getByRole("status")).toBeVisible();
  await expect(minimum).toBeDisabled();
  await expect(buffer).toBeDisabled();
  await expect(apply).toBeDisabled();
  await expect(summary).toContainText("1 kWh");
  await page.locator("#release-action").click();
  await expect(form.getByRole("alert")).toBeVisible();
  await expect(minimum).toHaveValue("0");
  await expect(buffer).toHaveValue("10");
  await expect(maximum).toHaveValue("85");
  await expect(summary).toContainText("1 kWh");

  await apply.click();
  await expect(actions).toHaveText(`2: ${batch}`);
  await expect(
    summary.getByText(english ? "None" : "Keine", { exact: true }),
  ).toBeVisible();
  await expect(summary).toContainText("10 %");
  await reopenCharging(page);
  await expect(buffer).toHaveValue("10");
  await typeNumber(minimum, "1.7");
  await apply.click();
  await reopenCharging(page);
  await expect(summary).toContainText(english ? "1.7 kWh" : "1,7 kWh");
  await expect(minimum).toHaveValue("1.7");
  await expect(maximum).toHaveValue("85");
  await charging.locator('button[data-method="fixed"]').click();
  await expect(minimum).toHaveCount(0);
  await expect(buffer).toHaveCount(0);
  await expect(summary).toContainText("kWh");
  await apply.click();
  await expect(summary).not.toContainText("kWh");
});
