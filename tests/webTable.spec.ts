import { test, expect } from '@playwright/test';

test.describe('WebTable Test', () => {
    
    test.beforeEach( async ({ page }) =>{
    
     await page.goto('https://the-internet.herokuapp.com/tables')
    })
test('Getting Count of Rows and Columns Test', async ({ page }) =>{
    const tableRows= await page.locator('table#table1 tbody tr').all()
    console.log('No of rows in table is ....', tableRows.length)
    tableRows.forEach( async (rows) => {
        console.log('no of columns is..', await rows.locator('td').count())

    })
})
test('To Get data from Rows Test', async ({ page }) =>{
    const table1= page.locator('table#table1 tbody')
    const fristRow= await table1.locator('tr').nth(1).allTextContents()
    fristRow.forEach((txt)=>{
        console.log(txt)
    })
})

test('To Get the details of a user Test', async ({ page }) =>{
    const table1= page.locator('table#table1 tbody')
    const rowData= table1.getByRole('row', {name: 'Jason'})
    const texts= await rowData.evaluateAll(cols=> cols.map(element =>element.textContent ));
    console.log('all column values....', texts)

})
})
