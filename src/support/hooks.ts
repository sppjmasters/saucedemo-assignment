import { Before, After, BeforeAll, AfterAll, Status, ITestCaseHookParameter, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, request } from 'playwright';
import { CustomWorld } from './world';
setDefaultTimeout(15 * 1000);

let browser: Browser;

//export const BASE_URL = 'https://rahulshettyacademy.com/client/#/auth/login';
//export const BASE_URL = 'https://rahulshettyacademy.com/angularpractice/';
export const BASE_URL = 'https://practice-automation.com/popups/';


BeforeAll(async function () {
  browser = await chromium.launch({ headless: false });
  /*const apicon = await request.newContext();
  const apiresponse = await apicon.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
    data: {
      userEmail: "spandanamasters25@gmail.com",
      userPassword: "Testing01"
    }
  });
  const json = await apiresponse.json();
  const token = await json.token;
 await console.log(token)*/;

});

Before(async function (this: CustomWorld) {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
  this.initPageObjects();
  await this.page.goto(BASE_URL);
});

After(async function (this: CustomWorld, { result }: ITestCaseHookParameter) {
  if (result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }
  await this.page?.close();
  await this.context?.close();
});

AfterAll(async function () {
  await browser?.close();
});
