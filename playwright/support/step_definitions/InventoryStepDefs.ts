import { expect } from "@playwright/test";
import { Then, When } from "../../fixtures/fixtures";
import { InventoryPage } from "../locators/InventoryPage";
import { toNumber } from "../Utils";

Then("Step {string} : The page title is {string}", async ({ page }, _stepNo: string, title: string) => {
  await expect(page.locator(InventoryPage.title)).toHaveText(title);
});

When("Step {string} : Add product {string} to the cart", async ({ page }, _stepNo: string, product: string) => {
  await page
    .locator(InventoryPage.inventoryItem)
    .filter({ hasText: product })
    .getByRole("button", { name: "Add to cart" })
    .click();
});

When("Step {string} : Remove product {string} from the cart", async ({ page }, _stepNo: string, product: string) => {
  await page
    .locator(InventoryPage.inventoryItem)
    .filter({ hasText: product })
    .getByRole("button", { name: "Remove" })
    .click();
});

Then("Step {string} : The cart badge shows {string}", async ({ page }, _stepNo: string, count: string) => {
  if (count === "0") {
    await expect(page.locator(InventoryPage.cartBadge)).toHaveCount(0);
  } else {
    await expect(page.locator(InventoryPage.cartBadge)).toHaveText(count);
  }
});

When("Step {string} : Open the cart", async ({ page }, _stepNo: string) => {
  await page.locator(InventoryPage.cartLink).click();
});

When("Step {string} : Sort products by {string}", async ({ page }, _stepNo: string, option: string) => {
  await page.locator(InventoryPage.sortDropdown).selectOption({ label: option });
});

Then("Step {string} : The first product is {string}", async ({ page }, _stepNo: string, product: string) => {
  await expect(page.locator(InventoryPage.itemName).first()).toHaveText(product);
});

Then("Step {string} : The products are sorted by price {string}", async ({ page }, _stepNo: string, order: string) => {
  const prices = (await page.locator(InventoryPage.itemPrice).allTextContents()).map(toNumber);
  const sorted = [...prices].sort((a, b) => (order === "ascending" ? a - b : b - a));
  expect(prices).toEqual(sorted);
});

Then("Step {string} : There are {int} products on the page", async ({ page }, _stepNo: string, count: number) => {
  await expect(page.locator(InventoryPage.inventoryItem)).toHaveCount(count);
});
