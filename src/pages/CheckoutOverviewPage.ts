import { expect, type Locator, type Page } from "@playwright/test";
import { type Cents, parseMoney } from "../utils/money";

export interface OrderSummary {
  itemTotal: Cents;
  tax: Cents;
  total: Cents;
}

export class CheckoutOverviewPage {
  readonly itemPrices: Locator;
  readonly itemTotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;

  constructor(private readonly page: Page) {
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.itemTotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
    await expect(this.totalLabel).toBeVisible();
  }

  /** Prices of the line items listed on the overview. */
  async linePrices(): Promise<Cents[]> {
    return (await this.itemPrices.allInnerTexts()).map(parseMoney);
  }

  async summary(): Promise<OrderSummary> {
    return {
      itemTotal: parseMoney(await this.itemTotalLabel.innerText()),
      tax: parseMoney(await this.taxLabel.innerText()),
      total: parseMoney(await this.totalLabel.innerText()),
    };
  }
}
