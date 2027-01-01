import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../Pages/login.page';
import { InventoryPage } from '../Pages/inventory.page';
import { CartPage } from '../Pages/cart.page';
import { CheckoutPage } from '../Pages/checkout.page';
import users from '../test-data/users.json';

type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  loggedInInventory: InventoryPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  // Pre-authenticated fixture that logs in and lands on the Inventory page
  loggedInInventory: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.login(users.STANDARD_USER, users.PASSWORD);
    await inventoryPage.verifyLoaded();
    await use(inventoryPage);
  },
});

export { expect };