
import { createBdd } from 'playwright-bdd';
import { test } from '../../tests/fixtures/SauceDemo/sauceFixture';
import { CartData } from '../../types/SauceDemo/CartData';
import { loadTestData } from '../../utils/testDataLoader';
const { Given } = createBdd(test);
// Authencation
Given('I am on the SauceDemo login page', async ({ sauceLoginPage }) => {
        await sauceLoginPage.navigate();
    }
);
// Inventory 
Given('I am logged into SauceDemo', async ({ sauceLoginPage }) => {
    await sauceLoginPage.navigate();
    await sauceLoginPage.login('standard_user', 'secret_sauce');
});
// Checkout Page
const cartData = loadTestData<CartData>(
    'SauceDemo',
    'sauceCartData.json'
);
Given('I have products in my shopping cart',async({ sauceInventoryPage, sauceCartPage }) => {
        for (const product of cartData.multipleProducts) {
            await sauceInventoryPage.addProductToCart(product.name);
        }
        await sauceCartPage.openCart();
    }
);