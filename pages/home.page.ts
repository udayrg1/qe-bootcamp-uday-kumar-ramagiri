import { Page, Locator } from '@playwright/test';
import { loadLocators, resolveLocator } from '../utils/json-loader';

const locators = loadLocators('home');

export class HomePage {
  readonly page: Page;
  readonly categoriesHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.categoriesHeader = page.locator(locators.categoriesHeader);
  }

  categoryLink(name: string): Locator {
    return this.page.locator(resolveLocator(locators.categoryLink, { name }));
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }
}
