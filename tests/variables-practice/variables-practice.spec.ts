import { test, expect } from '@playwright/test';
//the item to add value should be come from the data file

let itemToAdd = [
  { id: 'Espresso_Macchiato', name: 'Espresso Macchiato', price: 12.00, quantity: 1 },
  { id: 'Cappuccino', name: 'Cappuccino', price: 19.00, quantity: 1 },
  { id: 'Mocha', name: 'Mocha', price: 8.00, quantity: 1 },
  { id: 'Flat_White', name: 'Flat White', price: 18.00, quantity: 1 },
  { id: 'Americano', name: 'Americano', price: 7.00, quantity: 1 },
  { id: 'Cafe_Latte', name: 'Cafe Latte', price: 16.00, quantity: 1 },
  { id: 'Espresso_Con_Panna', name: 'Espresso Con Panna', price: 14.00, quantity: 1 },
  { id: 'Cafe_Breve', name: 'Cafe Breve', price: 15.00, quantity: 1 },
  { id: 'Espresso', name: 'Espresso', price: 10.00, quantity: 1 }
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
    const itemLocator = page.locator(`[data-test="${itemToAdd[0].id}"]`);
    const cartLocator = page.getByRole('link', { name: 'Cart page' });
    const cartPageLocator = page.locator('#app');

    await itemLocator.click();
    await cartLocator.click();
    await expect(cartPageLocator).toContainText(`${itemToAdd[0].name}`);
    await expect(cartPageLocator).toContainText(`$${itemToAdd[0].price.toFixed(2)} x ${itemToAdd[0].quantity}`);
  });

  test('the checkout form fills with user details correctly', async ({ page }) => {
    const itemLocator = page.locator(`[data-test="${itemToAdd[1].id}"]`);
    const checkoutButtonLocator = page.locator('[data-test="checkout"]');
    const checkoutPageLocator = page.getByText('Payment details×We will send');
    const userNameField = page.getByRole('textbox', { name: 'Name' });
    const userEmailField = page.getByRole('textbox', { name: 'Email' });

    await itemLocator.click();
    await checkoutButtonLocator.click();
    await checkoutPageLocator.click();
    await userNameField.fill(userDetails.name);
    await expect(userNameField).toHaveValue(userDetails.name);
    await userEmailField.fill(userDetails.email);
    await expect(userEmailField).toHaveValue(userDetails.email);
  });

  test('the checkout form submits with filled user details', async ({ page }) => {
    const itemLocator = page.locator(`[data-test="${itemToAdd[2].id}"]`);
    const checkoutButtonLocator = page.locator('[data-test="checkout"]');
    const checkoutPageLocator = page.getByText('Payment details×We will send');
    const userNameField = page.getByRole('textbox', { name: 'Name' });
    const userEmailField = page.getByRole('textbox', { name: 'Email' });
    const submitButton = page.getByRole('button', { name: 'Submit' });
    const mainPageLocator = page.locator('#app');

    await itemLocator.click();
    await checkoutButtonLocator.click();
    await checkoutPageLocator.click();
    await userNameField.fill(userDetails.name);
    await userEmailField.fill(userDetails.email);
    await submitButton.click();
    await expect(mainPageLocator).toContainText('Thanks for your purchase. Please check your email for payment.');
  });

  test('added items and check the total amount calculating', async ({ page }) => {
    const checkoutButtonLocator = page.locator('[data-test="checkout"]');
    
    totalAmount = 0;
    for (let i = 1; i >= 0; i--) {
      const item = itemToAdd[i];
      const itemLocator = page.locator(`[data-test="${item.id}"]`);
      await itemLocator.click();
      calculateTotalAmount(item.price, item.quantity);
    }
    await expect(checkoutButtonLocator).toContainText(`Total: $${totalAmount.toFixed(2)}`);
  });

  test('checking the cart contents the bonus drink', async ({ page }) => {
    const buttonYes = page.getByRole('button', { name: 'Yes, of course!' });
    const cartLocator = page.getByRole('link', { name: 'Cart page' });
    const cartPageLocator = page.locator('#app');
    
    for (let i = 2; i >= 0; i--) {
      const item = itemToAdd[i];
      const itemLocator = page.locator(`[data-test="${item.id}"]`);
      await itemLocator.click();
    }

    await buttonYes.click();
    await cartLocator.click();
    await expect(cartPageLocator).toContainText('(Discounted) Mocha');
  });

  test('checking the quantity is changed in the cart', async ({ page }) => {
    const itemLocator = page.locator(`[data-test="${itemToAdd[3].id}"]`);
    const cartLocator = page.getByRole('link', { name: 'Cart page' });
    const cartPageLocator = page.locator('#app');
    const addOneCoffeeButton = page.getByRole('button', { name: `Add one ${itemToAdd[3].name}` })

    await itemLocator.click();
    await cartLocator.click();
    await expect(cartPageLocator).toContainText(`$${itemToAdd[3].price.toFixed(2)} x 1`);
    await addOneCoffeeButton.click();
    await expect(cartPageLocator).toContainText(`${itemToAdd[3].price.toFixed(2)} x 2`);
  });
}); 