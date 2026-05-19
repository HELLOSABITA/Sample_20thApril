import { test, expect } from '@playwright/test';

test('sample locator test', async ({ page }) =>{

    await page.goto('https://testautomationpractice.blogspot.com/')
        const pwLink= page.getByRole('link',{name: 'PlaywrightPractice' } )
        await pwLink.click()
        await expect(page).toHaveTitle(/PlaywrightPractice/)
        const inpBox= page.getByRole('textbox', {name: 'Username:'})
        await inpBox.fill('TestUser')
        console.log(await inpBox.inputValue())
        expect(await inpBox.inputValue()).toBe('TestUser')
        await page.getByRole ('button', { name: 'START '}).click()
        const newbtn=  page.getByRole ('button', { name: 'STOP '})
        expect(newbtn.textContent()).toBe('STOP')
        await page.getByLabel('Email Address:').fill('user1@gmail.com')
        await page.getByPlaceholder('Enter your full name').fill('Test User')
        const toolTipText= await page.getByTitle('Tooltip text').textContent()
        console.log('Tooltip text: ', toolTipText)

})

test('Locators using Filter', async ({ page }) =>{
    await page.goto('https://www.demoblaze.com/')
    await page.waitForTimeout(10000)
    const itemsLink=page.locator('.card-block a')
    const itemsCount= await itemsLink.count()
    expect(itemsCount).toBe(9)
    await expect(itemsLink).toHaveCount(9)
    console.log('getting the text of all the listed item', await itemsLink.allInnerTexts() )

    // //Method-1
    // for(let i=0; i<itemsCount; i++){
    //     const itemText= await itemsLink.nth(i).textContent()
    //     console.log('Item Text:', itemText)
    //     if(itemText?.trim()==='Samsung galaxy s6'){
    //         await itemsLink.nth(i).click()
    //         break
    //     }

    // }
    // await page.waitForTimeout(2000)
//method 2 get all text and selected item

// const texts= await itemsLink.evaluateAll(List => List.map(item => item.textContent))
//   console.log('Item Text:', texts)
//  await itemsLink.nth(0).click()
//   await page.waitForTimeout(2000)

//   //Method -3-using filter to select method
  await itemsLink.filter({ hasText: 'Samsung galaxy s6'}).click()
   await page.waitForTimeout(2000)
   await expect(page.getByRole('heading',{name: 'Samsung galaxy s6'} )).toBeVisible()

})