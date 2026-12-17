
import { Page, Locator } from '@playwright/test';

export class ProductsPage {

    page: Page;

    productsHeading: Locator;
    addToCartButton: Locator;
    shoppingCart: Locator;

    constructor(page: Page) {

        this.page = page;

        this.productsHeading = page.getByText('Products');

        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' }).first();

        this.shoppingCart = page.locator('[data-test="shopping-cart-link"]');
    }

    async verifyProductsPage() {
        await this.productsHeading.waitFor({ state: 'visible' });
    }

    async addProductToCart(productName: string) {
    const product = this.page.locator('.inventory_item')
        .filter({ hasText: productName });

    await product.getByRole('button', {
        name: 'Add to cart'
    }).click();
    }


    async openCart() {
        await this.shoppingCart.click();
    }
}
