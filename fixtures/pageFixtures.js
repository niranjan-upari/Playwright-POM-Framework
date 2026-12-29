const { test: base, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

/*Name	Meaning
base	Another name (alias) for Playwright's original test object.
test	Our customised test object created using base.extend().
loginPage	A custom fixture that provides an object created from the LoginPage class.
*/
const test = base.extend({

    loginPage: async ({ page }, use) => {         
        await use(new LoginPage(page));
    },  
                                                          /*const test = base.extend({
                                                                loginPage: async ({ page }, use) => {
                                                                const loginPage = new LoginPage(page);
                                                                await use(loginPage);
                                                            }
                                                        })
                                                        */

    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },

    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    }

});

module.exports = { test, expect };

