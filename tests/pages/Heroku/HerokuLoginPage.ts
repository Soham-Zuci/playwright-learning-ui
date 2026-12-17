
import { Page, Locator } from '@playwright/test';
import { loadLocators } from '../../../utils/locatorLoader';

const locatorData = loadLocators('locators/herokuLocators.yaml');

export class HerokuLoginPage {
    page: Page;

    username: Locator;
    password: Locator;
    loginButton: Locator;
    flashMessage: Locator;
    secureAreaHeading: Locator;
    logoutButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.username = page.locator(locatorData.login.username);
        this.password = page.locator(locatorData.login.password);
        this.loginButton = page.locator(locatorData.login.loginButton);
        this.flashMessage = page.locator(locatorData.login.flashMessage);
        this.secureAreaHeading = page.locator(locatorData.login.secureAreaHeading);
        this.logoutButton = page.locator(locatorData.login.logoutButton);
    }

    async navigate() {
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }

    async login(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async logout() {
        await this.logoutButton.click();
    }
}
