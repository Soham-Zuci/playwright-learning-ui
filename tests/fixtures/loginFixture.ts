import { test as base, expect } from '@playwright/test';

type MyFixtures = {
    loginPage: void;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {

        // SETUP
        console.log('Setting up login fixture...');

        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();

        // HAND OVER CONTROL TO THE TEST
        await use(undefined);

        // TEARDOWN
        console.log('Login fixture cleanup completed...');
    }
});

export { expect };
