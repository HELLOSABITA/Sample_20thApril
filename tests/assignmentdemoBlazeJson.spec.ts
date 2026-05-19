import { test, expect } from '@playwright/test';
import { products } from '../testData/demoProduct.json';

test.describe('DemoBlaze read from json Assignment', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.demoblaze.com/');
        await page.click('#login2');
        const modal = page.locator('#logInModal');
        await expect(modal).toBeVisible();
        await page.locator('#loginusername').fill('SabitaPadhi');
        await page.locator('#loginpassword').fill('Test1234');
        await page.getByRole('button', { name: 'Log in' }).click();
        // Wait for login to complete
        await expect(page.locator('#nameofuser')).toBeVisible();
    })

    test('Add 3 products to cart', async ({ page }) => {
        // 1. Setup Dialog handler once
        page.on('dialog', async dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            await dialog.accept();
        })

        // 2. Add first 3 products from JSON
        for (const productName of products.slice(0, 3)) {
            await page.click(`text=${productName}`);
            await page.getByRole('link', { name: 'Add to cart' }).click();
            await page.getByRole('link', { name: 'Home' }).click();
        }

        // 3. Go to Cart
        await page.getByRole('link', { name: 'Cart', exact: true }).click();
        await page.waitForSelector('#tbodyid tr');
        const rows = page.locator('#tbodyid tr');
        await expect(rows).toHaveCount(3);

      
    })
    test.skip('Delete 3rd product from cart', async ({ page }) => {
         await page.getByRole('link', { name: 'Cart', exact: true }).click();
        await page.waitForSelector('#tbodyid tr');
        await page.locator('#tbodyid tr').nth(2).getByText('Delete').click();
        await expect(page.locator('#tbodyid tr')).toHaveCount(2);
    })
     test('Delete 3rd product from cartarea', async ({ page }) => {
         await page.getByRole('link', { name: 'Cart', exact: true }).click();
        await page.waitForSelector('#tbodyid tr');
        //await page.locator('#tbodyid tr').nth(2).getByText('Delete').click();
           const productRow = page.locator('#tbodyid tr').filter({ hasText:`${products[2]}`});
           productRow.getByText('Delete').click()
        await expect(page.locator('#tbodyid tr')).toHaveCount(2);
    })

})