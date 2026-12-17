
import { test, expect } from '@playwright/test';
test.beforeAll(async () => {

    console.log('Starting the test suite');

});
test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

});

test('Verify products page', async ({ page }) => {

    await expect(page).toHaveURL(/inventory\.html/);

});

test('Verify products heading', async ({ page }) => {

    await expect(page.getByText('Products')).toBeVisible();

});
test.afterEach(async ({ page }) => {

    console.log('Test execution completed');

});
test.afterAll(async () => {

    console.log('All tests completed');

});