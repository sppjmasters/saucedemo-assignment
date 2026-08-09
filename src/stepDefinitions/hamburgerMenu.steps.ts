import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('I log out via the hamburger menu', async function (this: CustomWorld) {
  await this.inventoryPage.logout();
});

Then('I should be on the login page', async function (this: CustomWorld) {
  expect(await this.loginPage.isOnLoginPage()).toBeTruthy();
});

When('I click the {string} link in the hamburger menu', async function (this: CustomWorld, linkLabel: string) {
  const url = await this.inventoryPage.clickAbout();
});

Then('the user should be navigated to {string}', async function (this: CustomWorld, expectedDomain: string) {
  const url = this.page.url();
  const hostname = new URL(url).hostname;
  expect(hostname,'current loaded hostname page').toContain(expectedDomain);
});
