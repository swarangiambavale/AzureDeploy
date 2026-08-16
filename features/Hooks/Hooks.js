const { Before, After, Status } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

Before(async function () {

    this.browser = await chromium.launch({
        headless: false
    });

    this.page = await this.browser.newPage();

    console.log('Browser and page created');
});

After(async function (scenario) {

    if (scenario.result.status === Status.FAILED) {

        console.log('Test failed - taking screenshot');

        const screenshotPath = `screenshots/${Date.now()}.png`;

        const screenshot = await this.page.screenshot({
            path: screenshotPath,
            fullPage: true
        });

        this.attach(screenshot, 'image/png');

        console.log('Screenshot saved at:', screenshotPath);
    }

    await this.browser.close();

    console.log('Browser closed');
});