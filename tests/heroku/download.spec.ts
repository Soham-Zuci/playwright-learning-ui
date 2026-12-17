
import { test, expect } from '../fixtures/Heroku/herokuFixture';
import { loadTestData } from '../../utils/testDataLoader';
import { DownloadData } from '../../types/heroku/DownloadData';

const downloadData = loadTestData<DownloadData[]>(
    'heroku',
    'herokuDownloadData.json'
);

test.describe('Heroku File Download Scenarios', () => {

    for (const data of downloadData) {

        test(`Verify download of ${data.fileName}`, async ({ herokuDownloadPage }) => {

            // Navigate to File Downloader
            await herokuDownloadPage.navigate();

            // Download the selected file
            const downloadedFileName =
                await herokuDownloadPage.downloadFile(data.fileName);

            // Verify downloaded filename
            expect(downloadedFileName).toBe(data.fileName);

        });
    }
});
