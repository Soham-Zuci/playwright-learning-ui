
import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test('Verify end-to-end add to cart flow using POM', async ({ page }) => {

    // Create Page Object instances
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Login
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify Products page
    await productsPage.verifyProductsPage();

    // Add product to cart
    await productsPage.addProductToCart('Sauce Labs Backpack');

    // Open cart
    await productsPage.openCart();

    // Verify cart page and product
    await cartPage.verifyCartPage();
    await cartPage.verifyProductInCart();

    await expect(cartPage.cartItem).toHaveText('Sauce Labs Backpack');

});
