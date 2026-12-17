
import { createBdd } from 'playwright-bdd';
import { test } from '../../tests/fixtures/Heroku/herokuFixture';
import { loadTestData } from '../../utils/testDataLoader';
import type { LoginData } from '../../types/heroku/LoginData';
import type { CheckboxData } from '../../types/heroku/CheckboxData';
import type { DropdownData } from '../../types/heroku/DropdownData';
import type { AlertsData } from '../../types/heroku/AlertsData';
import type { DownloadData } from '../../types/heroku/DownloadData';
const { When } = createBdd(test);

const loginData = loadTestData<LoginData[]>(
    'heroku',
    'herokuLoginData.json'
);

// Valid login
When('I log in with valid credentials', async ({ herokuLoginPage }) => {

    const validUser = loginData.find(
        data => data.expectedResult === 'success'
    );

    if (!validUser) {
        throw new Error('Valid login test data not found');
    }

    await herokuLoginPage.login(
        validUser.username,
        validUser.password
    );
});

// Invalid login
When('I log in with invalid credentials', async ({ herokuLoginPage }) => {

    const invalidUser = loginData.find(
        data => data.expectedResult === 'failure'
    );

    if (!invalidUser) {
        throw new Error('Invalid login test data not found');
    }

    await herokuLoginPage.login(
        invalidUser.username,
        invalidUser.password
    );
});

// Checkbox Scenario 

const checkboxData = loadTestData<CheckboxData[]>(
    'heroku',
    'herokuCheckboxData.json'
);

// Perform configured checkbox action
When('I perform the configured action on checkbox {int}',
    async ({ herokuCheckboxPage }, checkboxNumber: number) => {

        const data = checkboxData.find(
            item => item.checkboxIndex === checkboxNumber - 1
        );

        if (!data) {
            throw new Error(
                `Checkbox test data not found for checkbox ${checkboxNumber}`
            );
        }

        await herokuCheckboxPage.setCheckbox(
            data.checkboxIndex,
            data.action
        );
    }
);
// DropDown 

const dropdownData = loadTestData<DropdownData[]>(
    'heroku',
    'herokuDropdownData.json'
);

When('I select the configured dropdown option {int}',async ({ herokuDropdownPage }, optionNumber: number) => {
        const data = dropdownData.find(
            item => Number(item.option) === optionNumber
        );
        if (!data) {
            throw new Error(
                `Dropdown test data not found for option ${optionNumber}`
            );
        }

        await herokuDropdownPage.selectOption(data.option);
    }
);

// Alert Page

const alertsData = loadTestData<AlertsData[]>(
    'heroku',
    'herokuAlertData.json'
);

When('I perform the configured action {string} on alert button {int}',async ({ herokuAlertsPage },action: string,buttonIndex: number) => {

        const data = alertsData.find( item =>
                item.buttonIndex === buttonIndex &&
                item.action === action);

        if (!data) {
            throw new Error(
                `Alert test data not found for button ${buttonIndex} and action ${action}`
            );
        }

        await herokuAlertsPage.handleAlert(
            data.buttonIndex,
            data.action,
            data.promptText
        );
    }
);
// Download Page 
const downloadData = loadTestData<DownloadData[]>(
    'heroku',
    'herokuDownloadData.json'
);
When('I download the file {string}', async ({ herokuDownloadPage, downloadedFileName }, fileName: string) => {
        const actualFileName =
            await herokuDownloadPage.downloadFile(fileName);
        downloadedFileName.value = actualFileName;
    }
);
// Windows Page 
When('I open the new browser window',async ({ herokuWindowsPage, newWindow }) => {
        newWindow.page = await herokuWindowsPage.openNewWindow();
    }
);