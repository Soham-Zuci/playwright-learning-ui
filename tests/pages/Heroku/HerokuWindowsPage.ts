
import { Page, Locator, BrowserContext } from '@playwright/test';

export class HerokuWindowsPage {
    page: Page;
    context: BrowserContext;
    newWindowLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.context = page.context();
        this.newWindowLink = page.getByText('Click Here', { exact: true });
    }

    async navigate() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/windows'
        );
    }

    async openNewWindow(): Promise<Page> {
        const [newPage] = await Promise.all([
            this.context.waitForEvent('page'),
            this.newWindowLink.click()
        ]);

        await newPage.waitForLoadState();

        return newPage;
    }
}
