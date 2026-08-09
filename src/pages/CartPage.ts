import { Page, Locator } from 'playwright';
import { HomePage } from './HomePage';

export class CartPage extends HomePage {
   cartItems: Locator;
   checkoutButton: Locator;
   continueShoppingButton: Locator;
   pageTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.pageTitle = page.locator('.title');
  }

  async isLoaded(): Promise<boolean> {
    const title = await this.pageTitle.textContent();
    return title?.trim() === 'Your Cart';
  }

  async getItemNames(): Promise<string[]> {
    return this.cartItems.locator('.inventory_item_name').allTextContents();
  }

  async itemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async removeItem(productName: string): Promise<void> {
    await this.cartItems
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
