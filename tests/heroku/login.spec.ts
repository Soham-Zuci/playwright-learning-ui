import { test, expect } from '../fixtures/Heroku/herokuFixture';
import { LoginData } from '../../types/heroku/LoginData';
import { loadTestData } from '../../utils/testDataLoader';
const loginData = loadTestData<LoginData[]>(
    'heroku/herokuLoginData.json'
);

for (const data of loginData) {

    test(`Heroku login - ${data.expectedResult}`, async ({ herokuLoginPage }) => {

        await herokuLoginPage.navigate();

        await herokuLoginPage.login(data.username, data.password);

        if (data.expectedResult === 'success') {
            await expect(herokuLoginPage.page).toHaveURL(/secure/);
            await expect(herokuLoginPage.secureAreaHeading)
                .toHaveText(' Secure Area');

            await herokuLoginPage.logout();
        } else {
            await expect(herokuLoginPage.flashMessage)
                .toContainText('Your username is invalid!');
        }
    });
}


