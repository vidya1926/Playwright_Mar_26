import { chromium } from '@playwright/test';
var environmetUrl;
(function (environmetUrl) {
    environmetUrl["dev"] = "https://www.google.com/dev";
    environmetUrl["qa"] = "https://www.google.com/qa";
})(environmetUrl || (environmetUrl = {}));
async function loadUrl(url) {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(url);
    await page.waitForTimeout(2000);
    await page.close();
    await context.close();
    await browser.close();
}
loadUrl(environmetUrl.dev);
loadUrl(environmetUrl.qa);
