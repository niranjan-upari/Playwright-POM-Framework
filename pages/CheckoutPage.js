
class CheckoutPage {
    constructor(page) {
        this.page = page;

        // Locators
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.errorMessage = page.locator('[data-test="error"]');

        this.finishButton = page.locator('#finish');
        this.confirmationMessage = page.locator('.complete-header');
    }

    async enterCustomerDetails(firstName, lastName, postalCode) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
        
    }

    async clickContinue() {
        await this.continueButton.click();
    }

    async finishOrder() {
        await this.finishButton.click();
    }

    async getConfirmationMessage() {
        return await this.confirmationMessage.textContent();
    }
}

module.exports = { CheckoutPage };
