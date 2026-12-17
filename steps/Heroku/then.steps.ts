
import { createBdd } from 'playwright-bdd';
import { test, expect } from '../../tests/fixtures/Heroku/herokuFixture';

import { loadTestData } from '../../utils/testDataLoader';
import type { LoginData } from '../../types/heroku/LoginData';
import type { CheckboxData } from '../../types/heroku/CheckboxData';
import type { DropdownData } from '../../types/heroku/DropdownData';
import type { AlertsData } from '../../types/heroku/AlertsData';

const { Then } = createBdd(test);

const loginData = loadTestData<LoginData[]>(
    'heroku',
    'herokuLoginData.json'
);

// Successful login validation
Then('I should see the expected login result', async ({ herokuLoginPage }) => {

    const validUser = loginData.find(
        data => data.expectedResult === 'success'
    );

    if (!validUser) {
        throw new Error('Successful login test data not found');
    }

    await expect(herokuLoginPage.page).toHaveURL(/secure/);

    await expect(herokuLoginPage.secureAreaHeading)
        .toHaveText('Secure Area');

    await expect(herokuLoginPage.flashMessage)
        .toContainText(validUser.expectedMessage);

});

// Unsuccessful login validation
Then('I should see the expected login failure', async ({ herokuLoginPage }) => {

    const invalidUser = loginData.find(
        data => data.expectedResult === 'failure'
    );

    if (!invalidUser) {
        throw new Error('Failure login test data not found');
    }

    await expect(herokuLoginPage.page).toHaveURL(/login/);

    await expect(herokuLoginPage.flashMessage)
        .toContainText(invalidUser.expectedMessage);

});
// Checkbox Validation 

const checkboxData = loadTestData<CheckboxData[]>(
    'heroku',
    'herokuCheckboxData.json'
);

// Validate final checkbox state
Then(
    'checkbox {int} should have its expected final state',
    async ({ herokuCheckboxPage }, checkboxNumber: number) => {

        const data = checkboxData.find(
            item => item.checkboxIndex === checkboxNumber - 1
        );

        if (!data) {
            throw new Error(
                `Checkbox test data not found for checkbox ${checkboxNumber}`
            );
        }

        const checkbox = herokuCheckboxPage.checkboxes.nth(
            data.checkboxIndex
        );

        if (data.expectedChecked) {
            await expect(checkbox).toBeChecked();
        } else {
            await expect(checkbox).not.toBeChecked();
        }
    }
);

// DropDown Page 

const dropdownData = loadTestData<DropdownData[]>(
    'heroku',
    'herokuDropdownData.json'
);

Then('the dropdown should display the expected selection for option {int}', async ({ herokuDropdownPage }, optionNumber: number) => {
        const data = dropdownData.find(
            item => Number(item.option) === optionNumber
        );

        if (!data) {
            throw new Error(
                `Dropdown test data not found for option ${optionNumber}`
            );
        }

        await expect(herokuDropdownPage.dropdown)
            .toHaveValue(data.option);

        await expect(herokuDropdownPage.dropdown.locator('option:checked')).toHaveText(data.expectedText);
    }
);
// Alert Page 

const alertsData = loadTestData<AlertsData[]>(
    'heroku',
    'herokuAlertData.json'
);

Then('I should see the expected result for alert button {int} with action {string}', async ({ herokuAlertsPage },buttonIndex: number,action: string) => {

        const data = alertsData.find( item =>
                item.buttonIndex === buttonIndex &&
                item.action === action
        );

        if (!data) {
            throw new Error(
                `Expected alert result not found for button ${buttonIndex} and action ${action}`
            );
        }

        await expect(herokuAlertsPage.resultMessage)
            .toHaveText(data.expectedResult);
    }
);
// Download Page 

Then('the downloaded filename should be {string}',async ({ downloadedFileName }, expectedFileName: string) => {

        expect(downloadedFileName.value).toBe(expectedFileName);
    }
);
// Nested Frame Page 
Then('the {string} nested frame should display {string}',async ({ herokuFramesPage }, frameName: string, expectedText: string) => {
        await expect(
            herokuFramesPage.getFrame(frameName)
        ).toHaveText(expectedText);
    }
);

Then('the bottom frame should display {string}',async ({ herokuFramesPage }, expectedText: string) => {
        await expect(
            herokuFramesPage.getBottomFrame()
        ).toHaveText(expectedText);

    }
);
// Windows 
Then(
    'the new window should display the expected URL',
    async ({ newWindow }) => {
        if (!newWindow.page) {
            throw new Error('New browser window was not captured');
        }

        await expect(newWindow.page).toHaveURL(
            'https://the-internet.herokuapp.com/windows/new'
        );
    }
);

Then('the new window should display the heading {string}', async ({ newWindow }, expectedHeading: string) => {
        if (!newWindow.page) {
            throw new Error('New browser window was not captured');
        }
        await expect(newWindow.page.locator('h3')).toHaveText(expectedHeading);
    }
);

Then( 'the original window should remain available', async ({ herokuWindowsPage }) => {
        await expect(herokuWindowsPage.page).toHaveURL('https://the-internet.herokuapp.com/windows' );
    }
);