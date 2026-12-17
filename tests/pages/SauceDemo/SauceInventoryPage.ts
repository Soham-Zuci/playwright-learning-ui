
import { Page, Locator } from '@playwright/test';
import { loadLocators } from '../../../utils/locatorLoader';

export class SauceInventoryPage {
    page: Page;

    inventoryContainer: Locator;
    inventoryItems: Locator;
    pageTitle: Locator;
    sortDropdown: Locator;
    productName: string;
    productPrice: string;
    productDescription: string;
    productDetailsContainer: Locator;
    productDetailsImage: Locator;
    detailsProductName: Locator;
    detailsProductDescription: Locator;
    detailsProductPrice: Locator;
    addToCartButton: Locator;
    inventoryAddToCartButton: string;
    constructor(page: Page) {
        this.page = page;

        const locators = loadLocators('locators/sauceDemoLocators.yaml');

        this.inventoryContainer = page.locator(
            locators.sauceInventory.inventoryContainer
        );

        this.inventoryItems = page.locator(
            locators.sauceInventory.inventoryItem
        );

        this.pageTitle = page.locator(
            locators.sauceInventory.pageTitle
        );

        this.productName = locators.sauceInventory.productName;
        this.productPrice = locators.sauceInventory.productPrice;
        this.productDescription = locators.sauceInventory.productDescription;
        this.sortDropdown = page.locator(locators.sauceInventory.sortDropdown);

        this.productDetailsContainer = page.locator(locators.sauceInventory.productDetails.detailsContainer);

        this.productDetailsImage = page.locator(locators.sauceInventory.productDetails.productImage);

        this.detailsProductName = page.locator(locators.sauceInventory.productDetails.productName);

        this.detailsProductDescription = page.locator(locators.sauceInventory.productDetails.productDescription);
         
        this.detailsProductPrice = page.locator(locators.sauceInventory.productDetails.productPrice);

        this.addToCartButton = page.locator(locators.sauceInventory.productDetails.addToCartButton);

        this.inventoryAddToCartButton =locators.sauceInventory.inventoryAddToCartButton;
    }

    async getProductCount(): Promise<number> {
        return await this.inventoryItems.count();
    }

    async getProductDetails() {
        const products = [];

        const count = await this.inventoryItems.count();

        for (let i = 0; i < count; i++) {
            const item = this.inventoryItems.nth(i);

            products.push({
                name: await item.locator(this.productName).innerText(),
                price: await item.locator(this.productPrice).innerText(),
                description: await item.locator(this.productDescription).innerText()
            });
        }
        return products;
    }
    async sortProducts(sortOption: string): Promise<void> {
    await this.sortDropdown.selectOption(sortOption);
    }

    async getSortedProductNames(): Promise<string[]> {
    return await this.page
        .locator(this.productName)
        .allTextContents();
    }

    async getSortedProductPrices(): Promise<number[]> {
    const prices = await this.page
        .locator(this.productPrice)
        .allTextContents();

    return prices.map(price =>
        Number(price.replace('$', ''))
    );
    }

    // Open an individual product from Inventory
    async openProductDetails(productName: string): Promise<void> {
    const productCard = this.inventoryItems.filter({
        hasText: productName
    });
    await productCard.locator(this.productName).click();
    }

    // Retrieve individual product details
    async getSelectedProductDetails() {
    return {
        name: (await this.detailsProductName.innerText()).trim(),
        price: (await this.detailsProductPrice.innerText()).trim(),
        description: (await this.detailsProductDescription.innerText()).trim()
    };
    }
    // Verify image successfully loaded
    async isProductImageLoaded(): Promise<boolean> {
    return await this.productDetailsImage.evaluate(
        (img) => {
            const image = img as HTMLImageElement;
            return image.complete && image.naturalWidth > 0;
        }
    );
    }
    // Returning to the inventory
    async returnToInventory(): Promise<void> {
    await this.page.goBack();
    }
    // Adding the product into cart
    async addProductToCart(productName: string): Promise<void> {
    const productCard = this.inventoryItems.filter({
        hasText: productName
    });
    await productCard.locator(this.inventoryAddToCartButton).click();
    }
}
