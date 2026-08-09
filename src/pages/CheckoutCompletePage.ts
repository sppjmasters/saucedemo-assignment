import { Page, Locator } from 'playwright';
import { HomePage } from './HomePage';

export class CheckoutCompletePage extends HomePage {
completeHeader: Locator;
 backHomeButton: Locator;
 dispatchmessageinfo:Locator

  constructor(page: Page) {
    super(page);
    this.completeHeader = page.locator('.complete-header');
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
    this.dispatchmessageinfo = page.locator('[data-test="complete-text"]')
  }

  async getHeaderText(): Promise<string> {
    return (await this.completeHeader.textContent())?.trim() ?? '';
  }

  async backToProducts(): Promise<void> {
    await this.backHomeButton.click();
  }
}
