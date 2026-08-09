import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { getUser, getExpectedLoginError, getLoginSuccessUsers, getLoginValidationCases } from '../support/testData';


const BASE_URL = 'https://www.saucedemo.com/';

Given('I am on the SauceDemo login page', async function (this: CustomWorld) {
  expect(await this.page.url()).toEqual(BASE_URL);
});


Given('I enter credentials for user {string}', async function (this: CustomWorld, userKey: string) {
  const user = getUser(userKey);
  await this.loginPage.fillCredentials(user.username, user.password);
});

When('I click the Login button', async function (this: CustomWorld) {
  await this.loginPage.submit();
});

Given('I am logged in as {string}', async function (this: CustomWorld, userKey: string) {
  const user = getUser(userKey);
  await this.loginPage.login(user.username, user.password);
  expect(await this.inventoryPage.isLoaded()).toBeTruthy();
});

Then('I should land on the products home page', async function (this: CustomWorld) {
  expect(await this.inventoryPage.isLoaded()).toBeTruthy();
});


Then('I should see the expected login error for user {string}', async function (this: CustomWorld, userKey: string) {
  const user = getUser(userKey);
  const expectedError = user.expectedError;
  const actual = await this.loginPage.getErrorText();
  expect(actual).toContain(expectedError);
});

Then('I should remain on the login page', async function (this: CustomWorld) {
  expect(await this.loginPage.isOnLoginPage()).toBeTruthy();
});


Then('each user in the login test data should be able to log in and reach the products home page',async function (this: CustomWorld) {
    for (const userKey of getLoginSuccessUsers()) {
      const user = getUser(userKey);
      //await this.loginPage.goto(BASE_URL);//login data should be checked
      await this.loginPage.login(user.username, user.password);
      const loaded = await this.inventoryPage.isLoaded();
      expect(loaded, `Login did not reach the home page for user "${userKey}" (${user.username})`).toBeTruthy();
      await this.inventoryPage.logout();
    }
  }
);


Then('the user should be displayed with the correct error for login without filling the mandatory fields',async function (this: CustomWorld) {
    for (const testCase of getLoginValidationCases()) {
      await this.loginPage.goto(BASE_URL);
      await this.loginPage.login(testCase.username, testCase.password);
      const actual = await this.loginPage.getErrorText();
      expect(//need to check
        actual,
        `Expected error containing "${testCase.expectedError}" for username="${testCase.username}", password="${testCase.password}", got "${actual}"`
      ).toContain(testCase.expectedError);
      expect(await this.loginPage.isOnLoginPage()).toBeTruthy();
    }
  }
);
