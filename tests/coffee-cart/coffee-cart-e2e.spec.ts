import { test, expect } from "@playwright/test";
//the item to add value should be come from the data file

let itemToAdd = [
  {
    id: "Espresso_Macchiato",
    name: "Espresso Macchiato",
    price: 12.0,
    quantity: 1,
  },
  { id: "Cappuccino", name: "Cappuccino", price: 19.0, quantity: 1 },
  { id: "Mocha", name: "Mocha", price: 8.0, quantity: 1 },
  { id: "Flat_White", name: "Flat White", price: 18.0, quantity: 1 },
  { id: "Americano", name: "Americano", price: 7.0, quantity: 1 },
  { id: "Cafe_Latte", name: "Cafe Latte", price: 16.0, quantity: 1 },
  {
    id: "Espresso_Con_Panna",
    name: "Espresso Con Panna",
    price: 14.0,
    quantity: 1,
  },
  { id: "Cafe_Breve", name: "Cafe Breve", price: 15.0, quantity: 1 },
  { id: "Espresso", name: "Espresso", price: 10.0, quantity: 1 },
];

let userDetails = {
  name: "name",
  email: "name@name.com",
};

let totalAmount = 0;
function calculateTotalAmount(itemPrice: number, quantity: number): void {
  totalAmount += itemPrice * quantity;
}

test.describe("testing the coffee cart features", () => {
  test.beforeEach(async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/`);
  });

  test("adding item to the cart and checking the cart contents", async ({
    page,
  }) => {
    await page.getByTestId(itemToAdd[0].id).click();
    await page.getByRole("link", { name: "Cart page" }).click();
    await expect(page.locator("#app")).toContainText(`${itemToAdd[0].name}`);
    await expect(page.locator("#app")).toContainText(
      `$${itemToAdd[0].price.toFixed(2)} x ${itemToAdd[0].quantity}`,
    );
  });

  test("the checkout form fills with user details correctly", async ({
    page,
  }) => {
    await page.getByTestId(itemToAdd[1].id).click();
    await page.getByTestId("checkout").click();
    await page.getByText("Payment details").click();
    await page.getByRole("textbox", { name: "Name" }).fill(userDetails.name);
    await expect(page.getByRole("textbox", { name: "Name" })).toHaveValue(
      userDetails.name,
    );
    await page.getByRole("textbox", { name: "Email" }).fill(userDetails.email);
    await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue(
      userDetails.email,
    );
  });

  test("the checkout form submits with filled user details", async ({
    page,
  }) => {
    await page.getByTestId(itemToAdd[1].id).click();
    await page.getByTestId("checkout").click();
    await page.getByText("Payment details").click();
    await page.getByRole("textbox", { name: "Name" }).fill(userDetails.name);
    await page.getByRole("textbox", { name: "Email" }).fill(userDetails.email);
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.locator("#app")).toContainText(
      "Thanks for your purchase. Please check your email for payment.",
    );
  });

  test("added items and check the total amount calculating", async ({
    page,
  }) => {
    totalAmount = 0;
    for (let i = 1; i >= 0; i--) {
      const item = itemToAdd[i];
      await page.getByTestId(item.id).click();
      calculateTotalAmount(item.price, item.quantity);
    }
    await expect(page.getByTestId("checkout")).toContainText(
      `Total: $${totalAmount.toFixed(2)}`,
    );
  });

  test("checking the cart contents the bonus drink", async ({ page }) => {
    for (let i = 2; i >= 0; i--) {
      const item = itemToAdd[i];
      await page.getByTestId(item.id).click();
    }
    await page.getByRole("button", { name: "Yes, of course!" }).click();
    await page.getByRole("link", { name: "Cart page" }).click();
    await expect(page.locator("#app")).toContainText("(Discounted) Mocha");
  });

  test("checking the quantity is changed in the cart", async ({ page }) => {
    await page.getByTestId(itemToAdd[3].id).click();
    await page.getByRole("link", { name: "Cart page" }).click();
    await expect(page.locator("#app")).toContainText(
      `$${itemToAdd[3].price.toFixed(2)} x 1`,
    );
    await page
      .getByRole("button", { name: `Add one ${itemToAdd[3].name}` })
      .click();
    await expect(page.locator("#app")).toContainText(
      `${itemToAdd[3].price.toFixed(2)} x 2`,
    );
  });
});
