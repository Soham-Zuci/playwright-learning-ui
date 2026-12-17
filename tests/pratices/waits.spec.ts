
import { test, expect } from '@playwright/test';

// 1. waitForURL()
test('Verify URL after successful login', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForURL('**/inventory.html');

    await expect(page).toHaveURL(/inventory\.html/);

});

// 2. waitForSelector()
test('Wait for inventory element to become visible', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForSelector('.inventory_list', {
        state: 'visible'
    });

    await expect(page.locator('.inventory_list')).toBeVisible();

});

// 3. waitForLoadState()
test('Wait for page load state', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.waitForLoadState('domcontentloaded');

    await expect(page.getByPlaceholder('Username')).toBeVisible();

});
