import test,{expect} from '@playwright/test'

test(`visual Comparision`,async({page})=>{
    await page.goto("https://www.testleaf.com/")
    const ss=await page.screenshot()
    expect (ss).toMatchSnapshot('testleaf.png')
})