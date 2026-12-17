
import { Page, Locator } from '@playwright/test';
import { loadLocators } from '../../../utils/locatorLoader';

const locatorData = loadLocators('locators/herokuLocators.yaml');

export class HerokuDropdownPage {

    page: Page;
    dropdown: Locator;

    constructor(page: Page) {
        this.page = page;

        this.dropdown = page.locator(
            locatorData.dropdown.select
        );
    }

    async navigate() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/dropdown'
        );
    }

    async selectOption(option: string) {
        await this.dropdown.selectOption(option);
    }
}
