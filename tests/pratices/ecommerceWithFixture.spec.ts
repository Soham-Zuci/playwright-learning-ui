
import { test, expect } from '../fixtures/authFixture';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test('Verify cart using POM and Fixtures', async ({ page, authenticatedPage }) => {

    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Products page
    await productsPage.verifyProductsPage();

    // Add product
    await productsPage.addProductToCart('Sauce Labs Bike Light');

    // Open cart
    await productsPage.openCart();

    // Verify cart
    await cartPage.verifyCartPage();
    await cartPage.verifyProductInCart();

    await expect(cartPage.cartItem)
        .toHaveText('Sauce Labs Bike Light');

});
