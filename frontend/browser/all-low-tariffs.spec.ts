import { expect, test } from "@playwright/test";
import type { HomeAssistant } from "../src/types";

test("all low tariffs confirms the mode and grid target together after retry", async ({
  page,
}, testInfo) => {
  const english = testInfo.project.name.endsWith("en");
  const method = english ? "All low tariffs" : "Alle Niedrigtarife";
  const fixedTarget = english ? "Fixed target" : "Festes Ziel";
  await page.goto("/sax-power-vue/allgemein");
  if (english) await page.locator("#language").click();
  if (testInfo.project.name.includes("dark"))
    await page.locator("#theme").click();
  const panel = page.locator("sax-power-vue-panel");
  await panel.locator("nav a[href$='/stromtarif']").click();
  await panel.evaluate((element) => {
    const host = element as HTMLElement & { hass: HomeAssistant };
    const entityId = "number.demo_timed_charge_min_soc";
    host.hass = {
      ...host.hass,
      states: {
        ...host.hass.states,
        [entityId]: { ...host.hass.states[entityId]!, state: "70" },
      },
    };
  });

  const charging = panel.locator(".electricity-charging");
  const settings = charging.locator(".tou-charging-settings");
  const summary = settings.locator(".tou-charging-summary");
  const choose = settings.locator('[data-method="all_low_tariffs"]');
  const prices = panel.locator(".tariff-plan__periods .tariff-plan__badge");
  await expect(prices).toHaveCount(1);
  await panel.locator("nav a[href$='/laden']").click();

  await charging.locator("header .editor-actions > button:first-child").click();
  await expect(choose).toBeEnabled();
  await choose.click();
  await expect(choose).toHaveAttribute("aria-pressed", "true");
  await expect(summary).toContainText(fixedTarget);
  await expect(charging.getByRole("spinbutton")).toHaveCount(2);
  await expect(charging.locator(".month-selection")).toBeHidden();
  await charging.locator(".rule-expand").click();
  await expect(charging.locator(".month-selection")).toBeVisible();
  await expect(panel).not.toHaveAttribute("data-tariff-configure-requests");

  const target = charging.getByRole("spinbutton", {
    name: english ? "Grid charge target (%)" : "Netzladeziel (%)",
    exact: true,
  });
  await target.fill("40");
  await target.press("Tab");
  const apply = charging
    .locator(".electricity-charging-editor .electricity-actions button")
    .first();
  await page.locator("#hold-action").click();
  await page.locator("#failure").click();
  await apply.click({ clickCount: 2 });
  await expect(apply).toBeDisabled();
  await expect(choose).toBeDisabled();
  await expect(target).toBeDisabled();
  await expect(settings.locator(".month-selection input:disabled")).toHaveCount(
    12,
  );
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  await expect(settings.getByRole("status").first()).toContainText(
    english ? "Applying charging rule" : "Laderegel wird übernommen",
  );
  await expect(panel).toHaveAttribute("data-tariff-configure-requests", "1");
  await expect(summary).toContainText(fixedTarget);
  await expect(summary).toContainText("80 %");
  await panel.locator("nav a[href$='/stromtarif']").click();
  await expect(prices).toHaveCount(1);
  await panel.locator("nav a[href$='/laden']").click();

  await page.locator("#release-action").click();
  await expect(target).toBeEnabled();
  await expect(settings.locator(".month-selection input:enabled")).toHaveCount(
    12,
  );
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
  await expect(target).toHaveValue("40");
  await expect(choose).toHaveAttribute("aria-pressed", "true");
  await expect(summary).toContainText(fixedTarget);
  await expect(settings.getByRole("alert")).toContainText(
    english ? "Your draft is preserved" : "Dein Entwurf bleibt erhalten",
  );

  await apply.click();
  await expect(charging.locator(".electricity-charging-editor")).toHaveCount(0);
  await expect(summary).toContainText(method);
  await expect(summary).toContainText("40 %");
  await expect(settings.locator(".tou-charging-threshold")).toHaveCount(0);
  await expect(panel).toHaveAttribute("data-tariff-configure-requests", "2");
  await expect(page.locator("#actions")).toContainText(
    '"charging_method":"all_low_tariffs"',
  );
  await expect(page.locator("#actions")).toContainText(
    '"charging_settings":{"timed_charge_max_soc":40}',
  );
  await panel.locator("nav a[href$='/stromtarif']").click();
  await expect(prices).toHaveCount(2);
  await expect(prices).toHaveText(
    Array(2).fill(english ? "below standard price" : "unter Standardpreis"),
  );
  await panel.locator("nav a[href$='/laden']").click();
  const automatic = charging.locator(".electricity-master input");
  await expect(automatic).not.toBeChecked();
  await automatic.click();
  await expect(automatic).toBeChecked();
  await expect(charging.locator(".charge-plan")).toContainText(
    english ? "below the standard price" : "unter dem Standardpreis",
  );
});

for (const type of ["dynamic", "fixed"] as const) {
  test(`all low tariffs is disabled with a ${type} tariff`, async ({
    page,
  }, testInfo) => {
    const english = testInfo.project.name.endsWith("en");
    await page.goto("/sax-power-vue/allgemein");
    if (english) await page.locator("#language").click();
    await page
      .locator(type === "dynamic" ? "#tariff-dynamic" : "#legacy-tariff")
      .click();
    const panel = page.locator("sax-power-vue-panel");
    await panel.locator("nav a[href$='/laden']").click();
    if (type === "dynamic")
      await panel
        .locator(
          ".electricity-charging header .editor-actions > button:first-child",
        )
        .click();
    if (type === "dynamic")
      await expect(
        panel.locator('[data-strategy="all_low_tariffs"]'),
      ).toHaveCount(0);
    else
      await expect(
        panel.getByRole("button", {
          name: english ? "All low tariffs" : "Alle Niedrigtarife",
        }),
      ).toBeDisabled();
    await expect(panel).not.toHaveAttribute("data-tariff-configure-requests");
  });
}

test("storage efficiency and profitability apply together after acknowledgement", async ({
  page,
}, testInfo) => {
  const en = testInfo.project.name.endsWith("en");
  await page.goto("/sax-power-vue/allgemein");
  if (en) await page.locator("#language").click();
  await page.locator("#tariff-timed").click();
  const panel = page.locator("sax-power-vue-panel");
  await panel.locator("nav a[href$='/laden']").click();
  const charging = panel.locator(".electricity-charging");
  const price = panel.locator(".tariff-plan__periods");
  const edit = charging.locator("header .editor-actions > button:first-child");
  await edit.click();
  await charging.locator(".rule-expand").click();
  const efficiency = charging.getByRole("checkbox", {
    name: en
      ? "Use storage efficiency"
      : "Speicherwirkungsgrad berücksichtigen",
  });
  const only = charging.getByRole("checkbox", {
    name: en ? "Only when profitable" : "Nur wenn rentabel",
  });
  await expect(efficiency).not.toBeChecked();
  await expect(only).not.toBeChecked();
  await expect(only).toBeDisabled();
  await efficiency.check();
  await expect(only).toBeEnabled();
  const field = charging.getByRole("spinbutton", {
    name: en ? "Storage efficiency (%)" : "Wirkungsgrad des Speichers (%)",
  });
  await expect(field).toHaveValue("88");
  await only.check();
  await field.fill("0");
  await edit.click();
  await expect(field).toBeFocused();
  await expect(field).toHaveAttribute("aria-invalid", "true");
  await expect(field).toHaveCSS("border-top-color", "rgb(219, 68, 55)");
  await field.fill("75");
  await page.locator("#hold-action").click();
  await page.locator("#failure").click();
  await edit.click({ clickCount: 2 });
  await expect(only).toBeDisabled();
  await expect(panel).toHaveAttribute("data-tariff-configure-requests", "1");
  await expect(charging.locator(".charge-plan")).not.toContainText(/32[.,]75/);
  await page.locator("#release-action").click();
  await expect(charging.getByRole("alert")).toBeVisible();
  await expect(field).toHaveValue("75");
  await expect(only).toBeChecked();
  await edit.click();
  await panel.locator("nav a[href$='/stromtarif']").click();
  await expect(price).toContainText(/32[.,]75 ct\/kWh/);
  await expect(panel.locator(".tariff-plan__periods li").nth(1)).toContainText(
    en ? "unprofitable" : "nicht rentabel",
  );
  const priceCondition = en
    ? "Price condition not met."
    : "Preisbedingung nicht erfüllt.";
  await expect(panel.locator(".tariff-plan__period-status")).toContainText(
    priceCondition,
  );
  await panel.locator("nav a[href$='/laden']").click();
  await expect(charging.locator(".charge-plan")).toContainText(priceCondition);
  await expect(charging.locator(".tou-charging-summary")).toContainText(
    en ? "75 % · Only when profitable" : "75 % · Nur wenn rentabel",
  );
  await edit.click();
  await charging.locator(".rule-expand").click();
  await efficiency.uncheck();
  await expect(only).not.toBeChecked();
  await expect(only).toBeDisabled();
  await charging
    .locator(".electricity-charging-editor")
    .getByRole("button", {
      name: en ? "Cancel" : "Abbrechen",
      exact: true,
    })
    .click();
  await edit.click();
  await charging.locator(".rule-expand").click();
  await expect(efficiency).toBeChecked();
  await expect(only).toBeChecked();
  await expect(only).toBeEnabled();
  await efficiency.uncheck();
  await edit.click();
  await expect(page.locator("#actions")).toContainText(
    '"use_efficiency":false',
  );
  await expect(page.locator("#actions")).toContainText(
    '"only_profitable":false',
  );
  await panel.locator("nav a[href$='/stromtarif']").click();
  await expect(
    panel.locator(".tariff-plan__periods li").nth(1),
  ).not.toContainText(en ? "unprofitable" : "nicht rentabel");
  await panel.locator("nav a[href$='/laden']").click();
  await edit.click();
  await charging.locator(".rule-expand").click();
  await expect(efficiency).not.toBeChecked();
  await expect(only).not.toBeChecked();
  await expect(only).toBeDisabled();
});
