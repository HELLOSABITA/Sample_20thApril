import { test, expect } from '@playwright/test';

test.describe('DemoBlazeLogin Assignment', () => {

    
    test.beforeEach( async ({ page }) =>{
    
     await page.goto('https://www.demoblaze.com/')
     await page.click('#login2');
      const modal = page.locator('#logInModal');
    await expect(modal).toBeVisible();
    await page.locator('#loginusername').fill('SabitaPadhi');
    await page.locator('#loginpassword').fill('Test1234');
    await page.getByRole('button', { name: 'Log in' }).click();

})
test('DemoBlazeLogin  and welcome Test', async ({ page }) =>{
     
    const welcomeMessage = page.locator('#nameofuser');
    await expect(welcomeMessage).toHaveText('Welcome SabitaPadhi');
    await expect(welcomeMessage).toBeVisible();
})
test('Add to Cart Test', async ({ page }) =>{
      await page.click('img[src="imgs/galaxy_s6.jpg"]');
      const addToCartBtn1 = page.getByRole('button', { name: /Add to cart/i });
       page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
       })
       await page.getByRole('link', { name: 'Home' }).click();
      await page.click('img[src="imgs/Lumia_1520.jpg"]');
      const addToCartBtn2 = page.getByRole('button', { name: /Add to cart/i });
       page.on('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept();
       })
       

})
test('Delete from cart Test', async ({ page }) =>{

await page.getByRole('link', { name: 'Cart' }).click();
const firstDeleteLink = page.locator('#tbodyid tr').first().getByText('Delete');
 await firstDeleteLink.click();
 await expect(page.getByText('Nokia lumia 1520')).not.toBeVisible();
})
})