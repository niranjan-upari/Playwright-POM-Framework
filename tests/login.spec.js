const { testData } = require('../test-data/testData');
const { test, expect } = require('../fixtures/pageFixtures');

test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
});

test('Verify successful login', async ({ page, loginPage }) => {
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await expect(page).toHaveURL(/inventory.html/);
});

test('Verify login with invalid password', async ({ loginPage }) => {
    await loginPage.login(testData.invalidPasswordUser.username, testData.invalidPasswordUser.password);
    await expect(loginPage.errorMessage)
        .toContainText('Username and password do not match');
});

test('Verify login with invalid username', async ({ loginPage }) => {
    await loginPage.login(testData.invalidUsernameUser.username, testData.invalidUsernameUser.password);
    await expect(loginPage.errorMessage)
        .toContainText('Username and password do not match');
});

test('Verify login with empty credentials', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage)
        .toContainText('Username is required');
});