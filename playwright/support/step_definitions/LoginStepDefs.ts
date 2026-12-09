import { expect } from "@playwright/test";
import { Then, When } from "../../fixtures/fixtures";
import { InventoryPage } from "../locators/InventoryPage";
import { LoginScreen } from "../locators/LoginScreen";

When("Step {string} : I login : as {string} user", async ({ page, env }, _stepNo: string, role: string) => {
  const user = env.users[role];
  if (!user) {
    throw new Error(`User "${role}" is not defined in the config. Available: ${Object.keys(env.users).join(", ")}`);
  }
  await page.locator(LoginScreen.usernameInput).fill(user.username);
  await page.locator(LoginScreen.passwordInput).fill(user.password);
  await page.locator(LoginScreen.loginButton).click();
});

When(
  "Step {string} : I login with username {string} and password {string}",
  async ({ page }, _stepNo: string, username: string, password: string) => {
    await page.locator(LoginScreen.usernameInput).fill(username);
    await page.locator(LoginScreen.passwordInput).fill(password);
    await page.locator(LoginScreen.loginButton).click();
  },
);

Then("Step {string} : The login error {string} is displayed", async ({ page }, _stepNo: string, message: string) => {
  await expect(page.locator(LoginScreen.errorMessage)).toContainText(message);
});

Then("Step {string} : I logout", async ({ page }, _stepNo: string) => {
  await page.locator(InventoryPage.menuButton).click();
  await page.locator(InventoryPage.logoutLink).click();
  await expect(page.locator(LoginScreen.loginButton)).toBeVisible();
});
