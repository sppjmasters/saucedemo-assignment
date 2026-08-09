import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { getCheckoutInfo, getCheckoutValidationCases } from '../support/testData';

When('I proceed to checkout', async function (this: CustomWorld) {
  await this.inventoryPage.goToCart();
  await this.cartPage.proceedToCheckout();
});

When('I fill in the checkout information with valid details', async function (this: CustomWorld) {
  const { firstName, lastName, postalCode } = getCheckoutInfo();
  await this.checkoutInfoPage.fillInfo(firstName, lastName, postalCode);
});

When('I continue to the order overview', async function (this: CustomWorld) {
  await this.checkoutInfoPage.continueToOverview();
});

When('I click Finish', async function (this: CustomWorld) {
  await this.checkoutOverviewPage.finish();
});

Then('I should see the order confirmation {string}', async function (this: CustomWorld, expectedText: string) {
  const header = await this.checkoutCompletePage.getHeaderText();
  expect(header).toBe(expectedText);
});

Then('the displayed total should equal the item total plus tax', async function (this: CustomWorld) {
  const itemTotal = await this.checkoutOverviewPage.getItemTotal();
  const tax = await this.checkoutOverviewPage.getTax();
  const total = await this.checkoutOverviewPage.getTotal();
  expect(total).toBeCloseTo(itemTotal + tax, 2);
});

When('I cancel the checkout information page', async function (this: CustomWorld) {
  await this.checkoutInfoPage.cancel();
});


Then('the checkout form should show the correct error for every required-field case in the test data',async function (this: CustomWorld) {
    for (const testCase of getCheckoutValidationCases()) {
      await this.checkoutInfoPage.fillInfo(testCase.firstName, testCase.lastName, testCase.postalCode);
      await this.checkoutInfoPage.continueToOverview();
      const actual = await this.checkoutInfoPage.getErrorText();
      expect(actual).toContain(testCase.expectedError);
    }
  }
);
