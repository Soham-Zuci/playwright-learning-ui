
import { test, expect } from '../fixtures/loginFixture';

test('Verify products page using custom fixture', async ({ page, loginPage }) => {

    await expect(page).toHaveURL(/inventory\.html/);

});

test('Verify products heading using custom fixture', async ({ page, loginPage }) => {

    await expect(page.getByText('Products')).toBeVisible();

});

