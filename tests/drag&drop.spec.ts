import { test, expect } from '@playwright/test';

test('drag and drop columns', async ({ page }) => {
    
    await page.goto("https://the-internet.herokuapp.com/drag_and_drop");
    const pointA = page.locator('#column-a');
    const pointB = page.locator('#column-b');
    // await pointA.dragTo(pointB);

    //manually drag and drop 

    await pointA.hover();
    await page.mouse.down();
    await pointB.hover();
    await page.mouse.up();
//test dddddsss




});