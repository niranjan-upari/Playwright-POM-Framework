
class CartPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.productName = page.locator('.inventory_item_name');
        this.productQuantity = page.locator('.cart_quantity');
        this.productPrice = page.locator('.inventory_item_price');
        this.removeButton = page.locator('#remove-sauce-labs-backpack');
        this.checkoutButton = page.locator('#checkout');
    }

        async getProductName() {
            return await this.productName.textContent();
            }

        async getProductQuantity() {
            return await this.productQuantity.textContent();
            }

        async getProductPrice() {
            return await this.productPrice.textContent();
            }

        async removeProduct() {
            await this.removeButton.click();
            }
}

module.exports = { CartPage };
