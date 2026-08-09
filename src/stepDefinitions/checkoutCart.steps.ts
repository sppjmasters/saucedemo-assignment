import { Given, When, Then } from '@cucumber/cucumber';
import { DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('I add {string} to the cart', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.addProductToCart(productName);
});

Given('I have added {string} and {string} to the cart',async function (this: CustomWorld, first: string, second: string) {
    await this.inventoryPage.addProductToCart(first);
    await this.inventoryPage.addProductToCart(second);
  }
);

Given('I have added {string} to the cart', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.addProductToCart(productName);
});


Given('I have added the following products to the cart:', async function (this: CustomWorld, table: DataTable) {
  const products = table.raw().map((row) => row[0]);
  for (const product of products) {
    await this.inventoryPage.addProductToCart(product);
  }
});

When('I open the cart', async function (this: CustomWorld) {
  await this.inventoryPage.goToCart();
  expect(await this.cartPage.isLoaded()).toBeTruthy();
});

Then('the cart icon should show {string}', async function (this: CustomWorld, expectedCount: string) {
  const count = await this.inventoryPage.getCartCount();
  expect(count).toBe(parseInt(expectedCount, 10));
});

Then('the {string} button should now be updated to {string}',async function (this: CustomWorld, productName: string, expectedLabel: string) {
  expect(await this.inventoryPage.checkthebuttonChange(expectedLabel)).toBeTruthy();
  });

Then('the cart should list exactly these products {string} and {string}', async function (this: CustomWorld, first: string, second:string) {
  const expected = [first, second].sort();
    const actual = (await this.cartPage.getItemNames()).sort();
    expect(actual).toEqual(expected);
});

When('I remove {string} from the home page', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.removeProductFromCart(productName);
});

When('I remove {string} from the cart page', async function (this: CustomWorld, productName: string) {
  await this.cartPage.removeItem(productName);
});

Then('the cart should contain {int} items', async function (this: CustomWorld, expectedCount: number) {
  const count = await this.cartPage.itemCount();
  expect(count).toBe(expectedCount);
});

Then('the cart should contain {int} item', async function (this: CustomWorld, expectedCount: number) {
  const count = await this.cartPage.itemCount();
  expect(count).toBe(expectedCount);
});

When('I click {string}', async function (this: CustomWorld, buttonLabel: string) {
  if (buttonLabel === 'Continue Shopping') {
    await this.cartPage.continueShopping();
  } else if (buttonLabel === 'Checkout') {
    await this.cartPage.proceedToCheckout();
  } else {
    throw new Error(`Unhandled button label "${buttonLabel}" in generic 'I click' step.`);
  }
});

Then('I should be back on the products home page', async function (this: CustomWorld) {
  expect(await this.inventoryPage.isLoaded()).toBeTruthy();
});

Then('I should be on the {string} page', async function (this: CustomWorld, expectedTitle: string) {
  const title = await this.page.locator('.title').textContent();
  expect(title?.trim()).toBe(expectedTitle);
});
