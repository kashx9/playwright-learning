import {test, expect} from '@playwright/test'

test('Simple get request', async ({request})=>{
    const response = await request.get('https://practicetestautomation.com/logged-in-successfully/')
    const responeObj = await response.text()
    console.log(responeObj)
})