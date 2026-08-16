const { Given, When, Then  } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I am on the login page', async function () {

    await this.page.goto(
        'https://rahulshettyacademy.com/loginpagePractise/',
        {
            waitUntil: 'domcontentloaded'
        }
    );

    console.log('Login page opened');
});

When(
    'I enter username {string} and password {string}',
    async function (username, password) {

        await this.page.locator('#username')
            .fill(username);

        await this.page.locator('#password')
            .fill(password);

        console.log('Username:', username);
        console.log('Password entered');
    }
);

When('I click on the login button', async function () {

    await this.page.locator('#signInBtn').click();

});

Then('I should see the dashboard', async function () {

    await this.page.waitForTimeout(3000);

    console.log('Current URL:', this.page.url());

    await expect(this.page).toHaveURL(/shop/);

    console.log('Dashboard is displayed');
});

