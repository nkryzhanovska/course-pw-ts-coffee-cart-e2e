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

let userDetails = {
  name: 'name',
  email: 'name@name.com'
};

let totalAmount = 0;
function calculateTotalAmount(itemPrice: number, quantity: number): void {
  totalAmount += itemPrice * quantity;
}

test.describe('testing the coffee cart features', () => {
  test.beforeEach(async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/`);
  });

  test('adding item to the cart and checking the cart contents', async ({ page }) => {
    await page.locator(`[aria-label="${itemToAdd[0].name}"]`).click();
    await page.locator(`[aria-label="Cart page"]`).click();
    await expect(page.locator('#app')).toContainText(`${itemToAdd[0].name}`);
    await expect(page.locator('#app')).toContainText(`$${itemToAdd[0].price.toFixed(2)} x ${itemToAdd[0].quantity}`);
  });

  test('the checkout form fills with user details correctly', async ({ page }) => {
      await page.locator(`[aria-label="${itemToAdd[1].name}"]`).click();
      await page.locator(`[aria-label="Proceed to checkout"]`).click();
      await expect(page.locator('[aria-label="Payment form"]')).toBeVisible();
      await page.locator(`[id=name]`).fill(userDetails.name);
      await expect(page.locator('[id=name]')).toHaveValue(userDetails.name);
      await page.locator(`[id=email]`).fill(userDetails.email);
      await expect(page.locator('[id=email]')).toHaveValue(userDetails.email); 
   });

  test('the checkout form submits with filled user details', async ({ page }) => {
    await page.locator(`[aria-label="${itemToAdd[2].name}"]`).click();
    await page.locator(`[aria-label="Proceed to checkout"]`).click();
    await expect(page.locator('[aria-label="Payment form"]')).toBeVisible();
    await page.locator(`[id=name]`).fill(userDetails.name);
    await page.locator(`[id=email]`).fill(userDetails.email);
    await page.locator(`[id=submit-payment]`).click();
    await expect(page.locator('[class="snackbar success"]')).toContainText('Thanks for your purchase. Please check your email for payment.'); 
    await expect(page.locator('[class="snackbar success"]')).toBeVisible(); 
  });

  test('added items and check the total amount calculating', async ({ page }) => {
    totalAmount = 0;
    for (let i = 1; i >= 0; i--) {
       const item = itemToAdd[i];
       await page.locator(`[aria-label="${item.name}"]`).click();
        calculateTotalAmount(item.price, item.quantity);
      }
    await expect(page.locator('[aria-label="Proceed to checkout"]')).toContainText(`Total: $${totalAmount.toFixed(2)}`); 
  });

  test('checking the cart contents the bonus drink', async ({ page }) => {
    for (let i = 2; i >= 0; i--) {
      const item = itemToAdd[i];
      await page.locator(`[aria-label="${item.name}"]`).click();
    }
    await expect(page.locator('[class="promo"]')).toContainText("It's your lucky day! Get an extra cup of Mocha for $4.");
    await page.locator(`button.yes`).click();
    await page.locator(`[aria-label="Cart page"]`).click();
    await expect(page.locator('#app')).toContainText(`(Discounted) Mocha`);
  });

  test('checking the quantity is changed in the cart', async ({ page }) => {
    await page.locator(`[aria-label="${itemToAdd[4].name}"]`).click();
    await page.locator(`[aria-label="Cart page"]`).click();
    await expect(page.locator('#app')).toContainText(`$${itemToAdd[4].price.toFixed(2)} x 1`);
    await page.locator(`#app div:text-is("${itemToAdd[4].name}") + div [aria-label="Add one ${itemToAdd[4].name}"]`).click();
    await expect(page.locator('#app'))
          .toContainText(`${itemToAdd[4].price.toFixed(2)} x 2`);
  });
}); 