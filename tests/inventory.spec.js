/*
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

test('Verify adding a product to cart', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addProductToCart();

    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/cart.html/);
});

*/
const { testData } = require('../test-data/testData');
const { test, expect } = require('../fixtures/pageFixtures');

test('Verify adding a product to cart', async ({ page, loginPage, inventoryPage }) => {

    await loginPage.navigateToLoginPage();

    await loginPage.login(testData.validUser.username, testData.validUser.password);

    await inventoryPage.addProductToCart();

    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.goToCart();

    await expect(page).toHaveURL(/cart.html/);

});