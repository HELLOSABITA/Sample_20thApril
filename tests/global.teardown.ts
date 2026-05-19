import { test, expect } from '@playwright/test';

 test.beforeEach( async ({ page }) =>{
    
     await page.goto('https://www.demoblaze.com/')
 })

test('Logout Test', async ({ page }) => {
    await  page.waitForTimeout(10000)
    const logout= page.getByRole('link', {name: 'Log Out' })
    await expect(logout).toBeVisible()
    await logout.click()
    await  page.waitForTimeout(5000)

})