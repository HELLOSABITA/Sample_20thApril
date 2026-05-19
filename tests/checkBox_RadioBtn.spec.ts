import { test, expect } from '@playwright/test';

test.describe('Checkbox and Radio button test', () => {
    
    test.beforeEach( async ({ page }) =>{
    
     await page.goto('https://testautomationpractice.blogspot.com/')
})

test.fail('Checkbox Test', {
    annotation:{
        type:'issue',
        description: 'flaky test , want to retries'
    },
},
    async ({ page }) =>{
    await page.getByRole('checkbox', {name:'Sunday' }).check()
    const mondayChkbox=  page.getByRole('checkbox', {name:'Monday' })
    await mondayChkbox.click()
     await page.getByRole('checkbox', {name:'Tuesday' }).check()
     await expect(mondayChkbox).toBeChecked()
     await mondayChkbox.uncheck()
     await expect(mondayChkbox).not.toBeChecked()
    // await expect(mondayChkbox).toBeChecked()//comment later 
})

test('Radio Button Test', {tag: "@smokeTest"}, async ({ page }) =>{
    const gender= page.getByLabel('Male', {exact: true})
    await expect(gender).not.toBeChecked()
    await gender.click()
    await expect(gender).toBeChecked()

})

})