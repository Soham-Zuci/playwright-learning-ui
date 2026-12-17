
import { test, expect } from '@playwright/test';

test('Verify dynamically appearing element', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

    // Click the Start button
    await page.getByRole('button', { name: 'Start' }).click();

    // Wait until the hidden element becomes visible
    const result = page.locator('#finish');

    await result.waitFor({
        state: 'visible'
    });

    // Verify the displayed text
    await expect(result).toHaveText('Hello World!');

});
