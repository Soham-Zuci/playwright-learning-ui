
import { test as base } from 'playwright-bdd';
import { expect } from '@playwright/test';

import { SauceLoginPage } from '../../pages/SauceDemo/SauceLoginPage';
import { SauceInventoryPage } from '../../pages/SauceDemo/SauceInventoryPage';
import { SauceCartPage } from '../../pages/SauceDemo/SauceCartPage';
import { SauceCheckoutPage } from '../../pages/SauceDemo/SauceCheckoutPage';

type SauceFixtures = {
    sauceLoginPage: SauceLoginPage;
    sauceInventoryPage: SauceInventoryPage;
    inspectedProducts: ProductDetailsResult[];
    sauceCartPage: SauceCartPage;
    sauceCheckout: SauceCheckoutPage;
};

type ProductDetailsResult = {
    name: string;
    price: string;
    description: string;
    imageLoaded: boolean;
};

export const test = base.extend<SauceFixtures>({
    sauceLoginPage: async ({ page }, use) => {
        const loginPage = new SauceLoginPage(page);
        await use(loginPage);
    },

    sauceInventoryPage: async ({ page }, use) => {
        const inventoryPage = new SauceInventoryPage(page);
        await use(inventoryPage);
    },
    inspectedProducts: async ({}, use) => {
    const products: ProductDetailsResult[] = [];
    await use(products);
    },
    sauceCartPage: async ({ page }, use) => {
    const cartPage = new SauceCartPage(page);
    await use(cartPage);
    },
    sauceCheckout: async({page},use)=>{
    const checkPage = new SauceCheckoutPage(page);
    await use(checkPage);
    }
});

export { expect };

