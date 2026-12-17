
import { Page, Locator } from '@playwright/test';
import { loadLocators } from '../../../utils/locatorLoader';

export class SauceCheckoutPage {
    page: Page;

    // Checkout information
    firstName: Locator;
    lastName: Locator;
    postalCode: Locator;
    continueButton: Locator;
    cancelButton: Locator;
    errorMessage: Locator;

    // Checkout overview
    overviewContainer: Locator;
    overviewItems: Locator;
    itemName: string;
    itemPrice: string;
    subtotal: Locator;
    tax: Locator;
    total: Locator;
    finishButton: Locator;

    // Order confirmation
    confirmationContainer: Locator;
    confirmationTitle: Locator;
    confirmationMessage: Locator;
    backHomeButton: Locator;

    constructor(page: Page) {
        this.page = page;

        const locators = loadLocators(
            'locators/sauceDemoLocators.yaml'
        );

        const checkout = locators.sauceCheckout;

        // Checkout information
        this.firstName = page.locator(checkout.firstName);
        this.lastName = page.locator(checkout.lastName);
        this.postalCode = page.locator(checkout.postalCode);
        this.continueButton = page.locator(checkout.continueButton);
        this.cancelButton = page.locator(checkout.cancelButton);
        this.errorMessage = page.locator(checkout.errorMessage);

        // Checkout overview
        this.overviewContainer = page.locator(checkout.overviewContainer);
        this.overviewItems = page.locator(checkout.overviewItems);
        this.itemName = checkout.itemName;
        this.itemPrice = checkout.itemPrice;
        this.subtotal = page.locator(checkout.subtotal);
        this.tax = page.locator(checkout.tax);
        this.total = page.locator(checkout.total);
        this.finishButton = page.locator(checkout.finishButton);

        // Order confirmation
        this.confirmationContainer = page.locator(
            checkout.confirmationContainer
        );
        this.confirmationTitle = page.locator(checkout.confirmationTitle);
        this.confirmationMessage = page.locator(
            checkout.confirmationMessage
        );
        this.backHomeButton = page.locator(checkout.backHomeButton);
    }

    async enterCustomerDetails(
        firstName: string,
        lastName: string,
        postalCode: string
    ): Promise<void> {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    async continueToOverview(): Promise<void> {
        await this.continueButton.click();
    }

    async getCheckoutProducts() {
        const products = [];
        const count = await this.overviewItems.count();

        for (let i = 0; i < count; i++) {
            const item = this.overviewItems.nth(i);

            products.push({
                name: (await item.locator(this.itemName).innerText()).trim(),
                price: (await item.locator(this.itemPrice).innerText()).trim()
            });
        }

        return products;
    }

    async getSubtotal(): Promise<number> {
        const text = await this.subtotal.innerText();
        return Number(text.replace('Item total: $', ''));
    }

    async getTax(): Promise<number> {
        const text = await this.tax.innerText();
        return Number(text.replace('Tax: $', ''));
    }

    async getTotal(): Promise<number> {
        const text = await this.total.innerText();
        return Number(text.replace('Total: $', ''));
    }

    async finishCheckout(): Promise<void> {
        await this.finishButton.click();
    }

    async returnToInventory(): Promise<void> {
        await this.backHomeButton.click();
    }
    async getValidationMessage(): Promise<string> {
    return (await this.errorMessage.innerText()).trim();
    }
    async isCheckoutInformationPageVisible(): Promise<boolean> {
    return await this.firstName.isVisible();
    }
}
