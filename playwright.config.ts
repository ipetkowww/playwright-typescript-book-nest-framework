import {defineConfig, devices} from "@playwright/test";

const PORT: number = 3003;
const BASE_URL: string = `http://localhost:${PORT}`;

export default defineConfig({
    testDir: "tests",
    fullyParallel: true,
    timeout: 30_000,
    // On CI, fail the run if a test.only was committed by mistake.
    forbidOnly: !!process.env.CI,
    // Retry only on CI, where a retry also records a trace (see `trace` below).
    retries: process.env.CI ? 2 : 0,
    reporter: [
        ["html", {open: "never"}],
    ],
    use: {
        baseURL: BASE_URL,
        headless: true,
        screenshot: "only-on-failure",
        video: "retain-on-failure",
        trace: "retain-on-failure",
    },

    // Every test runs once per project. Test code never chooses the browser: the built-in
    // `page` fixture is created from the project's settings, so every pattern is cross-browser.
    // Run one browser with --project=chrome or --project=firefox.
    projects: [
        {
            name: 'api-tests',
            testDir: './tests/api',
        },
        {
            name: 'chrome',
            testDir: './tests/ui',
            use: {...devices["Desktop Chrome"], channel: "chrome"},
        },
        {
            name: 'firefox',
            testDir: './tests/ui',
            use: {...devices["Desktop Firefox"]},
        }
    ],

    // Start the local app before the tests.
    webServer: {
        command: 'npm run start:final',
        url: BASE_URL,
        reuseExistingServer: !process.env.CI,
        timeout: 120 * 1000,
    }
});