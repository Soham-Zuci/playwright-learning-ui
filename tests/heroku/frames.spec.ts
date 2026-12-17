
import { test, expect } from '../fixtures/Heroku/herokuFixture';

test.describe('Heroku Frames Scenarios', () => {

    test('Verify nested frames content', async ({ herokuFramesPage }) => {

        await herokuFramesPage.navigate();

        await expect(
            herokuFramesPage.getFrame('left')
        ).toHaveText('LEFT');

        await expect(
            herokuFramesPage.getFrame('middle')
        ).toHaveText('MIDDLE');

        await expect(
            herokuFramesPage.getFrame('right')
        ).toHaveText('RIGHT');

        await expect(
            herokuFramesPage.getBottomFrame()
        ).toHaveText('BOTTOM');

    });

});
