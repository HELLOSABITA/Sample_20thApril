import { test, expect } from '@playwright/test';

test.describe('Screenshot', () => {
    
    test.beforeEach( async ({ page }) =>{
    
     await page.goto('https://testautomationpractice.blogspot.com/')
})
test('Screenshot Test', async ({ page }) =>{

    await page.screenshot({path:'./screenshots/fullpage.png', fullPage:true} )
    await page.screenshot({path:'./screenshots/viewPage.png'})
    await page.locator('#colors').screenshot({path:'./screenshots/element.png'})

    const shadowDOM= await page.locator('span#shadow_content').textContent()
    console.log('shaowdom text is .....'+ shadowDOM)
    })

    test.use({
        locale: 'en-US',
        permissions: ['geolocation'],
        geolocation: {longitude: 73.856743, latitude: 18.520430, accuracy: 100 },

    })
    test('GeoLocation Test', async ({ page }) =>{
        await page.goto('https://my-location.org/')
        await page.waitForTimeout(3000)
        await expect(page.locator('#address')).toContainText('Maharashtra, India')
        console.log("Location matched")
    })

})
