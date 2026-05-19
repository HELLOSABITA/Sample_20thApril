import { test, expect } from '@playwright/test';

test('Autowait Test', async ({ page }) => {
    test.setTimeout(60000)
    await page.goto('http://uitestingplayground.com/ajax')
    await page.locator('#ajaxButton').click()
    const txtEle= page.locator('.bg-success')
    const txtMeg= await txtEle.textContent()
    await expect(txtEle).toHaveText('Data loaded with AJAX get request.')
    await page.waitForTimeout(2000)

    } )
    test('Waiting for Network response Test', async ({ page }) => {
    test.setTimeout(25000)
    await page.goto('http://uitestingplayground.com/')
    await page.getByRole('link', {name:'Load Delay'}).click()
    page.waitForLoadState('domcontentloaded')
    await page.getByRole('button').click()


    } )

