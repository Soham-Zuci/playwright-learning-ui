import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify successful login using POM', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory\.html/);

    await expect(page.getByText('Products')).toBeVisible();

});
test('Verify invalid login using POM', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('invalid_user', 'wrong_password');

    await expect(page.locator('[data-test="error"]'))
        .toBeVisible();

});