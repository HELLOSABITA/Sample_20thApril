import { expect } from '@playwright/test';
import { test } from './paramData';
import {users} from  '../testData/users.json';

test.only('Valid login Test', async ({ page }) =>{
    await page.goto('https://www.saucedemo.com/')
    //await page.locator('[data-test="username"]').click();
 // await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="username"]').fill(process.env.USERNAME);
  //await page.locator('[data-test="password"]').click();
  //await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="password"]').fill(process.env.PASSWORD);
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="item-4-title-link"]').click();

})
const usernames= ['standard_user', 'visual_user']
for(const username of usernames){
test(`Valid login Test with ${username}`, async ({page}) =>{
    await page.goto('https://www.saucedemo.com/')
    //await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(username);
  //await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  //await expect(page.locator('[data-set="title"]')).toContainText('Products')
  await page.locator('[data-test="item-4-title-link"]').click();

})
}
test('Parameterized program- valid login ', async ({ page,username}) =>{
    await page.goto('https://www.saucedemo.com/')
    //await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(username);
  //await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  //await expect(page.locator('[data-set="title"]')).toContainText('Products')
  await page.locator('[data-test="item-4-title-link"]').click();

})

users.forEach((user, index)=>{
test(`Valid login APP Test with user${index+1} and name is ${user.username} ` , async ({ page}) =>{
    await page.goto('https://www.saucedemo.com/')
    //await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(user.username);
  //await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(user.password);
  await page.locator('[data-test="login-button"]').click();
  //await expect(page.locator('[data-set="title"]')).toContainText('Products')
  await page.locator('[data-test="item-4-title-link"]').click();

})
})