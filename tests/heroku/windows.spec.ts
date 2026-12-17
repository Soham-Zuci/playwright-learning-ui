
import { test, expect } from '../fixtures/Heroku/herokuFixture';

test.describe('Heroku Windows Scenarios', () => {

    test('Verify new window opens successfully', async ({ herokuWindowsPage }) => {

        await herokuWindowsPage.navigate();

        const newPage = await herokuWindowsPage.openNewWindow();

        await expect(newPage).toHaveURL(
            'https://the-internet.herokuapp.com/windows/new'
        );

        await expect(newPage.locator('h3')).toHaveText('New Window');

        // Verify original page is still available
        await expect(herokuWindowsPage.page).toHaveURL(
            'https://the-internet.herokuapp.com/windows'
        );

    });

});

