// const { Given, When, Then } = require('@cucumber/cucumber');

// Given('I am on the login page', async function () {

//     await this.page.goto(
//         'https://rahulshettyacademy.com/loginpagePractise/',
//         {
//             waitUntil: 'domcontentloaded'
//         }
//     );

//     console.log('Login page opened');
// });

// When('I enter valid username and password', async function () {

//     await this.page.locator('#username')
//         .fill('rahulshettyacademy');

//     await this.page.locator('#password')
//         .fill('Learning@830$3mK2');
// });

// When('I click on the login button', async function () {

//     await this.page.locator('#signInBtn').click();
// });

// Then('I should see the dashboard', async function () {

//     await this.page.waitForTimeout(3000);

//     console.log('Current URL:', this.page.url());
//     console.log('Dashboard is displayed');
// });