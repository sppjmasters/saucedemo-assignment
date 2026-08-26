import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

const BASE_URL = 'https://practice-automation.com/popups/';
Given('I launch the url for popup', async function (this: CustomWorld) {
    expect(await this.page.url()).toEqual(BASE_URL);
});

When('I click the popup button', async function (this: CustomWorld) {
    await this.RahulShettylogin.clickpopupbutton();
       await this.page.pause();
});

When('I should accept the popup sucessfully', async function(this:CustomWorld){
    await this.page.on('dialog', dialog => dialog.accept());
});