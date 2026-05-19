import { expect, test as setup } from '@playwright/test';
import { STORAGE_STATE } from '../playwright.config';

setup('DemoBlaze read from json Assignment', async ({ page }) => {

   
        await page.goto('https://www.demoblaze.com/');
        await page.click('#login2');
        const modal = page.locator('#logInModal');
        await expect(modal).toBeVisible();
        await page.locator('#loginusername').fill('SabitaPadhi');
        await page.locator('#loginpassword').fill('Test1234');
        await page.getByRole('button', { name: 'Log in' }).click();
        // Wait for login to complete
        await expect(page.locator('#nameofuser')).toBeVisible();
        await page.context().storageState({path:STORAGE_STATE})

    })