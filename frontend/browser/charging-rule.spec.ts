import { test, expect, type Page } from "@playwright/test";

async function open(page: Page, project: string, dynamic = false) {
  await page.goto(
    "/sax-power-vue/laden?solar-source" + (dynamic ? "&dynamic-plan" : ""),
  );
  if (project.endsWith("en")) await page.locator("#language").click();
  if (project.includes("dark")) await page.locator("#theme").click();
  const panel = page.locator("sax-power-vue-panel");
  const rules = panel.locator(".electricity-rules");
  const apply = rules.locator("header button").first();
  await apply.click();
  return {
    panel,
    rules,
    apply,
    actions: page.locator("#actions"),
    cancel: rules.locator("header button").last(),
  };
}

test("rule draft previews both windows and cancels method, target, automation, months and efficiency together", async ({
  page,
}, info) => {
  const { panel, rules, apply, cancel, actions } = await open(
    page,
    info.project.name,
  );
  const all = rules.locator('[data-method="all_low_tariffs"]');
  const preview = rules.locator(".rule-preview");
  await expect(preview).toContainText("00:00–06:00");
  await expect(preview).not.toContainText("18:00–22:00");
  await all.focus();
  await page.keyboard.press("Space");
  await expect(preview).toContainText("00:00–06:00 · 18:00–22:00");
  const cap = rules.locator("[data-field=max_soc] input");
  const target = rules.locator("[data-field=timed_charge_max_soc] input");
  const auto = rules.locator(".rule-footer input");
  await cap.fill("95");
  await target.fill("75");
  await expect(preview).toContainText(/20 (Prozentpunkte|percentage points)/);
  await auto.check();
  await expect(panel.locator(".electricity-master input")).not.toBeChecked();
  const extra = rules.locator(".rule-expand");
  await extra.click();
  await rules.locator(".rule-presets button").nth(1).click();
  const active = rules.locator(".rule-calendar input:checked");
  await expect(active).toHaveCount(6);
  const efficiency = rules
    .locator(".tou-storage-settings input[type=checkbox]")
    .first();
  await efficiency.check();
  await expect(actions).toHaveText("Keine Aktion");
  await cancel.click();
  await expect(panel).not.toHaveAttribute("data-tariff-configure-requests");
  await apply.click();
  await expect(rules.locator('[data-method="fixed"]')).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(cap).toHaveValue("80");
  await expect(target).toHaveValue("80");
  await expect(auto).not.toBeChecked();
  await expect(extra).toHaveAttribute("aria-expanded", "false");
  await extra.click();
  await expect(active).toHaveCount(12);
  await expect(efficiency).not.toBeChecked();
  await expect(actions).toHaveText("Keine Aktion");
});

test("one bridge rule writes the selected source, seasonal months and charge settings only on explicit retry @logic", async ({
  page,
}, info) => {
  const { rules, panel, apply, actions, cancel } = await open(
    page,
    info.project.name,
  );
  await rules.locator('[data-method="bridge"]').click();
  const source = rules.locator("[name=rule_pv_sensor]");
  await apply.click();
  await expect(source).toBeFocused();
  await expect(source).toHaveAttribute("aria-invalid", "true");
  await source.selectOption("sensor.pv_forecast");
  await rules.locator("[data-field=bridge_charge_soc_buffer] input").fill("12");
  await rules.locator(".rule-expand").click();
  await rules.locator(".rule-presets button").nth(1).click();
  await rules.locator(".rule-calendar input").nth(4).check();
  await rules.locator(".rule-footer input").check();
  await page.locator("#hold-action").click();
  await page.locator("#failure").click();
  await apply.click({ clickCount: 2 });
  await expect(cancel).toBeDisabled();
  await expect(source).toBeDisabled();
  await expect(panel).toHaveAttribute("data-tariff-configure-requests", "1");
  await expect(actions).toHaveText("Keine Aktion");
  await page.locator("#release-action").click();
  await expect(rules.getByRole("alert")).toBeVisible();
  await expect(source).toHaveValue("sensor.pv_forecast");
  await expect(rules.locator(".rule-calendar input:checked")).toHaveCount(7);
  await expect(rules.locator(".rule-footer input")).toBeChecked();
  await apply.click();
  await expect(rules.locator(".rule-editor")).toBeHidden();
  await expect(panel).toHaveAttribute("data-tariff-configure-requests", "2");
  const request = JSON.parse(
    (await actions.innerText()).split("sax_power.configure_tariff ")[1]!,
  );
  expect(request).toMatchObject({
    tariff_type: "time_of_use",
    charging_method: "bridge",
    profile: { pv_sensor: "sensor.pv_forecast", base_price_ct_kwh: 32 },
    automation_enabled: true,
    charging_settings: { bridge_charge_soc_buffer: 12 },
  });
  expect(request.charging_months).toEqual({
    4: false,
    6: false,
    7: false,
    8: false,
    9: false,
  });
  await expect(panel.locator(".electricity-master input")).toBeChecked();
  await expect(rules.locator(".tou-charging-summary")).toContainText("12 %");
  await apply.click();
  await rules.locator(".rule-expand").click();
  await expect(rules.locator(".rule-calendar input:checked")).toHaveCount(7);
});

test("dynamic smart rule rejects fractional PV share, then accepts share and hours without the hidden price cap @logic", async ({
  page,
}, info) => {
  const { panel, rules, apply, actions } = await open(
    page,
    info.project.name,
    true,
  );
  await rules.locator("[data-field=price_charge_max_price] input").fill("8.5");
  await rules.locator("[data-strategy=smart]").click();
  await rules.locator("[data-field=price_charge_hours] input").fill("5");
  const extra = rules.locator(".rule-expand:visible");
  await extra.click();
  const factor = rules.locator("[name=rule_pv_factor]");
  await expect(factor).toHaveValue("70");
  await factor.fill("80.5");
  await rules.locator("[data-strategy=fixed_time]").click();
  await rules.locator("[data-strategy=smart]").click();
  await expect(factor).toHaveValue("80.5");
  await extra.click();
  await apply.click();
  await expect(factor).toBeFocused();
  await expect(factor).toHaveAttribute("aria-invalid", "true");
  await expect(panel).not.toHaveAttribute("data-tariff-configure-requests");
  await factor.fill("80");
  await apply.click();
  await expect(rules.locator(".rule-editor")).toBeHidden();
  const request = JSON.parse(
    (await actions.innerText()).split("sax_power.configure_tariff ")[1]!,
  );
  expect(request).toMatchObject({
    charging_method: "smart",
    profile: {
      pv_factor: 80,
      pv_sensor: "sensor.pv_forecast",
      price_sensor: "sensor.demo_dynamic_price",
    },
  });
  expect(request.charging_settings).toEqual({ price_charge_hours: 5 });
  expect(request).not.toHaveProperty("charging_months");
  expect(request).not.toHaveProperty("automation_enabled");
  await expect(rules.locator(".dynamic-charging-summary")).toContainText("5 h");
});
