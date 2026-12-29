
class InventoryPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
    }

    async addProductToCart() {
        await this.addToCartButton.click();
    }

    async getCartCount() {
        return await this.cartBadge.textContent();
    }
    async goToCart(){
        await this.cartIcon.click();
    }
}

module.exports = { InventoryPage };
