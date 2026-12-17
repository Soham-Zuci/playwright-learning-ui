
import { test, expect } from '../fixtures/Heroku/herokuFixture';

import { loadTestData } from '../../utils/testDataLoader';
import { DropdownData } from '../../types/heroku/DropdownData';

const dropdownData = loadTestData<DropdownData[]>(
    'heroku',
    'herokuDropdownData.json'
);

test.describe('Heroku Dropdown Scenarios', () => {

    for (const data of dropdownData) {

        test(`Verify ${data.expectedText} selection`, async ({ herokuDropdownPage }) => {

            // Navigate to dropdown page
            await herokuDropdownPage.navigate();

            // Select the required option
            await herokuDropdownPage.selectOption(data.option);

            // Verify selected option
            await expect(herokuDropdownPage.dropdown)
                .toHaveValue(data.option);

            // Verify selected option text
            await expect(herokuDropdownPage.dropdown.locator('option:checked')).toHaveText(data.expectedText);
        });
    }
});
