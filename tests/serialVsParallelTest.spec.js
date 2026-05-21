import {test} from '@playwright/test'

// test.describe.configure({mode:'serial'})

test.describe('group1',()=>{
  test('test one', async ({ page }) => {
    console.log('test 1')
  })

  test('test two', async ({ page }) => {
    console.log('test 2')
  })

  test('test three', async ({ page }) => {
    console.log('test 3')
  })

  test('test four', async ({ page }) => {
    console.log('test 4')
  })

  test('test five', async ({ page }) => {
    console.log('test 5')
  })
})