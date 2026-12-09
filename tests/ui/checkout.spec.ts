import { env, type SauceUser } from "../../src/config/env";
import { buildCustomer } from "../../src/data/factories";
import { expect, test } from "../../src/fixtures";
import { sumCents } from "../../src/utils/money";

interface CheckoutCase {
  user: SauceUser;
  tag: string;
  /** Set for users with a known, reported bug: the test is expected to fail. */
  knownDefect?: string;
}

const byValue = (a: number, b: number): number => a - b;

const cases: CheckoutCase[] = [
  { user: "standard", tag: "@smoke" },
  {
    user: "problem",
    tag: "@regression",
    knownDefect:
      "KNOWN DEFECT: problem_user cannot complete checkout (checkout form / cart actions are broken). " +
      "Marked test.fail(): it is reported as 'expected to fail'; if the bug gets fixed the test turns red so the marker is removed.",
  },
];

for (const { user, tag, knownDefect } of cases) {
  test.describe(`Checkout as ${user} user`, () => {
    test.use({ sauceUser: user });

    test(
      "checkout overview item total, tax and total match the item prices",
      { tag, annotation: knownDefect ? [{ type: "known-defect", description: knownDefect }] : [] },
      async ({ inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
        test.fail(Boolean(knownDefect), knownDefect);

        await inventoryPage.open();
        const chosen = (await inventoryPage.products()).slice(0, 2);
        expect(chosen, "the catalogue should have at least two products").toHaveLength(2);

        await test.step("add two items to the cart", async () => {
          for (const product of chosen) await inventoryPage.addToCart(product.name);
          await expect(inventoryPage.cartBadge).toHaveText(String(chosen.length));
        });

        await test.step("go to the checkout overview", async () => {
          await inventoryPage.openCart();
          await cartPage.checkout();
          await checkoutInfoPage.submit(buildCustomer());
          await checkoutOverviewPage.expectLoaded();
        });

        await test.step("totals agree with the catalogue prices", async () => {
          // Expected values are calculated from the prices read in the catalogue, not hardcoded.
          const expectedItemTotal = sumCents(chosen.map((p) => p.price));
          const expectedTax = Math.round(expectedItemTotal * env.sauce.taxRate);
          const summary = await checkoutOverviewPage.summary();

          expect.soft((await checkoutOverviewPage.linePrices()).sort(byValue)).toEqual(chosen.map((p) => p.price).sort(byValue));
          expect.soft(summary.itemTotal, "item total = sum of item prices").toBe(expectedItemTotal);
          expect.soft(summary.tax, `tax = ${env.sauce.taxRate * 100}% of item total`).toBe(expectedTax);
          expect.soft(summary.total, "total = item total + tax").toBe(expectedItemTotal + expectedTax);
        });
      },
    );
  });
}
