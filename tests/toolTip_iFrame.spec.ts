import { test, expect } from '@playwright/test';

test('Tooltip and iframe Test', async ({ page }) =>{
 
    await page.goto('https://jqueryui.com/tooltip/')
    const frmaOne= page.frameLocator('.demo-frame')
    const ageInp= frmaOne.locator('#age')
    await ageInp.hover()
    const toolTip=frmaOne.getByRole('tooltip')
    console.log(await toolTip.textContent())
    expect(await toolTip.textContent()).toContain('We ask for your age only for statistical purposes.')
})

test('Autocomplete Test', async ({ page }) =>{
    const expectedText="JavaScript"
    await page.goto('https://jqueryui.com/autocomplete/')
    const frameone= page.frameLocator('.demo-frame')
    const autoInp=frameone.locator('#tags')
    await autoInp.fill('as')
    const suggestedList=frameone.locator('ul#ui-id-1 li')
    await page.waitForTimeout(2000)
    expect(suggestedList).toHaveCount(4)
    const suggestedCount= await suggestedList.count()
    console.log('suggestion count is:', suggestedCount)


     for(let i=0; i<suggestedCount; i++){
        const suggestedText= await suggestedList.nth(i).textContent()
        console.log('suggested Text are :', suggestedText)
        if(suggestedText?.trim()===expectedText){
            await suggestedList.nth(i).click()
            break
        }
    }

await expect(autoInp).toHaveValue(expectedText)
//chnage 005
console.log("tohave text matched")
})
