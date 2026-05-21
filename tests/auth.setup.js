import {test, expect} from '@playwright/test'
import path from 'path'

const authFile = path.join(__dirname, '../playwright/.auth/user.json')

test('authentication',async ({page})=>{
    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.getByRole('textbox', { name: 'Username' }).click()
    await page.getByRole('textbox', { name: 'Username' }).fill('student')
    await page.getByRole('textbox', { name: 'Password' }).click()
    await page.getByRole('textbox', { name: 'Password' }).fill('Password123')
    await page.getByRole('button', { name: 'Submit' }).click()
    await page.context().storageState({path:authFile})
    
})