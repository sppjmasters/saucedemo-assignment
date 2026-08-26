import { Page, Locator } from 'playwright';

/**
 * BasePage centralizes behavior common to every authenticated page:
 * the hamburger/side menu (Logout, Reset App State, About) and the cart badge.
 * Concrete page objects extend this instead of re-implementing shared UI.
 */
export class HomePage {
   page: Page;
   menuButton: Locator;
   closeMenuButton: Locator;
   logoutLink: Locator;
   resetAppStateLink: Locator;
   aboutLink: Locator;
   allItemsLink: Locator;
   cartBadge: Locator;
   cartLink: Locator;
   twitter: Locator;
  facebook: Locator;
  linkedIn: Locator;
  rahulhomepage:Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.closeMenuButton = page.getByRole('button', { name: 'Close Menu' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.resetAppStateLink = page.getByRole('link', { name: 'Reset App State' });
    this.aboutLink = page.getByRole('link', { name: 'About' });
    this.allItemsLink = page.getByRole('link', { name: 'All Items' });
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.twitter= page.locator('.social_twitter');
  this.facebook = page.locator('.social_facebook');
  this.linkedIn= page.locator('.social_linkedin');
  this.rahulhomepage = page.locator('.blinkingText').first();}

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

async isLanded():Promise<boolean>{
  return await this.rahulhomepage.isVisible();
}

  async logout(): Promise<void> {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.resetAppStateLink.click();
    await this.closeMenuButton.click();
  }

  /** Clicks 'About' and returns the resulting page's URL (for domain verification). */
  async clickAbout(): Promise<string> {
    await this.openMenu();
    await this.aboutLink.click();
    await this.page.waitForLoadState('domcontentloaded');
    return this.page.url();
  }

  async getCartCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) return 0;
    const text = await this.cartBadge.textContent();
    return text ? parseInt(text, 10) : 0;
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async clickFootericons(icon:string): Promise<void>{
    switch (icon.toLowerCase()) {
        case 'twitter':
            await this.twitter.click();
            break;

        case 'facebook':
         await this.facebook.click();
            break;

        case 'linkedin':
           await this.linkedIn.click();
            break;

        default:
            throw new Error(`icon not available`);
    }
  }
  
}
