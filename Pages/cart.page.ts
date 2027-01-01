import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly itemPrices: Locator;
  readonly checkoutButton: Locator;

  constructor(private page: Page) {
    this.itemPrices = page.locator('.inventory_item_price');
    this.checkoutButton = page.locator('#checkout');
  }

  async getAllItemPrices(): Promise<string[]> {
    return await this.itemPrices.allInnerTexts();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}