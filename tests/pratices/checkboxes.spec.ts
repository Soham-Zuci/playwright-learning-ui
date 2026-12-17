
import { test, expect } from '@playwright/test';

test('Verify checkbox interactions', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    // Locate first checkbox
    const checkbox1 = page.locator('input[type="checkbox"]').nth(0);

    // Check the checkbox
    await checkbox1.check();

    // Verify checkbox is selected
    await expect(checkbox1).toBeChecked();

});

test('Verify unchecking a checkbox', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    const checkbox1 = page.locator('input[type="checkbox"]').nth(0);

    // Select checkbox
    await checkbox1.check();

    // Unselect checkbox
    await checkbox1.uncheck();

    // Verify checkbox is unchecked
    await expect(checkbox1).not.toBeChecked();

});
