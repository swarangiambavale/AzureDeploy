const { test, expect } = require('@playwright/test');

test('@Test Open Google', async ({ page }) => {
    await page.goto('https://www.google.com');
    await expect(page).toHaveTitle(/Google/);
});

test('@Smoke Open Playwright', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
});

test('@Regression Open GitHub', async ({ page }) => {
    await page.goto('https://github.com');
    await expect(page).toHaveTitle(/GitHub/);
    //this is my code
});
test('@Smoke Verify Playwright Heading', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await expect(page.locator('h1')).toContainText('Playwright');
});