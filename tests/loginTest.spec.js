import { test, expect } from '@playwright/test'

test('Login demo test 1', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/')
    // await page.getByRole('textbox', { name: 'Username' }).click()
    // await page.getByRole('textbox', { name: 'Username' }).fill('student')
    // await page.getByRole('textbox', { name: 'Password' }).click()
    // await page.getByRole('textbox', { name: 'Password' }).fill('Password123')
    // await page.getByRole('button', { name: 'Submit' }).click()
    // await page.close()
    const centreText = page.locator('.has-text-align-center')
    await expect(centreText).toHaveText('Congratulations student. You successfully logged in!', { timeout: 5000 })
})