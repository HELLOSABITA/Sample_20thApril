import { test, expect } from '@playwright/test';

test.describe('API Mocking Testing', () => {
     test(' mock tag list- replace tags', async({page}) => {

        await page.route('htps://conduit-realword-example-app.fly.dev/api/tags', async route => {
            const json={
                'tags':['palywright', 'Mock API']
            }
            route.fulfill({json})

         })
         await page.goto('htps://conduit-realword-example-app.fly.dev/')
         await page.waitForTimeout(3000)
         await expect(page.getByRole('button', {name: 'playwright'})).toBeVisible()
        })

 test(' mock tag list- append new tags', async({page}) => {

        await page.route('https://conduit-realworld-example-app.fly.dev/api/tags', async route => {
           const   response= await route.fetch()
           const json= await response.json()
           console.log(json)
        json.tags.unshift('playwright')
        await route.fulfill({response,json})
        })

           
         await page.goto('https://conduit-realworld-example-app.fly.dev/')
         await page.waitForTimeout(3000)
         await expect(page.getByRole('button', {name: 'playwright'})).toBeVisible()
        })

test('Record the HAR file', async({page}) => {

    await page.routeFromHAR('./har/tags.har', {
        url:'https://conduit-realworld-example-app.fly.dev/api/tags', 
        update:true

    })
    await page.goto('https://conduit-realworld-example-app.fly.dev/')
})
test.only('Read the HAR file', async({page}) => {

    await page.routeFromHAR('./har/tags.har', {
        url:'https://conduit-realworld-example-app.fly.dev/api/tags', 
        update:true

    })
    await page.goto('https://conduit-realworld-example-app.fly.dev/')
    await page.waitForTimeout(3000)
    await expect(page.getByRole('button',{name:'playwrightMockAPI' })).toBeVisible()
})
})