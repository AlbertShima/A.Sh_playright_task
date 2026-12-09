import { defineConfig, devices } from "@playwright/test";
import { cucumberReporter, defineBddConfig } from "playwright-bdd";
import { config } from "./playwright/config/config";

// Run only some features: FEATURES_PATH=playwright/tests/workflows/*.feature
const featuresPath = process.env.FEATURES_PATH || "playwright/tests/**/*.feature";

const testDir = defineBddConfig({
  features: featuresPath,
  // fixtures.ts must be included so playwright-bdd uses our custom `test`
  steps: ["playwright/support/step_definitions/*.ts", "playwright/fixtures/fixtures.ts"],
});

export default defineConfig({
  timeout: 2 * 60 * 1000, // 2 minutes per scenario
  testDir,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,

  reporter: [
    ["list"],
    ["html", { open: "never" }],
    cucumberReporter("json", { outputFile: "cucumber-report/report.json" }),
    cucumberReporter("html", { outputFile: "cucumber-report/index.html" }),
  ],

  use: {
    baseURL: config.baseUrl,
    actionTimeout: 10_000, // 10 seconds per action
    navigationTimeout: 30_000,
    trace: "on-first-retry",
    ignoreHTTPSErrors: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1920, height: 1080 } },
    },
  ],
});
