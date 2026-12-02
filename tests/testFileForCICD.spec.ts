import { test, expect } from '@playwright/test';

test.describe('Test File for CICD', () => {

    test('checkboxes toggle', async ({ page }) => {

        await page.goto("https://the-internet.herokuapp.com/checkboxes");
        const checkboxes = page.getByRole('checkbox');
        if (!(await checkboxes.nth(0).isChecked())) {
            checkboxes.nth(0).uncheck();
    
        } else {
            checkboxes.nth(0).check();
        }
    });
    
 
 


});