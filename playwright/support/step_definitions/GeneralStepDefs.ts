import { expect } from "@playwright/test";
import { Then, When } from "../../fixtures/fixtures";
import { fixtureFile } from "../Utils";

// Generic, reusable steps. Pattern: Step "<number>" : <action>

When("Step {string} : I go to application", async ({ page }, _stepNo: string) => {
  await page.goto("/");
});

When("Step {string} : I open the page {string}", async ({ page }, _stepNo: string, url: string) => {
  await page.goto(url);
});

Then("Step {string} : Click on {string} button", async ({ page }, _stepNo: string, name: string) => {
  await page.getByRole("button", { name, exact: true }).first().click();
});

Then("Step {string} : Click on {string} link", async ({ page }, _stepNo: string, name: string) => {
  await page.getByRole("link", { name, exact: true }).first().click();
});

When(
  "Step {string} : Fill the {string} field with the value {string}",
  async ({ page }, _stepNo: string, field: string, value: string) => {
    // finds the field by its label OR its placeholder
    const input = page.getByLabel(field, { exact: true }).or(page.getByPlaceholder(field, { exact: true }));
    await input.first().fill(value);
  },
);

When(
  "Step {string} : Select {string} in the {string} dropdown",
  async ({ page }, _stepNo: string, option: string, dropdown: string) => {
    await page.getByLabel(dropdown).or(page.locator(dropdown)).first().selectOption({ label: option });
  },
);

When(
  "Step {string} : Import the file {string} on {string} Field",
  async ({ page }, _stepNo: string, fileName: string, field: string) => {
    await page.getByLabel(field).setInputFiles(fixtureFile(fileName));
  },
);

Then("Step {string} : I should see the text {string}", async ({ page }, _stepNo: string, text: string) => {
  await expect(page.getByText(text).first()).toBeVisible();
});

Then("Step {string} : I should not see the text {string}", async ({ page }, _stepNo: string, text: string) => {
  await expect(page.getByText(text)).toHaveCount(0);
});

Then("Step {string} : The page URL should contain {string}", async ({ page }, _stepNo: string, part: string) => {
  await expect(page).toHaveURL(new RegExp(part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
});

Then("Step {string} : User waits {string} second", async ({ page }, _stepNo: string, seconds: string) => {
  await page.waitForTimeout(Number(seconds) * 1000);
});
