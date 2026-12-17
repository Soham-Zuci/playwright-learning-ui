
import { Page, Locator, Dialog } from '@playwright/test';
import { loadLocators } from '../../../utils/locatorLoader';

const locatorData = loadLocators('locators/herokuLocators.yaml');

export class HerokuAlertsPage {
    page: Page;
    buttons: Locator;
    resultMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.buttons = page.locator(locatorData.alerts.buttons);
        this.resultMessage = page.locator(locatorData.alerts.resultMessage);
    }

    async navigate() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/javascript_alerts'
        );
    }

    async handleAlert(
        buttonIndex: number,
        action: 'accept' | 'dismiss' | 'prompt',
        promptText?: string
    ) {
        this.page.once('dialog', async (dialog: Dialog) => {

            if (action === 'accept') {
                await dialog.accept();
            }
            else if (action === 'dismiss') {
                await dialog.dismiss();
            }
            else if (action === 'prompt') {
                await dialog.accept(promptText);
            }
        });

        await this.buttons.nth(buttonIndex).click();
    }
}
