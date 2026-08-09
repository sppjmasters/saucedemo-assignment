import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { SortOption as SortLocatorValue } from '../pages/InventoryPage';
import { getSortOptions } from '../support/testData';

const SORT_OPTION_MAP: Record<string, SortLocatorValue> = {
  'Price (low to high)': 'lohi',
  'Price (high to low)': 'hilo',
  'Name (A to Z)': 'az',
  'Name (Z to A)': 'za',
};

Then(
  'the products should be correctly sorted for every price sort option',async function (this: CustomWorld) {
    for (const { option, direction } of getSortOptions()) {
      const locatorValue = SORT_OPTION_MAP[option];
      if (!locatorValue) {
        throw new Error(`Unknown sort option "${option}" in test data. Expected one of: ${Object.keys(SORT_OPTION_MAP).join(', ')}`);
      }
      await this.inventoryPage.sortBy(locatorValue);
      const prices = await this.inventoryPage.getDisplayedPrices();
      const sorted = [...prices].sort((a, b) => (direction === 'ascending' ? a - b : b - a));
      expect(prices, `Prices not in ${direction} order after selecting "${option}"`).toEqual(sorted);
    }
  }
);
