
import { Page, Locator } from '@playwright/test';
import { loadLocators } from '../../../utils/locatorLoader';

const locatorData = loadLocators('locators/herokuLocators.yaml');

export class HerokuCheckboxPage {
    page: Page;
    checkboxes: Locator;

    constructor(page: Page) {
        this.page = page;

        this.checkboxes = page.locator(
            locatorData.checkboxes.items
        );
    }

    async navigate() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/checkboxes'
        );
    }

    async setCheckbox(
        index: number,
        action: 'check' | 'uncheck'
    ) {
        const checkbox = this.checkboxes.nth(index);

        if (action === 'check') {
            await checkbox.check();
        } else {
            await checkbox.uncheck();
        }
    }
}
