
import { test as base } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { Page } from '@playwright/test';
import { HerokuLoginPage } from '../../pages/Heroku/HerokuLoginPage';
import { HerokuCheckboxPage } from '../../pages/Heroku/HerokuCheckboxPage';
import { HerokuDropdownPage } from '../../pages/Heroku/HerokuDropdownPage';
import { HerokuAlertsPage } from '../../pages/Heroku/HerokuAlertsPage';
import { HerokuDownloadPage } from '../../pages/Heroku/HerokuDownloadPage';
import { HerokuFramesPage } from '../../pages/Heroku/HerokuFramesPage';
import { HerokuWindowsPage } from '../../pages/Heroku/HerokuWindowsPage';
import { HerokuChallengingDomPage } from '../../pages/Heroku/HerokuChallengingDomPage';

type HerokuFixtures = {
    herokuLoginPage: HerokuLoginPage;
    herokuCheckboxPage: HerokuCheckboxPage;
    herokuDropdownPage: HerokuDropdownPage;
    herokuAlertsPage: HerokuAlertsPage;
    herokuDownloadPage: HerokuDownloadPage;
    herokuFramesPage: HerokuFramesPage;
    herokuWindowsPage: HerokuWindowsPage;
    herokuChallengingDomPage: HerokuChallengingDomPage;

    downloadedFileName: {
        value: string;
    };
    newWindow: {
     page: Page | null;
};
};

export const test = base.extend<HerokuFixtures>({

    herokuLoginPage: async ({ page }, use) => {
        const loginPage = new HerokuLoginPage(page);
        await use(loginPage);
    },

    herokuCheckboxPage: async ({ page }, use) => {
        const checkboxPage = new HerokuCheckboxPage(page);
        await use(checkboxPage);
    },

    herokuDropdownPage: async ({ page }, use) => {
        const dropdownPage = new HerokuDropdownPage(page);
        await use(dropdownPage);
    },

    herokuAlertsPage: async ({ page }, use) => {
        const alertsPage = new HerokuAlertsPage(page);
        await use(alertsPage);
    },

    herokuDownloadPage: async ({ page }, use) => {
        const downloadPage = new HerokuDownloadPage(page);
        await use(downloadPage);
    },

    herokuFramesPage: async ({ page }, use) => {
        const framesPage = new HerokuFramesPage(page);
        await use(framesPage);
    },

    herokuWindowsPage: async ({ page }, use) => {
        const windowPage = new HerokuWindowsPage(page);
        await use(windowPage);
    },

    herokuChallengingDomPage: async ({ page }, use) => {
        const domPage = new HerokuChallengingDomPage(page);
        await use(domPage);
    },
    downloadedFileName: async ({}, use) => {
        const downloadedFile = { value: '' };
        await use(downloadedFile);
    },
    newWindow: async ({}, use) => {
    const newWindow = { page: null as Page | null };
    await use(newWindow);
    },

});

export { expect };
