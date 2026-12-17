
import { test, expect } from '../fixtures/SauceDemo/sauceFixture';
import { loadTestData } from '../../utils/testDataLoader';
import { LoginData } from '../../types/SauceDemo/LoginData';

const loginData = loadTestData<LoginData[]>(
    'SauceDemo',
    'sauceLoginData.json'
);

test.describe('SauceDemo Authentication Scenarios', () => {

    for (const [index, data] of loginData.entries()) {

        test(
            `Scenario ${index + 1} - Login: ${data.username || 'Empty username'}`,
            async ({ sauceLoginPage }) => {

                // Navigate to SauceDemo
                await sauceLoginPage.navigate();

                // Perform login
                await sauceLoginPage.login(
                    data.username,
                    data.password
                );

                // Validate login result
                if (data.expectedResult === 'success') {

                    await expect(sauceLoginPage.page).toHaveURL(
                        /inventory.html/
                    );

                    await expect(
                        sauceLoginPage.page.locator('.title')
                    ).toHaveText('Products');

                } else {

                    await expect(
                        sauceLoginPage.page.locator('[data-test="error"]')
                    ).toContainText(data.expectedMessage!);

                }

            }
        );
    }

});

