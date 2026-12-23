import { Given, Then } from '@cucumber/cucumber';
import { expect } from '../utils/expect';
import { CustomWorld } from './world';
import { HomePage } from '../pages/home.page';

Given('the user launches the Demoblaze home page', async function (this: CustomWorld) {
  await new HomePage(this.page).goto();
});

Then('the page title should match the test data', async function (this: CustomWorld) {
  await expect(this.page).toHaveTitle(this.testData.title as string);
});

Then('the categories header should be displayed', async function (this: CustomWorld) {
  await expect(new HomePage(this.page).categoriesHeader).toBeVisible();
});

Then(
  'the product categories from the test data should be displayed',
  async function (this: CustomWorld) {
    const home = new HomePage(this.page);
    for (const category of this.testData.categories as string[]) {
      await expect(home.categoryLink(category)).toBeVisible();
    }
  },
);
