
import { test, expect } from '../fixtures/Heroku/herokuFixture';

test.describe('Heroku Challenging DOM Scenarios', () => {

    test.beforeEach(async ({ herokuChallengingDomPage }) => {
        await herokuChallengingDomPage.navigate();
    });

    test('Verify first table row data', async ({ herokuChallengingDomPage }) => {

        const rowData = await herokuChallengingDomPage.getFirstRowData();

        console.log('First row data:', rowData);

        expect(rowData).toHaveLength(7);
        expect(rowData[0]).not.toBe('');
    });

    test('Verify Edit and Delete links in first row', async ({ herokuChallengingDomPage }) => {

        const row = herokuChallengingDomPage.getFirstRow();

        await expect(row).toHaveCount(1);

        await expect(
            row.getByRole('link', { name: 'edit' })
        ).toBeVisible();

        await expect(
            row.getByRole('link', { name: 'delete' })
        ).toBeVisible();

    });

});

