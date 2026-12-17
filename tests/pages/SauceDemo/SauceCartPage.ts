
import { Page, Locator } from '@playwright/test';
import { loadLocators } from '../../../utils/locatorLoader';

export class SauceCartPage {
    page: Page;

    cartContainer: Locator;
    cartItems: Locator;
    cartItemName: string;
    cartItemPrice: string;
    cartItemQuantity: string;
    removeButton: string;
    cartBadge: Locator;
    continueShoppingButton: Locator;
    checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;

        const locators = loadLocators('locators/sauceDemoLocators.yaml');

        this.cartContainer = page.locator(
            locators.sauceCart.cartContainer
        );

        this.cartItems = page.locator(
            locators.sauceCart.cartItems
        );

        this.cartItemName = locators.sauceCart.cartItemName;
        this.cartItemPrice = locators.sauceCart.cartItemPrice;
        this.cartItemQuantity = locators.sauceCart.cartItemQuantity;
        this.removeButton = locators.sauceCart.removeButton;

        this.cartBadge = page.locator(
            locators.sauceCart.cartBadge
        );

        this.continueShoppingButton = page.locator(
            locators.sauceCart.continueShoppingButton
        );
        this.checkoutButton = page.locator(locators.sauceCart.checkoutButton);
    }

    async openCart(): Promise<void> {
        await this.page.locator('[data-test="shopping-cart-link"]').click();
    }

    async getCartItemCount(): Promise<number> {
        return await this.cartItems.count();
    }

    async getCartProducts() {
        const products = [];
        const count = await this.cartItems.count();

        for (let i = 0; i < count; i++) {
            const item = this.cartItems.nth(i);

            products.push({
                name: (await item.locator(this.cartItemName).innerText()).trim(),
                price: (await item.locator(this.cartItemPrice).innerText()).trim(),
                quantity: (await item.locator(this.cartItemQuantity).innerText()).trim()
            });
        }

        return products;
    }

    async removeProduct(productName: string): Promise<void> {
        const product = this.cartItems.filter({
            hasText: productName
        });

        await product.locator(this.removeButton).click();
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }
    // navigating to the checkout Page 
    async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
    }
}
