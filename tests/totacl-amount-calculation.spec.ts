import { test, expect } from '@playwright/test';
let totalAmount = 0;
function calculateTotalAmount(itemPrice: number, quantity: number): void {
  totalAmount += itemPrice * quantity;
}
// Define the items to be added to the cart should be come from the data file
let itemToAdd = [
  { name: 'Espresso Macchiato', price: 12.00, quantity: 1 },
  { name: 'Cappuccino', price: 19.00, quantity: 2 },
  { name: 'Flat White', price: 18.00, quantity: 1 }
];

test.describe('total amount calculation', () => {
  test.beforeEach(async ({ page }) => {
    totalAmount = 0;
    await page.goto('https://coffee-cart.app/');
  });

  test('should calculate total amount correctly', async ({ page }) => {
    for (const item of itemToAdd) {
      const itemLocator = `[data-test="${item.name.replace(' ', '_')}"]`;
      for (let i = 0; i < item.quantity; i++) {
        await page.locator(itemLocator).click();
      }
      calculateTotalAmount(item.price, item.quantity);
      if (await page.getByText("It's your lucky day! Get an extra cup of Mocha for $4.").isVisible()) {
        await page.getByRole('button', { name: 'Nah, I\'ll skip.' }).click();
      }
    }
    await expect(page.locator('[data-test="checkout"]')).toContainText(`Total: $${totalAmount.toFixed(2)}`);
  });
}); 