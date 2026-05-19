import test, { chromium, expect } from '@playwright/test';

test('Context Test', async ({ page }) =>{
    const browser= await chromium.launch({
    headless: false
})

const contextOne= await browser.newContext()
const pageOne= await contextOne.newPage()
await pageOne.setViewportSize({width: 1080,height:720})
await pageOne.waitForTimeout(2000)
await page.goto('https://jqueryui.com/tooltip/')
contextOne.close()

const contextTwo= await browser.newContext()
const pagetwo= await contextTwo.newPage()
await pagetwo.setViewportSize({width:980,height:600})
await page.goto('https://testautomationpractice.blogspot.com/')
await pagetwo.waitForTimeout(2000)

const pageThree= await contextTwo.newPage()
await pageThree.setViewportSize({width:800,height:500})
await page.goto('https://www.demoblaze.com/')
await pageThree.waitForTimeout(2000)

})

