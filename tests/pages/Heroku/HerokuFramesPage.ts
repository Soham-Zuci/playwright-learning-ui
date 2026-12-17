
import { Page, Locator } from '@playwright/test';

export class HerokuFramesPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/nested_frames'
        );
    }

    getFrame(frameName: string): Locator {
        return this.page
            .frameLocator('frame[name="frame-top"]')
            .frameLocator(`frame[name="frame-${frameName}"]`)
            .locator('body');
    }

    getBottomFrame(): Locator {
        return this.page
            .frameLocator('frame[name="frame-bottom"]')
            .locator('body');
    }
}
