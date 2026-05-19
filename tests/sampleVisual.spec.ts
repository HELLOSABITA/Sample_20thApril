import test, { expect, test as setup } from '@playwright/test';

test.use(visualViewport)
test('sample locator test', async ({ page }) =>{
    await page.goto('https://example.com/')
    await expect(page).toHaveScreenshot()

})