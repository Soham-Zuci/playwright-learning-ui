
import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

// BDD configuration
const testDir = defineBddConfig({
      features: 'features/**/*.feature',

    steps: [
        'steps/**/*.steps.ts',
        'tests/fixtures/**/*.ts'
    ],

    outputDir: '.features-gen'
});

export default defineConfig({

    // Generated BDD tests
    testDir,

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    reporter: 'html',

    use: {
        testIdAttribute: 'data-test',

        trace: 'on-first-retry',

        headless: false,

        launchOptions: {
            slowMo: 1000,
        },
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },
    ],
});
