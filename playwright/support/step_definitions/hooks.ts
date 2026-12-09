import { After, Before } from "../../fixtures/fixtures";

Before(async ({ $testInfo }) => {
  console.log(`\n▶ Scenario: ${$testInfo.title}`);
});

After(async ({ page, $testInfo }) => {
  // Attach a full-page screenshot to the report when a scenario fails
  if ($testInfo.status !== $testInfo.expectedStatus) {
    await $testInfo.attach("failure-screenshot", {
      body: await page.screenshot({ fullPage: true }),
      contentType: "image/png",
    });
  }
});
