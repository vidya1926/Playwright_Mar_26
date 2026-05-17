import test from "@playwright/test";

test('Basic xpath',async({page})=>{
    await page.goto("https://leaftaps.com/opentaps/control/main")
    await page.locator(`//input[@id='username']`).fill("demoCSR")
        await page.locator("//p[@class='top']/input").fill('demoCSR',{timeout:3000})
})

