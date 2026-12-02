import { test, expect } from '@playwright/test';

test('dropdown select option', async ({ page }) => {
    
    await page.goto("https://the-internet.herokuapp.com/dropdown");

    const drp = page.locator('#dropdown');
    //await drp.selectOption('Option 1'); //selectoption by value
    await drp.selectOption({ label: 'Option 1' }); //select by label


});