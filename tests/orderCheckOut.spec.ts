c
import { products } from '../testData/demoProduct.json';

 test.beforeEach( async ({ page }) =>{
    
     await page.goto('https://www.demoblaze.com/')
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
     test('Delete 3rd product from cartarea', async ({ page }) => {
         await page.getByRole('link', { name: 'Cart', exact: true }).click();
        await page.waitForSelector('#tbodyid tr');
        //await page.locator('#tbodyid tr').nth(2).getByText('Delete').click();
           const productRow = page.locator('#tbodyid tr').filter({ hasText:`${products[2]}`});
           productRow.getByText('Delete').click()
        await expect(page.locator('#tbodyid tr')).toHaveCount(2);
    })
       test('purchase order test', async ({ page }) => {
         await page.getByRole('link', { name: 'Cart', exact: true }).click();
         await page.getByRole('button', { name: 'Place Order' }).click();
         await page.fill('#name', 'Sabita Padhi');
         await page.fill('#country', 'India');
        await page.fill('#city', 'Pune');
        await page.fill('#card', '1234-5678-9012-1111');
         await page.fill('#month', '12');
        await page.fill('#year', '2026');

  await page.getByRole('button', { name: 'Purchase' }).click();
   page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('Thank you for your purchase');
    await dialog.accept();
  })

 })
