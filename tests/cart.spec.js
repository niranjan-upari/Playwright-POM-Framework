const { testData } = require('../test-data/testData');
const { test, expect } = require('../fixtures/pageFixtures');


test('Verify product details in cart', 
    async ({ loginPage, inventoryPage, cartPage }) => {

    // Navigate to login page
    await loginPage.navigateToLoginPage();
    await loginPage.login(
    testData.validUser.username,
    testData.validUser.password
    );

    // Add product to cart
    await inventoryPage.addProductToCart();

    // Open cart
    await inventoryPage.goToCart();

    // Verify product details
    await expect(cartPage.productName).toHaveText('Sauce Labs Backpack');
    await expect(cartPage.productQuantity).toHaveText('1');
    await expect(cartPage.productPrice).toHaveText('$29.99');
});


test('Verify removing a product from cart', 
    async ({loginPage, inventoryPage, cartPage }) => {
    
        // Navigate to login page
    await loginPage.navigateToLoginPage();
    await loginPage.login(
    testData.validUser.username,
    testData.validUser.password
    );

    await inventoryPage.addProductToCart();
    await inventoryPage.goToCart();

    // Remove product
    await cartPage.removeProduct();

    // Verify product is removed
    await expect(cartPage.productName).toHaveCount(0);
});
