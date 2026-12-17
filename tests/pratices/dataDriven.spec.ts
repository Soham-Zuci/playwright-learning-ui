
/*import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { readFileSync } from 'node:fs';
import YAML from 'yaml';

interface LoginData {
    username: string;
    password: string;
    expectedResult: 'success' | 'failure';
}

const loginData: LoginData[] = YAML.parse(
    readFileSync('test-data/loginData.yaml', 'utf8')
);

for (const data of loginData) {

    test(`Login test for ${data.username}`, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(data.username, data.password);

        if (data.expectedResult === 'success') {

            await expect(page).toHaveURL(/inventory\.html/);

        } else {

            await expect(page.locator('[data-test="error"]'))
                .toBeVisible();

        }
    });
}*/
// This is without test.describe method... 


import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { readFileSync } from 'node:fs';
import YAML from 'yaml';

interface LoginData {
    username: string;
    password: string;
    expectedResult: 'success' | 'failure';
}

const loginData: LoginData[] = YAML.parse(
    readFileSync('test-data/loginData.yaml', 'utf8')
);

test.describe('Data Driven Login Tests', () => {                              // Test.describe block for grouping the login data driven tests

    for (const data of loginData) {

        test(`Login test for ${data.username}`, async ({ page }) => {

            const loginPage = new LoginPage(page);

            await loginPage.navigate();

            await loginPage.login(data.username, data.password);

            if (data.expectedResult === 'success') {
                await expect(page).toHaveURL(/inventory\.html/);
            } else {
                await expect(page.locator('[data-test="error"]'))
                    .toBeVisible();
            }
        });
    }
});

