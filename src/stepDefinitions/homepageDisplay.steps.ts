import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { getProductDetails} from '../support/testData';

Then('I should see {int} products on the home page', async function (this: CustomWorld, expectedCount: number) {
  const count = await this.inventoryPage.itemCount();
  expect(count).toBe(expectedCount);
});

Then('every product card should show a name description price image and an {string} button',async function (this: CustomWorld, buttonLabel: string) {
    const names = await this.inventoryPage.getDisplayedNames();
    for (const name of names) {
      const complete = await this.inventoryPage.hasCompleteCard(name);
      expect(complete, `Product card "${name}" is missing an expected element`).toBeTruthy();
    }
    
  });

When('I open the product detail page for {string}', async function (this: CustomWorld, productName: string) {
  //this.scratch.catalogCard = { name: productName };
  await this.inventoryPage.openProductDetail(productName);
});

Then('the detail page should show the same name description and price as the catalog card for {string}', async function (this: CustomWorld, productName:string) {
    const detail = await this.inventoryPage.getProductDetail();
   // const expectedName = (this.scratch.catalogCard as { name: string }).name;
   const expectedtd = getProductDetails(productName);
    expect(detail.name).toBe(expectedtd.name);
    expect(detail.description).toBe(expectedtd.description);
    expect(detail.price).toBe(expectedtd.price);
  }
);

Then('a {string} link should return me to the catalog', async function (this: CustomWorld, linkLabel: string) {
  await this.inventoryPage.backToProducts();
  expect(await this.inventoryPage.isLoaded()).toBeTruthy();
});
