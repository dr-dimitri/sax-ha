import { expect, test, type Page, type TestInfo } from "@playwright/test";

async function openSourceEditor(page: Page, info: TestInfo) {
  await page.goto("/sax-power-vue/pv-prognose?solar-source");
  if (info.project.name.endsWith("en")) await page.locator("#language").click();
  if (info.project.name.includes("dark")) await page.locator("#theme").click();
}

test("internal forecast and external sensors keep separate settings and a confirmed display", async ({
  page,
}, info) => {
  await openSourceEditor(page, info);
  const panel = page.locator("sax-power-vue-panel");
  const editor = panel.locator(".pv-source");
  const source = editor.getByRole("radio");
  const submit = editor.locator('[type="submit"]');
  const metric = panel.locator(".status-metric");
  await expect(metric).toHaveText(/24[,.]30 kWh/);
  await expect(
    editor.locator(
      '[name=pv_tomorrow] option[value="sensor.demo_charging_pv_forecast"]',
    ),
  ).toHaveCount(0);
  await expect(
    editor.locator(
      '[name=pv_tomorrow] option[value="sensor.demo_smartmeter_power"]',
    ),
  ).toHaveCount(0);
  await source.first().check();
  await submit.click();
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  const kwp = editor.locator('[name="pv_kwp_0"]');
  await kwp.fill("6.4");
  await editor.locator("fieldset > button").last().click();
  await editor.locator('[name="pv_kwp_1"]').fill("3.2");
  await editor.locator('[name="pv_azimuth_1"]').fill("270");
  await editor.locator('[name="pv_limit"]').fill("8");
  await page.locator("#hold-action").click();
  await page.locator("#failure").click();
  await submit.click();
  await expect(submit).toBeDisabled();
  await expect(editor).toHaveAttribute("aria-busy", "true");
  await expect(editor.getByRole("status")).toBeVisible();
  await expect(metric).toHaveText(/24[,.]30 kWh/);
  await expect(page.locator("#actions")).toContainText("1: pv_forecast");
  await expect(page.locator("#actions")).toContainText('"azimuth":270');
  await page.locator("#release-action").click();
  await expect(panel.getByRole("alert")).toBeVisible();
  await expect(kwp).toHaveValue("6.4");
  await expect(metric).toHaveText(/24[,.]30 kWh/);
  await submit.click();
  await expect(panel.locator(".pv-bars > div")).toHaveCount(24);
  await expect(editor.getByRole("status")).toBeVisible();
  await expect(submit).toBeDisabled();
  await panel.locator(".pv-days button").last().click();
  await panel.locator(".pv-chart summary").click();
  await expect(panel.locator(".pv-chart tbody tr")).toHaveCount(24);
  await expect(panel.locator(".pv-peak")).toContainText(/3[,.]14 kW/);
  await expect
    .poll(() => panel.evaluate((el) => el.scrollWidth - el.clientWidth))
    .toBeLessThanOrEqual(1);
  await source.last().check();
  await expect(editor.locator("[name=pv_remaining]")).toHaveValue(
    "sensor.demo_remaining_forecast",
  );
  await editor.locator("[name=pv_tomorrow]").selectOption("sensor.pv_forecast");
  await editor
    .locator("[name=pv_remaining]")
    .selectOption("sensor.demo_remaining_forecast_alternative");
  await submit.click();
  await expect(metric).toHaveText(/8[,.]30 kWh/);
  await expect(panel.locator(".status-card")).toContainText(/12[,.]40 kWh/);
  await expect(panel.locator(".pv-chart")).toHaveCount(0);
  await source.first().check();
  await expect(kwp).toHaveValue("6.4");
  await expect(editor.locator("[name=pv_kwp_1]")).toHaveValue("3.2");
  await editor.locator(".editor-actions button").last().click();
  await expect(source.last()).toBeChecked();
});

test("read-only view exposes the daily forecast without controls for the source @logic", async ({
  page,
}) => {
  await page.goto("/sax-power-vue/pv-prognose?pv-internal&pv-readonly");
  await expect(page.locator(".pv-chart")).toBeVisible();
  await expect(page.locator(".pv-source input")).toHaveCount(0);
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("the saved internal source supplies charging rules and pause without selecting another sensor @logic", async ({
  page,
}, info) => {
  await openSourceEditor(page, info);
  const panel = page.locator("sax-power-vue-panel");
  await panel.getByRole("radio").first().check();
  await panel.locator("[name=pv_kwp_0]").fill("6.4");
  await panel.locator(".pv-source [type=submit]").click();
  await expect(panel.locator(".pv-chart")).toBeVisible();
  await panel.locator("nav a[href$='/laden']").click();
  const rules = panel.locator(".electricity-rules");
  const apply = rules.locator("header button").first();
  await apply.click();
  await rules.locator('[data-method="bridge"]').click();
  await expect(rules.locator(".rule-solar-source")).toContainText(
    /interne PV-Prognose|internal PV forecast/,
  );
  await expect(rules.locator("[name=rule_pv_sensor]")).toHaveCount(0);
  await apply.click();
  await expect(rules.locator(".rule-editor")).toBeHidden();
  await expect(page.locator("#actions")).toContainText(
    'switch.turn_on {"entity_id":"switch.demo_bridge_charge_enabled"}',
  );
  await panel.locator("a.status-link[href$='/netzdienliches-laden']").click();
  const pause = panel.locator(".grid-serving-source");
  await expect(pause.locator(".grid-serving-source__confirmed")).toContainText(
    /Interne PV-Prognose|Internal PV forecast/,
  );
  await expect(pause.locator("button")).toHaveCount(0);
});
