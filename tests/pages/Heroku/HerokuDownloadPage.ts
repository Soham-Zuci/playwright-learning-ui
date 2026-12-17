
import { Page, Locator } from '@playwright/test';
import { loadLocators } from '../../../utils/locatorLoader';

const locatorData = loadLocators('locators/herokuLocators.yaml');

export class HerokuDownloadPage {
    page: Page;
    downloadLinks: Locator;

    constructor(page: Page) {
        this.page = page;

        this.downloadLinks = page.locator(
            locatorData.fileDownload.downloadLinks
        );
    }

    async navigate() {
        await this.page.goto(
            'https://the-internet.herokuapp.com/download'
        );
    }
    async downloadFile(fileName: string): Promise<string> {

    const fileLink = this.page.getByRole('link', {
        name: fileName,
        exact: true
    });

    await fileLink.waitFor({ state: 'visible' });

    const [download] = await Promise.all([
        this.page.waitForEvent('download', { timeout: 30000 }),
        fileLink.click()
    ]);

    console.log('Downloaded file:', download.suggestedFilename());

    return download.suggestedFilename();
   }
    
}
