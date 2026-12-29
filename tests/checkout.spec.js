const { testData } = require('../test-data/testData');
const { test, expect } = require('../fixtures/pageFixtures');

test.beforeEach(async ({ loginPage }) => {

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        testData.validUser.username,
        testData.validUser.password
    );

});

test('Verify successful checkout', 
    async ({ page, inventoryPage, cartPage, checkoutPage }) => {

    // Login
    // await loginPage.navigateToLoginPage();
    // await loginPage.login('standard_user', 'secret_sauce');

    // Add product
    await inventoryPage.addProductToCart();

    // Open cart
    await inventoryPage.goToCart();

    // Click checkout
    await cartPage.checkoutButton.click();

    // Enter customer details
    await checkoutPage.enterCustomerDetails(
    testData.checkoutDetails.firstName,
    testData.checkoutDetails.lastName,
    testData.checkoutDetails.postalCode
    );

    // Continue to checkout overview
    await checkoutPage.clickContinue();

    // Verify checkout overview URL
    await expect(page).toHaveURL(/checkout-step-two.html/);

    // Complete the order
    await checkoutPage.finishOrder();

    // Verify order confirmation
    await expect(checkoutPage.confirmationMessage)
        .toHaveText('Thank you for your order!');
});

test('Verify checkout with empty first name', async ({
    inventoryPage,
    cartPage,
    checkoutPage
}) => {

    // Login
    // await loginPage.navigateToLoginPage();
    // await loginPage.login(
    //     testData.validUser.username,
    //     testData.validUser.password
    // );

    // Add product and open cart
    await inventoryPage.addProductToCart();
    await inventoryPage.goToCart();

    // Proceed to checkout
    await cartPage.checkoutButton.click();

    // Leave first name empty
    await checkoutPage.enterCustomerDetails(
        '',
        testData.checkoutDetails.lastName,
        testData.checkoutDetails.postalCode
    );

    // Click continue
    await checkoutPage.clickContinue();

    // Verify validation message
    await expect(checkoutPage.errorMessage)
        .toHaveText('Error: First Name is required');

});

test('Verify checkout with empty postal code', async ({
    inventoryPage,
    cartPage,
    checkoutPage
}) => {

    // Login
    // await loginPage.navigateToLoginPage();
    // await loginPage.login(
    //     testData.validUser.username,
    //     testData.validUser.password
    // );

    // Add product and open cart
    await inventoryPage.addProductToCart();
    await inventoryPage.goToCart();

    // Proceed to checkout
    await cartPage.checkoutButton.click();

    await checkoutPage.enterCustomerDetails(
        testData.checkoutDetails.firstName,
        testData.checkoutDetails.lastName,
        ''
    );

    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage)
        .toHaveText('Error: Postal Code is required');

});


test('Verify checkout with empty last name', async ({
    inventoryPage,
    cartPage,
    checkoutPage
}) => {

    // Login
    // await loginPage.navigateToLoginPage();
    // await loginPage.login(
    //     testData.validUser.username,
    //     testData.validUser.password
    // );

    // Add product and open cart
    await inventoryPage.addProductToCart();
    await inventoryPage.goToCart();

    // Proceed to checkout
    await cartPage.checkoutButton.click();

    await checkoutPage.enterCustomerDetails(
        testData.checkoutDetails.firstName,
        '',
        testData.checkoutDetails.postalCode
    );

    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage)
    .toHaveText('Error: Last Name is required');

});