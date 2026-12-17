
import { test, expect } from '@playwright/test';

/*test('Verify SauceDemo login page', async ({ page }) => {

    // Navigate to website
    await page.goto('https://www.saucedemo.com/');

    // Locate username field
    await page.getByPlaceholder('Username').fill('standard_user');

    // Locate password field
    await page.getByPlaceholder('Password').fill('secret_sauce');

    // Locate login button and click
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

    // Verify page heading
    await expect(page.getByText('Products')).toBeVisible();

});

test('Verify SauceDemo login using different locators', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Username using placeholder
    await page.getByPlaceholder('Username').fill('standard_user');

    // Password using placeholder
    await page.getByPlaceholder('Password').fill('secret_sauce');

    // Login button using role
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify Products text
    await expect(page.getByText('Products')).toBeVisible();

    // Verify shopping cart using test ID
   await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
});


test('Add product to cart', async ({ page }) => {

    // Navigate to SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // Click Add to cart
    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    // Verify cart badge
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});*/
test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
});

test('Verify Products page', async ({ page }) => {
    await expect(page.getByText('Products')).toBeVisible();
});

test('Add product to cart', async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('Verify product sorting', async ({ page }) => {

    // Select Price Low to High
    await page.locator('[data-test="product-sort-container"]')
        .selectOption('lohi');

    // Verify the first product
    await expect(page.locator('.inventory_item_name').first())
        .toHaveText('Sauce Labs Onesie');

});
test('Verify product details using assertions', async ({ page }) => {

    // Verify product name contains expected text
    await expect(page.locator('.inventory_item_name').first())
        .toContainText('Sauce Labs Backpack');

    // Verify sorting dropdown has default value
    await expect(page.locator('[data-test="product-sort-container"]'))
        .toHaveValue('az');

    // Verify Add to cart button is enabled
    await expect(page.getByRole('button', { name: 'Add to cart' }).first())
        .toBeEnabled();

});

