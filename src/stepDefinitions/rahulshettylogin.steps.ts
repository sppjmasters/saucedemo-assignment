import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { getUser,getCreds } from '../support/testData';

const BASE_URL = 'https://rahulshettyacademy.com/client/#/auth/login';
Given('I am on the rahulshetty login page', async function (this: CustomWorld) {
  expect(await this.page.url()).toEqual(BASE_URL);
});

Then('I login with valid creds', async function(this:CustomWorld)
{
    const user = getCreds();
    await this.loginPage.fillCredentialsrahulshetty(user.username, user.password);

});
When('I click the rahul shetty login button', async function(this:CustomWorld){
    await this.loginPage.clickRahulLogin();
});
Then ('I should land on the rahulshetty home page', async function (this: CustomWorld){
 expect(await this.homepage.isLanded()).toBeTruthy();
});
