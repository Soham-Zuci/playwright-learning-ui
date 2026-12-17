
import { createBdd } from 'playwright-bdd';
import { test, expect } from '../../tests/fixtures/SauceDemo/sauceFixture';

import { loadTestData } from '../../utils/testDataLoader';
import { LoginData } from '../../types/SauceDemo/LoginData';
import { InventoryData } from '../../types/SauceDemo/InventoryData';
import { CartData } from '../../types/SauceDemo/CartData';
import { CheckoutData } from '../../types/SauceDemo/CheckoutData';

const { Then } = createBdd(test);

const loginData = loadTestData<LoginData[]>(
    'SauceDemo',
    'sauceLoginData.json'
);

// Successful login validation
Then('I should be redirected to the SauceDemo inventory page',async ({ sauceLoginPage }) => {

        const successData = loginData.find(
            data => data.expectedResult === 'success'
        );
        if (!successData) {
            throw new Error('Successful login test data not found');
        }
        await expect(sauceLoginPage.page).toHaveURL(
            /inventory.html/
        );
        await expect(
            sauceLoginPage.page.locator('.title')
        ).toHaveText('Products');

    }
);

// Failed login validation
Then( 'I should see the login error message {string}',async ({ sauceLoginPage }, expectedMessage: string) => {
        const failureData = loginData.find(
            data =>
                data.expectedResult === 'failure' &&
                data.expectedMessage === expectedMessage
        );
        if (!failureData) {
            throw new Error(
                `Expected login error not found in test data: ${expectedMessage}`
            );
        }
        await expect( sauceLoginPage.page.locator('[data-test="error"]')
        ).toContainText(failureData.expectedMessage!);

    }
);
// Inventory Page.. 
const inventoryData = loadTestData<InventoryData>(
    'SauceDemo',
    'sauceInventoryData.json'
);

// Verify inventory page
Then('I should see the inventory page',async ({ sauceInventoryPage }) => {
        await expect(sauceInventoryPage.pageTitle) .toHaveText(inventoryData.pageTitle);
    }
);

// Verify product count
Then('I should see {int} products displayed',async ({ sauceInventoryPage }, expectedCount: number) => {
        await expect(sauceInventoryPage.inventoryItems).toHaveCount(expectedCount);
    }
);

// Verify every product has a name
Then('every product should have a name',async ({ sauceInventoryPage }) => {
        const products = await sauceInventoryPage.getProductDetails();
        for (const product of products) {
            expect(product.name.trim()).not.toBe('');
        }
    }
);
// Verify every product has a price
Then('every product should have a price',async({ sauceInventoryPage }) => {
        const products = await sauceInventoryPage.getProductDetails();
        for (const product of products) {
            expect(product.price.trim()).not.toBe('');
        }
    }
);
//Checking with the items name.. 
Then('all products should match the expected inventory data', async ({ sauceInventoryPage }) => {
        const actualProducts = await sauceInventoryPage.getProductDetails();
        expect(actualProducts).toEqual(inventoryData.products);
    }
);

// Verify products sorted by name A to Z
Then('products should be displayed in ascending alphabetical order',async ({ sauceInventoryPage }) => {
        const actualNames = await sauceInventoryPage.getSortedProductNames();
        const expectedNames = [...actualNames].sort((a, b) => a.localeCompare(b));                     // [...actualNames] creates a copy
        expect(actualNames).toEqual(expectedNames);
    }
);
// Verify products sorted by name Z to A
Then('products should be displayed in descending alphabetical order',async ({ sauceInventoryPage }) => {
        const actualNames = await sauceInventoryPage.getSortedProductNames();

        const expectedNames = [...actualNames].sort((a, b) =>b.localeCompare(a) );
        expect(actualNames).toEqual(expectedNames);
    }
);

// Verify products sorted by price low to high
Then('products should be displayed from lowest to highest price',async ({ sauceInventoryPage }) => {
        const actualPrices = await sauceInventoryPage.getSortedProductPrices();
        const expectedPrices = [...actualPrices].sort((a, b) => a - b);         
        expect(actualPrices).toEqual(expectedPrices);
    }
);

// Verify products sorted by price high to low
Then('products should be displayed from highest to lowest price', async ({ sauceInventoryPage }) => {
        const actualPrices = await sauceInventoryPage.getSortedProductPrices();
        const expectedPrices = [...actualPrices].sort((a, b) => b - a);
        expect(actualPrices).toEqual(expectedPrices);
    }
);
// Showing the product details.. while clicking it.. 
Then('all product details should match the expected inventory data',async ({ inspectedProducts }) => {
        const inventoryData = loadTestData<InventoryData>(
            'SauceDemo',
            'sauceInventoryData.json'
        );
        const actualProducts = inspectedProducts.map(        // using the map method for mapping the products..
            ({ name, price, description }) => ({
                name,
                price,
                description
            })
        );
        expect(actualProducts).toEqual(inventoryData.products);
    }
);
Then('all product images should be loaded',async ({ inspectedProducts }) => {
        expect(inspectedProducts).toHaveLength(6);
        for (const product of inspectedProducts) {
            expect(
                product.imageLoaded,
                `Image failed to load for ${product.name}`
            ).toBe(true);
        }
    }
);
// Cart Page 
const cartData = loadTestData<CartData>(
    'SauceDemo',
    'sauceCartData.json'
);
Then('the cart badge should display the expected single product count',async ({ sauceCartPage }) => {
        await expect(sauceCartPage.cartBadge).toHaveText(
            String(cartData.singleProduct.expectedCartCount)
        );
    }
);
Then('the cart badge should display the expected multiple product count',async ({ sauceCartPage }) => {
        await expect(sauceCartPage.cartBadge).toHaveText(
            String(cartData.expectedMultipleProductCount)
        );
    }
);
Then('I should see the configured product in the cart',async ({ sauceCartPage }) => {
        const cartProducts = await sauceCartPage.getCartProducts();
        const productNames = cartProducts.map(
            (product) => product.name
        );
        expect(productNames).toContain(
            cartData.singleProduct.name
        );
    }
);
Then('the shopping cart should be empty', async ({ sauceCartPage }) => {
        const cartItemCount = await sauceCartPage.getCartItemCount();
        expect(cartItemCount).toBe(0);
    }
);
Then('I should be redirected to the inventory page',async ({ sauceCartPage }) => {
        await expect(sauceCartPage.page).toHaveURL(/inventory.html/);
    }
);

// Checkout Page
const checkoutData = loadTestData<CheckoutData>(
    'SauceDemo',
    'sauceCheckoutData.json'
);

// Checkout information page
Then('I should see the checkout information page', async ({ sauceCheckout }) => {
    await expect(sauceCheckout.firstName).toBeVisible();
    await expect(sauceCheckout.lastName).toBeVisible();
    await expect(sauceCheckout.postalCode).toBeVisible();
});

// First name validation
Then('I should see the required first name validation message', async ({ sauceCheckout }) => {
    await expect(sauceCheckout.errorMessage)
        .toHaveText(checkoutData.validationMessages.firstName);
});

// Last name validation
Then('I should see the required last name validation message', async ({ sauceCheckout }) => {
    await expect(sauceCheckout.errorMessage)
        .toHaveText(checkoutData.validationMessages.lastName);
});

// Postal code validation
Then('I should see the required postal code validation message', async ({ sauceCheckout }) => {
    await expect(sauceCheckout.errorMessage)
        .toHaveText(checkoutData.validationMessages.postalCode);
});

// Checkout overview
Then('I should see the checkout overview page', async ({ sauceCheckout }) => {
    await expect(sauceCheckout.overviewContainer).toBeVisible();
});

// Price calculation
Then('the subtotal tax and total should be calculated correctly', async ({ sauceCheckout }) => {
    const subtotal = await sauceCheckout.getSubtotal();
    const tax = await sauceCheckout.getTax();
    const total = await sauceCheckout.getTotal();

    expect(Number((subtotal + tax).toFixed(2))).toBe(total);
});

// Order confirmation
Then('I should see the order confirmation page', async ({ sauceCheckout }) => {
    await expect(sauceCheckout.confirmationContainer).toBeVisible();

    await expect(sauceCheckout.confirmationTitle)
        .toHaveText(checkoutData.confirmation.title);

    await expect(sauceCheckout.confirmationMessage)
        .toContainText(checkoutData.confirmation.message);
});