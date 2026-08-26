import {Given,When,Then} from '@cucumber/cucumber';
import {expect} from '@playwright/test';
import {CustomWorld} from '../support/world';
import {getangularcreds} from '../support/testData';

const BASE_URL = 'https://rahulshettyacademy.com/angularpractice/';

Given('I am on the rahulshetty angular login page', async function (this: CustomWorld) {
    expect(await this.page.url()).toEqual(BASE_URL);
});

Then('I fill the name email and password with valid creds', async function(this:CustomWorld) {
    const td = getangularcreds();
    console.log(td.name,td.email,td.password);
    await this.RahulShettylogin.fillnamepasswordemail(td.name, td.email, td.password);
});

Then('I check the checkbox', async function(this:CustomWorld) {
    await this.RahulShettylogin.clickcheckbox();
});

Then('I make selection of gender', async function(this:CustomWorld) {
await expect(await this.RahulShettylogin.selectgender()).toEqual('Female');
});