
import { createBdd } from 'playwright-bdd';
import { test } from '../../tests/fixtures/SauceDemo/sauceFixture';
import { loadTestData } from '../../utils/testDataLoader';
import { InventoryData } from '../../types/SauceDemo/InventoryData';
import { CartData } from '../../types/SauceDemo/CartData';
import { CheckoutData } from '../../types/SauceDemo/CheckoutData';

const { When } = createBdd(test);

When('I log in with username {string} and password {string}',async({ sauceLoginPage }, username: string, password: string) => {
        await sauceLoginPage.login(username, password);
    }
);

When('I sort products by {string}', async ({ sauceInventoryPage }, sortOption: string) => {
        await sauceInventoryPage.sortProducts(sortOption);
    }
);

When('I inspect the details of every inventory product',async ({ sauceInventoryPage, inspectedProducts }) => {
        const inventoryData = loadTestData<InventoryData>(
            'SauceDemo',
            'sauceInventoryData.json'
        );
        for (const product of inventoryData.products) {
            // Open the selected product
            await sauceInventoryPage.openProductDetails(product.name);
            // Capture product details
            const details = await sauceInventoryPage.getSelectedProductDetails();
            // Check whether the product image loaded
            const imageLoaded = await sauceInventoryPage.isProductImageLoaded();
            // Store the results in the fixture
            inspectedProducts.push({
                ...details,
                imageLoaded
            });
            // Return to inventory for the next product
            await sauceInventoryPage.returnToInventory();
        }
    }
);
// Cart Inventory 
const cartData = loadTestData<CartData>(
    'SauceDemo',
    'sauceCartData.json'
);

// Add one configured product
When('I add the configured single product to the cart', async ({ sauceInventoryPage }) => {
        await sauceInventoryPage.addProductToCart(
            cartData.singleProduct.name
        );
    }
);

// Add all configured products
When('I add all configured products to the cart',async ({ sauceInventoryPage }) => {
        for (const product of cartData.multipleProducts) {
            await sauceInventoryPage.addProductToCart(product.name);
        }
    }
);
// Open shopping cart
When('I open the shopping cart',async ({ sauceCartPage }) => {
        await sauceCartPage.openCart();
    }
);
// Remove configured product
When('I remove the configured product from the cart', async ({ sauceCartPage }) => {
        await sauceCartPage.removeProduct(
            cartData.singleProduct.name
        );
    }
);
// Continue shopping
When('I continue shopping',async ({ sauceCartPage }) => {
        await sauceCartPage.continueShopping();
    }
);

// Checkout Page 
const checkoutData = loadTestData<CheckoutData>(
    'SauceDemo',
    'sauceCheckoutData.json'
);
// Navigate from Cart to Checkout
When('I proceed to checkout', async ({ sauceCartPage }) => {
    await sauceCartPage.proceedToCheckout();
});

// Continue without entering customer details
When('I continue without entering customer details', async ({ sauceCheckout }) => {
    await sauceCheckout.continueToOverview();
});

// Enter customer details with missing last name
When('I enter customer details with missing last name', async ({ sauceCheckout }) => {
    await sauceCheckout.enterCustomerDetails(
        checkoutData.customer.firstName,
        '',
        checkoutData.customer.postalCode
    );
});

// Enter customer details with missing postal code
When('I enter customer details with missing postal code', async ({ sauceCheckout }) => {
    await sauceCheckout.enterCustomerDetails(
        checkoutData.customer.firstName,
        checkoutData.customer.lastName,
        ''
    );
});

// Enter valid customer details
When('I enter valid customer details', async ({ sauceCheckout }) => {
    await sauceCheckout.enterCustomerDetails(
        checkoutData.customer.firstName,
        checkoutData.customer.lastName,
        checkoutData.customer.postalCode
    );
});

// Continue to Checkout Overview
When('I continue to checkout overview', async ({ sauceCheckout }) => {
    await sauceCheckout.continueToOverview();
});

// Finish the order
When('I finish the order', async ({ sauceCheckout }) => {
    await sauceCheckout.finishCheckout();
});
