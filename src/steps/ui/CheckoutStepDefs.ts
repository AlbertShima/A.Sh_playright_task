import { expect } from "@playwright/test";
import { env, sauceUserByName } from "../../config/env";
import { buildCustomer } from "../../data/factories";
import { Then, When } from "../../fixtures";
import { loadSavedSession } from "../../pages/Session";
import { sumCents } from "../../utils/money";

const byValue = (a: number, b: number): number => a - b;

When("Step {string} : I go to application", async ({ loginPage }, _step: string) => {
  await loginPage.open();
});

When("Step {string} : I login : as {string} user", async ({ context, inventoryPage }, _step: string, username: string) => {
  // Uses the session saved once by the setup project, so no credentials are typed in the scenario.
  await loadSavedSession(context, sauceUserByName(username));
  await inventoryPage.open();
});

When("Step {string} : Add product {string} to the cart", async ({ inventoryPage, ctx }, _step: string, name: string) => {
  // Remember the catalogue price: the expected totals are calculated from it, not hardcoded.
  ctx.products.push(await inventoryPage.product(name));
  await inventoryPage.addToCart(name);
});

Then("Step {string} : The cart badge shows {string}", async ({ inventoryPage }, _step: string, count: string) => {
  await expect(inventoryPage.cartBadge).toHaveText(count);
});

When("Step {string} : I open the cart and click Checkout", async ({ inventoryPage, cartPage }, _step: string) => {
  await inventoryPage.openCart();
  await cartPage.checkout();
});

When("Step {string} : I submit the checkout information of a new customer", async ({ checkoutInfoPage }, _step: string) => {
  await checkoutInfoPage.submit(buildCustomer());
});

Then("Step {string} : The checkout overview page is displayed", async ({ checkoutOverviewPage }, _step: string) => {
  await checkoutOverviewPage.expectLoaded();
});

Then(
  "Step {string} : The overview lists the prices of the added products",
  async ({ checkoutOverviewPage, ctx }, _step: string) => {
    const listed = (await checkoutOverviewPage.linePrices()).sort(byValue);
    expect.soft(listed).toEqual(ctx.products.map((p) => p.price).sort(byValue));
  },
);

Then("Step {string} : Item total equals the sum of the item prices", async ({ checkoutOverviewPage, ctx }, _step: string) => {
  const { itemTotal } = await checkoutOverviewPage.summary();
  expect.soft(itemTotal).toBe(sumCents(ctx.products.map((p) => p.price)));
});

Then("Step {string} : Tax equals the configured tax rate of the item total", async ({ checkoutOverviewPage, ctx }, _step: string) => {
  const { tax } = await checkoutOverviewPage.summary();
  const expectedTax = Math.round(sumCents(ctx.products.map((p) => p.price)) * env.sauce.taxRate);
  expect.soft(tax, `tax = ${env.sauce.taxRate * 100}% of item total`).toBe(expectedTax);
});

Then("Step {string} : Total equals item total plus tax", async ({ checkoutOverviewPage, ctx }, _step: string) => {
  const { total } = await checkoutOverviewPage.summary();
  const itemTotal = sumCents(ctx.products.map((p) => p.price));
  expect.soft(total).toBe(itemTotal + Math.round(itemTotal * env.sauce.taxRate));
});
