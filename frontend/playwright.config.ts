import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./browser",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:5190",
    screenshot: "only-on-failure",
    // REQ-VUE-PARITY: keep the DOM trace and the failure screenshot without
    // continuously capturing frames in every successful browser session.
    trace: { mode: "retain-on-failure", screenshots: false },
  },
  projects: [
    // REQ-VUE-PARITY: Chromium covers every scenario. Add WebKit for native
    // input, browser APIs and engine-specific layout regressions.
    {
      name: "webkit-light-de",
      grep: /@webkit\b/,
      use: {
        ...devices["Desktop Safari"],
        locale: "de-DE",
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "webkit-light-en",
      grep: /@webkit-both\b/,
      use: {
        ...devices["Desktop Safari"],
        locale: "en-GB",
        viewport: { width: 1440, height: 1000 },
      },
    },
    // Default pair: German desktop and English mobile. State-only cases
    // run once, and @matrix also checks the two other size/theme pairs.
    {
      name: "desktop-light-de",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "desktop-dark-en",
      grep: /@matrix\b/,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "mobile-light-de",
      grep: /@matrix\b/,
      use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } },
    },
    {
      name: "mobile-dark-en",
      grepInvert: /@logic\b/,
      use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } },
    },
  ],
  webServer: {
    command: "npm run preview:browser",
    url: "http://127.0.0.1:5190",
    reuseExistingServer: !process.env.CI,
  },
});
