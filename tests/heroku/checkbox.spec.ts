
import { test, expect } from '../fixtures/Heroku/herokuFixture';

import { loadTestData } from '../../utils/testDataLoader';
import { CheckboxData } from '../../types/heroku/CheckboxData';

const checkboxData = loadTestData<CheckboxData[]>(
    'heroku',
    'herokuCheckboxData.json'
);

test.describe('Heroku Checkbox Scenarios', () => {

    for (const data of checkboxData) {

        test(`Verify checkbox ${data.checkboxIndex + 1}`, async ({ herokuCheckboxPage }) => {

            // Navigate to checkbox page
            await herokuCheckboxPage.navigate();

            // Identify the required checkbox
            const checkbox = herokuCheckboxPage.checkboxes.nth(
                data.checkboxIndex
            );

            // Verify initial state
            if (data.checkboxIndex === 0) {
                await expect(checkbox).not.toBeChecked();
            } else {
                await expect(checkbox).toBeChecked();
            }

            // Perform checkbox action
            await herokuCheckboxPage.setCheckbox(
                data.checkboxIndex,
                data.action
            );

            // Verify expected final state
            if (data.expectedChecked) {
                await expect(checkbox).toBeChecked();
            } else {
                await expect(checkbox).not.toBeChecked();
            }
        });
    }
});
