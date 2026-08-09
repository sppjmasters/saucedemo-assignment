import { Page, Locator } from 'playwright';
import { HomePage } from './HomePage';

export class CheckoutOverviewPage extends HomePage {
 cartItems: Locator;
   itemTotalLabel: Locator;
   tax: Locator;
   total: Locator;
   finishButton: Locator;
   cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.itemTotalLabel = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  private async parseMoney(locator: Locator): Promise<number> {
    const text = await locator.textContent();
    const match = text?.match(/\$([\d.]+)/);
    return match ? parseFloat(match[1]) : NaN;
  }

  async getItemPrices(): Promise<number[]> {
    const priceTexts = await this.cartItems.locator('.inventory_item_price').allTextContents();
    return priceTexts.map((p) => parseFloat(p.replace('$', '')));
  }

  async getItemTotal(): Promise<number> {
    return this.parseMoney(this.itemTotalLabel);
  }

  async getTax(): Promise<number> {
    return this.parseMoney(this.tax);
  }

  async getTotal(): Promise<number> {
    return this.parseMoney(this.total);
  }

  async itemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
