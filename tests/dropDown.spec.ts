import { test, expect } from '@playwright/test';
test.use ({
        trace: 'off',
    screenshot:'on',
    
    })   
test.describe.configure({mode:"parallel"})
test.describe('Dropdown test', () => {
    //test.describe.configure({retries:2})
     
    
    test.beforeEach( async ({ page }) =>{
    
     await page.goto('https://testautomationpractice.blogspot.com/')
})

test('Dropdown Test', {tag: "@regression"}, async ({ page }) =>{
    const sinSel= page.locator('#country')
    sinSel.scrollIntoViewIfNeeded()
    await sinSel.selectOption('India')
    await page.waitForTimeout(2000)
    expect(await sinSel.inputValue()).toBe('india')

    //using call back and checking options
    await page.selectOption('#country', {label: 'Germany'}).then((dropdownValue) =>{
        expect(dropdownValue).toEqual(['germany'])
    })

})
test('Multi Dropdown Test', async ({ page }) =>{
     const mulSel= page.locator('#animals')
    mulSel.scrollIntoViewIfNeeded()
    await mulSel.selectOption([
        {   label:'Cheetah'},
            {index: 4},
           { value:'lion'}
    ]).then((dropdownValue) => {
        expect (dropdownValue).toEqual(['Cheetah', 'lion'])
    })
    console.log(await mulSel.allTextContents())
    await expect(mulSel).toHaveValues(['Cheetah','lion'])
    await page.waitForTimeout(2000)

})



})

