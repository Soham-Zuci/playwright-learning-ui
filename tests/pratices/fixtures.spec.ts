
import { test, expect } from '@playwright/test';

test('Understand browser fixtures', async ({ browser }) => {

    // Create a browser context
    const context = await browser.newContext();

    // Create a page inside that context
    const page = await context.newPage();

    // Navigate to SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Verify the login page
    await expect(page.getByPlaceholder('Username')).toBeVisible();

    // Close the context
    await context.close();

});
