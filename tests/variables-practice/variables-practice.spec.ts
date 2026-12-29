import { test, expect, Locator } from "@playwright/test";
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
  let itemAdd1: Locator;
  let itemAdd2: Locator;
  let itemAdd3: Locator;
  let itemAdd4: Locator;
  let cartButton: Locator;
  let itemNameOnCartPage: Locator;
  let itemPriceOnCartPage: Locator;
  let checkoutButton: Locator;
  let checkoutPage: Locator;
  let userNameField: Locator;
  let userEmailField: Locator;
  let submitButton: Locator;
  let submitApproveMessage: Locator;
  let yesButton: Locator;
  let discountCoffee: Locator;
  let addOneCoffeeButton: Locator;
  let cartPage: Locator;

  test.beforeEach(async ({ page, baseURL }) => {
    await page.goto(`${baseURL}/`);
    itemAdd1 = page.getByTestId(itemToAdd[0].id);
    cartButton = page.getByRole("link", { name: "Cart page" });
    itemNameOnCartPage = page.getByText("${itemToAdd[0].name}");
    itemPriceOnCartPage = page.getByText(
      `$${itemToAdd[0].price.toFixed(2)} x ${itemToAdd[0].quantity}`,
    );
    itemAdd2 = page.getByTestId(itemToAdd[1].id);
    checkoutButton = page.getByTestId("checkout");
    checkoutPage = page.getByText("Payment details");
    userNameField = page.getByRole("textbox", { name: "Name" });
    userEmailField = page.getByRole("textbox", { name: "Email" });
    itemAdd3 = page.getByTestId(itemToAdd[2].id);
    submitButton = page.getByRole("button", { name: "Submit" });
    submitApproveMessage = page.getByText(
      "Thanks for your purchase. Please check your email for payment.",
    );
    yesButton = page.getByRole("button", { name: "Yes, of course!" });
    discountCoffee = page.getByText("(Discounted) Mocha)");
    itemAdd4 = page.getByTestId(itemToAdd[3].id);
    addOneCoffeeButton = page.getByRole("button", {
      name: `Add one ${itemToAdd[3].name}`,
    });
    cartPage = page.locator("#app");
  });

  test("adding item to the cart and checking the cart contents", async ({
    page,
  }) => {
    await itemAdd1.click();
    await cartButton.click();
    await expect(page.getByText("${itemToAdd[0].name}"));
    await expect(itemNameOnCartPage);
    await expect(itemPriceOnCartPage);
  });

  test("the checkout form fills with user details correctly", async ({
    page,
  }) => {
    await itemAdd2.click();
    await checkoutButton.click();
    await checkoutPage.click();
    await userNameField.fill(userDetails.name);
    await expect(userNameField).toHaveValue(userDetails.name);
    await userEmailField.fill(userDetails.email);
    await expect(userEmailField).toHaveValue(userDetails.email);
  });

  test("the checkout form submits with filled user details", async ({
    page,
  }) => {
    await itemAdd2.click();
    await checkoutButton.click();
    await checkoutPage.click();
    await userNameField.fill(userDetails.name);
    await userEmailField.fill(userDetails.email);
    await submitButton.click();
    await expect(submitApproveMessage);
  });

  test("added items and check the total amount calculating", async ({
    page,
  }) => {
    totalAmount = 0;
    for (let i = 1; i >= 0; i--) {
      const item = itemToAdd[i];
      const itemLocator = page.getByTestId(item.id);
      await itemLocator.click();
      calculateTotalAmount(item.price, item.quantity);
    }
    await expect(checkoutButton).toContainText(
      `Total: $${totalAmount.toFixed(2)}`,
    );
  });

  test("checking the cart contents the bonus drink", async ({ page }) => {
    for (let i = 2; i >= 0; i--) {
      const item = itemToAdd[i];
      const itemLocator = page.getByTestId(item.id);
      await itemLocator.click();
    }

    await yesButton.click();
    await cartButton.click();
    await expect(discountCoffee);
  });

  test("checking the quantity is changed in the cart", async ({ page }) => {
    await itemAdd4.click();
    await cartButton.click();
    await expect(cartPage).toContainText(
      `$${itemToAdd[3].price.toFixed(2)} x 1`,
    );
    await addOneCoffeeButton.click();
    await expect(cartPage).toContainText(
      `${itemToAdd[3].price.toFixed(2)} x 2`,
    );
  });
});
