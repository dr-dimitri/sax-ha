import { expect, test, type Page, type TestInfo } from "@playwright/test";

async function openConsumption(page: Page, info: TestInfo) {
  await page.goto("/sax-power-vue/laden?consumption");
  if (info.project.name.endsWith("en")) await page.locator("#language").click();
  if (info.project.name.includes("dark")) await page.locator("#theme").click();
  await page.locator(".electricity-consumption").press("Enter");
  await expect(page.locator(".consumption-chart svg")).toBeVisible();
}

test("consumption settings are confirmed, cancellable and recover on failure @logic", async ({
  page,
}, info) => {
  await openConsumption(page, info);
  const panel = page.locator("sax-power-vue-panel");
  const [recording, planning] = [0, 1].map((i) =>
    panel.getByRole("switch").nth(i),
  );
  await expect(recording).toBeChecked();
  await page.locator("#hold-action").click();
  await recording.press("Space");
  await expect(recording).toBeDisabled();
  await expect(planning).toBeDisabled();
  await expect(recording).toBeChecked();
  await expect(panel.locator(".consumption-progress")).toBeVisible();
  await expect(panel).toHaveAttribute("data-consumption-changes", "1");
  await page.locator("#release-action").click();
  await expect(recording).not.toBeChecked();
  await expect(planning).not.toBeChecked();
  await expect(panel.locator(".consumption-chart svg")).toBeVisible();
  await page.locator("#failure").click();
  await recording.click();
  await expect(panel.locator(".consumption-error")).toBeVisible();
  await expect(recording).not.toBeChecked();
  await recording.click();
  await expect(recording).toBeChecked();
  await expect(planning).toBeEnabled();
  await planning.click();
  await expect(planning).toBeChecked();
  await panel.locator(".consumption-info button").click();
  await expect(panel.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel.getByRole("dialog")).toBeHidden();
  await expect(panel.locator(".consumption-chart svg")).toBeVisible();
  await panel.locator(".consumption-info button").click();
  await panel.locator(".consumption-delete").click();
  await expect(panel.locator(".consumption-empty")).toBeVisible();
  await expect(
    panel.locator(".consumption-actions button").first(),
  ).toBeDisabled();
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("real chart and local exports share the selected night and measurements @webkit", async ({
  page,
}, info) => {
  await openConsumption(page, info);
  const panel = page.locator("sax-power-vue-panel");
  const plot = panel.locator(".consumption-plot");
  await expect(panel.locator(".status-metric")).toContainText(/2[,.]49 kWh/);
  await expect(panel.locator(".consumption-legend")).toContainText("07:15");
  await plot.focus();
  await plot.press("ArrowRight");
  await expect(panel.locator(".consumption-tip")).toContainText("12:15");
  const summary = page.waitForEvent("popup");
  await panel.locator(".consumption-actions button").first().click();
  const compact = await summary;
  await expect(compact.locator(".consumption-quality")).toBeVisible();
  await expect(compact.locator("table, details, summary")).toHaveCount(0);
  await compact.close();
  await panel.locator(".consumption-values summary").click();
  await expect(panel.locator(".consumption-values tbody tr")).toHaveCount(96);
  const title = await panel
    .locator(".consumption-report h3")
    .first()
    .innerText();
  const stats = await panel
    .locator(".consumption-stats dd")
    .first()
    .innerText();
  const download = page.waitForEvent("download");
  await panel.locator(".consumption-actions button").last().click();
  const file = await download;
  const text = await (await file.createReadStream()).toArray();
  const csv = Buffer.concat(text).toString("utf8").trim().split("\r\n");
  expect(csv).toHaveLength(97);
  expect(csv[1]).toContain("2026-11-14T12:00:00+01:00;");
  expect(csv[43]).toContain(";gap;");
  const first = Number(csv[1].split(";")[5].replace(",", "."));
  const value = await panel
    .locator(".consumption-values tbody tr")
    .first()
    .locator("td")
    .first()
    .innerText();
  expect(Number(value.split(" ")[0].replace(",", "."))).toBeCloseTo(first, 3);
  const opened = page.waitForEvent("popup");
  await panel.locator(".consumption-actions button").first().click();
  const popup = await opened;
  await expect(popup.locator("h3").first()).toHaveText(title);
  await expect(popup.locator("dd").first()).toHaveText(stats);
  await expect(popup.locator(".consumption-chart svg")).toBeVisible();
  await expect(popup.locator("tbody tr")).toHaveCount(96);
  await popup.close();
  await panel.locator(".consumption-periods button").nth(1).click();
  await expect(panel.locator(".consumption-values tbody tr")).toHaveCount(7);
  await panel.locator(".consumption-periods button").last().click();
  const inputs = panel.locator(".consumption-range input");
  await inputs.first().fill("2026-11-12");
  await inputs.last().fill("2026-11-13");
  await panel.locator(".consumption-range button").click();
  await expect(panel.locator(".consumption-values tbody tr")).toHaveCount(2);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await expect(page.locator("#actions")).toHaveText("Keine Aktion");
});

test("read-only access preserves the table and prohibits changes @logic", async ({
  page,
}) => {
  await page.goto("/sax-power-vue/verbrauchsprognose?consumption&read-only");
  await expect(page.locator(".consumption-chart svg")).toBeVisible();
  await expect(page.getByRole("switch").first()).toBeDisabled();
  await expect(page.locator(".consumption-info button")).toHaveCount(0);
  await page.locator("#connection").click();
  await expect(page.locator(".consumption-chart svg")).toHaveCount(0);
  await page.locator("#connection").click();
  await expect(page.locator(".consumption-chart svg")).toBeVisible();
});
