import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly cartLink: Locator;

  constructor(private page: Page) {
    this.title = page.locator('.title');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async verifyLoaded() {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.title).toHaveText('Products');
  }

  async addProductToCart(addButtonTestId: string) {
    await this.page.locator(addButtonTestId).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}