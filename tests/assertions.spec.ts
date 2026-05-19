import { test, expect } from '@playwright/test';

test('Assertion Test', {tag: "@smokeTest"},async ({ page }) => {
    const value =10
    expect(value).toBeGreaterThan(5)
   
    await page.goto('https://testautomationpractice.blogspot.com/')
    await expect(page).toHaveURL(/blogspot/)
    await expect(page).toHaveTitle(/Testing/)
    await expect(page).not.toHaveTitle(/Playwright/)

    await expect.soft(page.locator('h6')).toBeVisible()
    const pageHeading= page.locator('h1')
    await expect(pageHeading).toBeVisible()
    console.log('page header Text....', await pageHeading.textContent())
    await expect(pageHeading).toContainText('Automation Testing Practice')

    
})