import { test, expect } from '@playwright/test';
//the item to add value should be come from the data file
const itemLocator = 'Espresso_Macchiato';
let userDetails = {
  name: 'name',
  email: 'name@name.com'
};

test.describe('submitting checkout form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://coffee-cart.app/');
  });

  test('the checkout form submit correctly', async ({ page }) => {
    await page.locator(`[data-test="${itemLocator}"]`).click();
    await page.locator('[data-test="checkout"]').click();
    await page.getByText('Payment details×We will send').click();
    await page.getByRole('textbox', { name: 'Name' }).click();
    await page.getByRole('textbox', { name: 'Name' }).fill(userDetails.name);
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue(userDetails.name);
    await page.getByRole('textbox', { name: 'Name' }).press('Tab');
    await page.getByRole('textbox', { name: 'Email' }).fill(userDetails.email);
    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue(userDetails.email);
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.locator('#app')).toContainText('Thanks for your purchase. Please check your email for payment.');
});

});