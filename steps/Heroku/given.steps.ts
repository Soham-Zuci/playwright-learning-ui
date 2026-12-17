
import { createBdd } from 'playwright-bdd';
import { test } from '../../tests/fixtures/Heroku/herokuFixture';
import { expect } from '../../tests/fixtures/Heroku/herokuFixture';

const { Given } = createBdd(test);

Given('I am on the Heroku login page', async ({ herokuLoginPage }) => {

    await herokuLoginPage.navigate();

});

// CheckBox 
Given('I am on the Heroku checkbox page', async ({ herokuCheckboxPage }) => {
    await herokuCheckboxPage.navigate();
});

Given('checkbox {int} is in its initial state', async ({ herokuCheckboxPage }, checkboxNumber: number) => {

        const checkbox = herokuCheckboxPage.checkboxes.nth(
            checkboxNumber - 1
        );

        if (checkboxNumber === 1) {
            await expect(checkbox).not.toBeChecked();
        } else {
            await expect(checkbox).toBeChecked();
        }
    }
);
// DropDown Page 

Given('I am on the Heroku dropdown page', async ({ herokuDropdownPage }) => {
    await herokuDropdownPage.navigate();
});

// Alerts Page

Given('I am on the Heroku JavaScript alerts page', async ({ herokuAlertsPage }) => {
        await herokuAlertsPage.navigate();
    }
);

// Download Page 

Given('I am on the Heroku File Download page',async ({ herokuDownloadPage }) => {
        await herokuDownloadPage.navigate();
    }
);
// Nested Frame 
Given('I am on the Heroku nested frames page',async ({ herokuFramesPage }) => {
        await herokuFramesPage.navigate();
    }
);
// Windows 
Given('I am on the Heroku Windows page', async ({ herokuWindowsPage }) => {
        await herokuWindowsPage.navigate();
    }
);