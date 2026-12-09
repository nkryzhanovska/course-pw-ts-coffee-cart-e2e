import { test, expect } from '@playwright/test';
//the item to add value should be come from the data file
const itemName = 'Flat White';
const itemLocator = `[data-test="${itemName.replace(' ', '_')}"]`;
const itemPrice = '$18.00';

test.describe('add item to the cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://coffee-cart.app/');
  });

  test('verify item is added to the cart', async ({ page }) => {
  await expect(page.getByRole('heading', { name: `${itemName} $` })).toBeVisible();
  await page.locator(itemLocator).click();
  await page.getByRole('link', { name: 'Cart page' }).click();
  await expect(page.locator('#app')).toContainText(itemName);
  await expect(page.locator('#app')).toContainText(`${itemPrice} x 1`);
  });
});