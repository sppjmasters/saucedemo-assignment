import { Page, Locator } from 'playwright';
import { HomePage } from './HomePage';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends HomePage {
   productList: Locator;
   productItems: Locator;
 sortDropdown: Locator;
   pageTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.productList = page.locator('.inventory_list');
    this.productItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.pageTitle = page.locator('.title');
  }

  async isLoaded(): Promise<boolean> {
    const title = await this.pageTitle.textContent();
    return title?.trim() === 'Products' && (await this.productList.isVisible());
  }

  async itemCount(): Promise<number> {
    return this.productItems.count();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getDisplayedNames(): Promise<string[]> {
    return this.productItems.locator('.inventory_item_name').allTextContents();
  }

  async getDisplayedPrices(): Promise<number[]> {
    const priceTexts = await this.productItems.locator('.inventory_item_price').allTextContents();
    return priceTexts.map((p) => parseFloat(p.replace('$', '')));
  }

  /** Returns the src attribute of every product image, in display order. */
  async getImageSources(): Promise<string[]> {
    return this.page.locator('.inventory_item_img img').evaluateAll((imgs) =>
      imgs.map((img) => (img as HTMLImageElement).src)
    );
  }

  private itemCard(productName: string): Locator {
    return this.productItems.filter({ hasText: productName });
  }

  async hasCompleteCard(productName: string): Promise<boolean> {
    const card = this.itemCard(productName);
    const name = await card.locator('.inventory_item_name').isVisible();
    const desc = await card.locator('.inventory_item_desc').isVisible();
    const price = await card.locator('.inventory_item_price').isVisible();
    const img = await card.locator('.inventory_item_img img').isVisible();
    const addBtn = await card.getByRole('button', { name: 'Add to cart' }).isVisible();
    return name && desc && price && img && addBtn;
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.itemCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.itemCard(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async openProductDetail(productName: string): Promise<void> {
    await this.itemCard(productName).locator('.inventory_item_name').click();
  }

  async getProductDetail(): Promise<{ name: string; description: string; price: string }> {
    const name = (await this.page.locator('.inventory_details_name').textContent()) ?? '';
    const description = (await this.page.locator('.inventory_details_desc').textContent()) ?? '';
    const price = (await this.page.locator('.inventory_details_price').textContent()) ?? '';
    return { name: name.trim(), description: description.trim(), price: price.trim() };
  }

  async backToProducts(): Promise<void> {
    await this.page.getByRole('button', { name: 'Back to products' }).click();
  }

  async checkthebuttonChange(expectedLabel:string):Promise<boolean>{
 return (await this.page.getByRole('button', { name: expectedLabel }).first().isVisible());
  }
}
