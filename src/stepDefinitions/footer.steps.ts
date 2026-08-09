import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { getFooterLinks } from '../support/testData';


Then('every footer icon should navigate to its expected external domain',async function (this: CustomWorld) {
    for (const footericons of getFooterLinks()) {

      const [newPage] = await Promise.all([
        this.context.waitForEvent('page'),
        this.homepage.clickFootericons(footericons.icon),
      ]);
      await newPage.waitForLoadState('domcontentloaded');
      const hostname = new URL(newPage.url()).hostname;
      await newPage.close();

      expect(hostname.endsWith(footericons.url), `Expected "${footericons.icon}" to navigate to domain "${footericons.icon}", got "${hostname}"`).toBeTruthy();
    }
  }
);
