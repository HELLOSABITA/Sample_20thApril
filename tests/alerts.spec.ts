import { test, expect } from '@playwright/test';

test.describe('Alerts test', () => {
    
    test.beforeEach( async ({ page }) =>{
    
     await page.goto('https://testautomationpractice.blogspot.com/')
})

test(' Simple Alert Test', async ({ page }) =>{
    page.on('dialog',async(alertBox) =>{
        const alertText=alertBox.message()
        expect(alertText).toBe('I am an alert box!')
        await alertBox.accept()

    })
    await page.getByRole('button',{name: 'Simple Alert'}).click()
})
test(' Confirmation Alert Test', async ({ page }) =>{
    page.on('dialog',async(dialog) =>{
        console.log(`Dialog message: ${dialog.message()}`);
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toContain('Press a button!');
        await dialog.accept()

    })
 await page.getByRole('button', { name: 'Confirmation Alert' }).click();
  await expect(page.locator('#demo')).toHaveText('You pressed OK!');
})

test(' Prompt Alert Test', async ({ page }) =>{
    page.on('dialog',async(dialog) =>{
        console.log(`Dialog message: ${dialog.message()}`);
        expect(dialog.type()).toBe('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        await dialog.accept('Harry Potter')

    })
    await page.getByRole('button', { name: 'Prompt Alert' }).click();
  await expect(page.locator('#demo')).toHaveText('Hello Harry Potter! How are you today?');
})

})