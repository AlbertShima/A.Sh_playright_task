import type { Locator, Page } from "@playwright/test";
import { type Cents, parseMoney } from "../utils/money";

export interface Product {
  name: string;
  price: Cents;
}

const ITEM_NAME = '[data-test="inventory-item-name"]';
const ITEM_PRICE = '[data-test="inventory-item-price"]';

export class InventoryPage {
  readonly items: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.items = page.locator('[data-test="inventory-item"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  /** Opens the catalogue directly (the user must already be logged in). */
  async open(): Promise<void> {
    await this.page.goto("/inventory.html");
    await this.items.first().waitFor();
  }

  /** Names and prices as shown in the catalogue. */
  async products(): Promise<Product[]> {
    const products: Product[] = [];
    for (const item of await this.items.all()) {
      products.push({
        name: (await item.locator(ITEM_NAME).innerText()).trim(),
        price: parseMoney(await item.locator(ITEM_PRICE).innerText()),
      });
    }
    return products;
  }

  /** Name + price as shown in the catalogue for one product. */
  async product(productName: string): Promise<Product> {
    const price = parseMoney(await this.item(productName).locator(ITEM_PRICE).innerText());
    return { name: productName, price };
  }

  async addToCart(productName: string): Promise<void> {
    await this.item(productName).getByRole("button", { name: "Add to cart" }).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  private item(productName: string): Locator {
    return this.items.filter({
      has: this.page.locator(ITEM_NAME).getByText(productName, { exact: true }),
    });
  }
}
