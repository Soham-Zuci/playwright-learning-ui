
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
    authenticatedPage: void;
};

export const test = base.extend<MyFixtures>({
    authenticatedPage: async ({ page }, use) => {

        // Setup
        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        // Hand over control to the test
        await use(undefined);

        // Teardown
        console.log('Authenticated fixture cleanup completed');
    }
});

export { expect };
