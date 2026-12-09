import { test, expect } from '@playwright/test';
let itemToAdd = [
  { name: 'Espresso Macchiato', price: 12.00, quantity: 1 },
  { name: 'Cappuccino', price: 19.00, quantity: 1 }
];

let addedItems = [];

test.describe('cart content', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://coffee-cart.app/');
  });

  test('added items are displayed in the cart', async ({ page }) => {
    for (const item of itemToAdd) {
      const itemLocator = `[data-test="${item.name.replace(' ', '_')}"]`;
      await page.locator(itemLocator).click();
      addedItems.push({ name: item.name, price: item.price, quantity: item.quantity });
    }
    await page.getByRole('link', { name: 'Cart page' }).click();
    for (const item of addedItems) {
      await expect(page.locator('#app')).toContainText(item.name);
      await expect(page.locator('#app')).toContainText(`$${item.price.toFixed(2)} x ${item.quantity}`);
    }
  });
});