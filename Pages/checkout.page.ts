import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly subtotalLabel: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

  constructor(private page: Page) {
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.locator('#continue');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.finishButton = page.locator('#finish');
    this.completeHeader = page.locator('.complete-header');
  }

  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async getSubtotalText(): Promise<string> {
    return await this.subtotalLabel.innerText();
  }

  async finishOrder() {
    await this.finishButton.click();
  }
}