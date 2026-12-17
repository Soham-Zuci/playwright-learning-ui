
import { Page, Locator } from '@playwright/test';

export class CartPage {

    page: Page;

    cartTitle: Locator;
    cartItem: Locator;
    removeButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.cartTitle = page.getByText('Your Cart');

        this.cartItem = page.locator('.inventory_item_name');

        this.removeButton = page.getByRole('button', {
            name: 'Remove'
        });
    }

    async verifyCartPage() {
        await this.cartTitle.waitFor({ state: 'visible' });
    }

    async verifyProductInCart() {
        await this.cartItem.waitFor({ state: 'visible' });
    }

    async removeProduct() {
        await this.removeButton.click();
    }
}
