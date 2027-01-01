import { test, expect } from '../fixtures/base.fixture';
import { CHECKOUT_INFO, MESSAGES, PRODUCTS } from '../test-data/data';
import users from '../test-data/users.json';
import { parsePrice, sumPrices } from '../utils/format.util';

test('locked out user sees error message',{tag: ['@smoke','@regression']}, async ({ loginPage }) => {
  await loginPage.login(users.LOCKED_USER, users.PASSWORD);
  await expect(loginPage.errorMessage).toHaveText(MESSAGES.lockedOutError);
});

test('standard user can complete checkout and verify subtotal', {tag: ['@regression']}, async ({
  loggedInInventory,
  cartPage,
  checkoutPage,
}) => {
  // Inventory page actions
  await loggedInInventory.addProductToCart(PRODUCTS.backpack.addButtonId);
  await loggedInInventory.addProductToCart(PRODUCTS.bikeLight.addButtonId);
  await loggedInInventory.openCart();

  // Cart page actions
  const priceTexts = await cartPage.getAllItemPrices();
  const expectedSubtotal = sumPrices(priceTexts.map(parsePrice));
  await cartPage.proceedToCheckout();

  // Checkout page actions
  await checkoutPage.fillCustomerInfo(
    CHECKOUT_INFO.validUser.firstName,
    CHECKOUT_INFO.validUser.lastName,
    CHECKOUT_INFO.validUser.postalCode
  );

  const subtotalText = await checkoutPage.getSubtotalText();
  expect(parsePrice(subtotalText)).toBe(expectedSubtotal);

  await checkoutPage.finishOrder();
  await expect(checkoutPage.completeHeader).toHaveText(MESSAGES.orderComplete);
});