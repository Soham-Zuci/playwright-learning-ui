
import { Page, Locator } from '@playwright/test';

export class HerokuChallengingDomPage {
    page: Page;
    tableRows: Locator;

    constructor(page: Page) {
        this.page = page;
        this.tableRows = page.locator('#content table tbody tr');
    }

    async navigate() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/challenging_dom'
        );
    }

    getFirstRow(): Locator {
        return this.tableRows.first();
    }

    async getFirstRowData(): Promise<string[]> {
        return this.getFirstRow().locator('td').allTextContents();
    }

    async clickEdit() {
        await this.getFirstRow()
            .getByRole('link', { name: 'edit' })
            .click();
    }

    async clickDelete() {
        await this.getFirstRow()
            .getByRole('link', { name: 'delete' })
            .click();
    }
}

