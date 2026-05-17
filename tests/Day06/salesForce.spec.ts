import test ,{expect}from "@playwright/test";

test('SalesForce login',async({page})=>{
     await page.goto("https://velocity-speed-6027.my.salesforce.com/")
      await page.locator("#username").fill("vidyar1926-wg5c@force.com")
      await page.locator("#password").fill("vidSales@123")
      await page.locator("#Login").click()
      await expect(page).toHaveTitle("Home | Salesforce") //autoRetrying
})