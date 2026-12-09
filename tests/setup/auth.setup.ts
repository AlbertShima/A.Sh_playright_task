import { expect, test as setup } from "@playwright/test";
import { authFile, env, type SauceUser } from "../../src/config/env";
import { LoginPage } from "../../src/pages/LoginPage";

// Log in once per user and save the session. UI tests reuse it and never log in themselves.
for (const user of Object.keys(env.sauce.users) as SauceUser[]) {
  setup(`authenticate as ${user} user`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(env.sauce.users[user], env.sauce.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await page.context().storageState({ path: authFile(user) });
  });
}
