import {test, expect} from '@playwright/test'

test('Home Page',async ({page})=>{
    await page.goto('https://in.bookmyshow.com/explore/home/bengaluru')
    await expect(page).toHaveTitle('Movie Tickets, Plays, Sports, Events & Cinemas near Bengaluru - BookMyShow Bengaluru.')
    await page.close()
})