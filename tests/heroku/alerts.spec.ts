
import { test, expect } from '../fixtures/Heroku/herokuFixture';
import { loadTestData } from '../../utils/testDataLoader';
import { AlertsData } from '../../types/heroku/AlertsData';

const alertsData = loadTestData<AlertsData[]>(
    'heroku',
    'herokuAlertData.json'
);

test.describe('Heroku Alerts Scenarios', () => {

    for (const data of alertsData) {

        test(`Verify button ${data.buttonIndex} - ${data.action}`,
            async ({ herokuAlertsPage }) => {

                // Navigate to alerts page
                await herokuAlertsPage.navigate();

                // Handle the alert based on JSON data
                await herokuAlertsPage.handleAlert(
                    data.buttonIndex,
                    data.action,
                    data.promptText
                );

                // Verify the expected result
                await expect(herokuAlertsPage.resultMessage)
                    .toHaveText(data.expectedResult);

            }
        );
    }
});
