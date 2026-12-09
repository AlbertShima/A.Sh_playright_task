import type { APIRequestContext } from "@playwright/test";
import { createBdd, test as base } from "playwright-bdd";
import type { ApiResponse, NewPost, Post } from "../api/models";
import { PostsClient } from "../api/PostsClient";
import { UsersClient } from "../api/UsersClient";
import { authFile, env, type SauceUser } from "../config/env";
import { CartPage } from "../pages/CartPage";
import { CheckoutInfoPage } from "../pages/CheckoutInfoPage";
import { CheckoutOverviewPage } from "../pages/CheckoutOverviewPage";
import { InventoryPage, type Product } from "../pages/InventoryPage";
import { LoginPage } from "../pages/LoginPage";

/** Data shared between the steps of ONE scenario (a new object for every scenario). */
export interface ScenarioContext {
  products: Product[];
  payload?: NewPost;
  created?: Post;
  response?: ApiResponse<unknown>;
}

type Fixtures = {
  /** Which saucedemo user the scenario runs as, chosen by tag: @problem_user, otherwise standard. */
  sauceUser: SauceUser;
  ctx: ScenarioContext;

  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;

  apiRequest: APIRequestContext;
  usersClient: UsersClient;
  postsClient: PostsClient;
};

export const test = base.extend<Fixtures>({
  sauceUser: async ({ $tags }, use) => {
    await use($tags.includes("@problem_user") ? "problem" : "standard");
  },

  // Every UI scenario starts already logged in, from the state saved by tests/setup/auth.setup.ts
  storageState: async ({ sauceUser }, use) => {
    await use(authFile(sauceUser));
  },

  // biome-ignore lint/correctness/noEmptyPattern: Playwright fixtures need the object pattern
  ctx: async ({}, use) => {
    await use({ products: [] });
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

export const { Given, When, Then } = createBdd(test);
