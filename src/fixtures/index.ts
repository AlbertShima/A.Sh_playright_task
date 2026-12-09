import { test as base, type APIRequestContext } from "@playwright/test";
import { PostsClient } from "../api/PostsClient";
import { UsersClient } from "../api/UsersClient";
import { authFile, env, type SauceUser } from "../config/env";
import { CartPage } from "../pages/CartPage";
import { CheckoutInfoPage } from "../pages/CheckoutInfoPage";
import { CheckoutOverviewPage } from "../pages/CheckoutOverviewPage";
import { InventoryPage } from "../pages/InventoryPage";
import { LoginPage } from "../pages/LoginPage";

type Options = {
  /** Which saucedemo user the test runs as. Override with test.use({ sauceUser: "problem" }). */
  sauceUser: SauceUser;
};

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
};

type Api = {
  apiRequest: APIRequestContext;
  usersClient: UsersClient;
  postsClient: PostsClient;
};

export const test = base.extend<Options & Pages & Api>({
  sauceUser: ["standard", { option: true }],

  // Every UI test starts already logged in, from the state saved by tests/setup/auth.setup.ts
  storageState: async ({ sauceUser }, use) => {
    await use(authFile(sauceUser));
  },

  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutInfoPage: async ({ page }, use) => use(new CheckoutInfoPage(page)),
  checkoutOverviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),

  apiRequest: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({ baseURL: env.apiBaseUrl });
    await use(context);
    await context.dispose();
  },
  usersClient: async ({ apiRequest }, use) => use(new UsersClient(apiRequest)),
  postsClient: async ({ apiRequest }, use) => use(new PostsClient(apiRequest)),
});

export { expect } from "@playwright/test";
