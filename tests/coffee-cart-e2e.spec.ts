import { test, expect } from '@playwright/test';
//the item to add value should be come from the data file

let itemToAdd = [
  { name: 'Espresso Macchiato', price: 12.00, quantity: 1 },
  { name: 'Cappuccino', price: 19.00, quantity: 1 },
  { name: 'Mocha', price: 8.00, quantity: 1 },
  { name: 'Flat White', price: 18.00, quantity: 1 },
  { name: 'Americano', price: 7.00, quantity: 1 },
  { name: 'Cafe Latte', price: 16.00, quantity: 1 },
  { name: 'Espresso Con Panna', price: 14.00, quantity: 1 },
  { name: 'Cafe Breve', price: 15.00, quantity: 1 },
  { name: 'Espresso', price: 10.00, quantity: 1 }
];

let addedItems = [];

let userDetails = {
  name: 'name',
  email: 'name@name.com'
};

let totalAmount = 0;
function calculateTotalAmount(itemPrice: number, quantity: number): void {
  totalAmount += itemPrice * quantity;
}

test.describe('testing the coffee cart features', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://coffee-cart.app/');
  });

  test('adding item to the cart and checking the cart contents', async ({ page }) => {
    const itemLocator = `[data-test="${itemToAdd[0].name.replace(' ', '_')}"]`;
    await page.locator(itemLocator).click();
    await page.getByRole('link', { name: 'Cart page' }).click();
    await expect(page.locator('#app')).toContainText(`${itemToAdd[0].name}`);
    await expect(page.locator('#app')).toContainText(`$${itemToAdd[0].price.toFixed(2)} x ${itemToAdd[0].quantity}`);
  });

  test('the checkout form fills with user details correctly', async ({ page }) => {
    const itemLocator = `[data-test="${itemToAdd[1].name.replace(' ', '_')}"]`;
    await page.locator(itemLocator).click();
    await page.locator('[data-test="checkout"]').click();
    await page.getByText('Payment details×We will send').click();
    await page.getByRole('textbox', { name: 'Name' }).fill(userDetails.name);
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue(userDetails.name);
    await page.getByRole('textbox', { name: 'Email' }).fill(userDetails.email);
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue(userDetails.email);
  });

  test('the checkout form submits with filled user details', async ({ page }) => {
    const itemLocator = `[data-test="${itemToAdd[2].name.replace(' ', '_')}"]`;
    await page.locator(itemLocator).click();
    await page.locator('[data-test="checkout"]').click();
    await page.getByText('Payment details×We will send').click();
    await page.getByRole('textbox', { name: 'Name' }).fill(userDetails.name);
    await page.getByRole('textbox', { name: 'Email' }).fill(userDetails.email);
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.locator('#app')).toContainText('Thanks for your purchase. Please check your email for payment.');
  });

  test('added items and check the total amount calculating', async ({ page }) => {
    totalAmount = 0;
    for (let i = 1; i >= 0; i--) {
      const item = itemToAdd[i];
      const itemLocator = `[data-test="${item.name.replace(' ', '_')}"]`;
      await page.locator(itemLocator).click();
      calculateTotalAmount(item.price, item.quantity);
    }
    await expect(page.locator('[data-test="checkout"]')).toContainText(`Total: $${totalAmount.toFixed(2)}`);
  });

  test('checking the cart contents the bonus drink', async ({ page }) => {
    for (let i = 2; i >= 0; i--) {
      const item = itemToAdd[i];
      const itemLocator = `[data-test="${item.name.replace(' ', '_')}"]`;
      await page.locator(itemLocator).click();
    }
    await page.getByRole('button', { name: 'Yes, of course!' }).click();
    await page.getByRole('link', { name: 'Cart page' }).click();
    await expect(page.locator('#app')).toContainText('(Discounted) Mocha');
  });

  test('checking the quantity is changed in the cart', async ({ page }) => {
    const itemLocator = `[data-test="${itemToAdd[3].name.replace(' ', '_')}"]`;
    await page.locator(itemLocator).click();
    await page.getByRole('link', { name: 'Cart page' }).click();
    await expect(page.locator('#app')).toContainText(`$${itemToAdd[3].price.toFixed(2)} x 1`);
    await page.getByRole('button', { name: `Add one ${itemToAdd[3].name}` }).click();
    await expect(page.locator('#app')).toContainText(`${itemToAdd[3].price.toFixed(2)} x 2`);
  });
}); 