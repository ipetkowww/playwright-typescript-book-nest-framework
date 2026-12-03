import {defineConfig, devices} from "@playwright/test";

const PORT: number = 3003;
const BASE_URL: string = `http://localhost:${PORT}`;

export default defineConfig({
    testDir: "tests",
    timeout: 30_000,
    // On CI, fail the run if a test.only was committed by mistake.
    forbidOnly: !!process.env.CI,
    // Retry only on CI, where a retry also records a trace (see `trace` below).
    retries: process.env.CI ? 2 : 0,
    reporter: [["html", {open: "never"}]],
    use: {
        baseURL: BASE_URL,
        headless: false,
        screenshot: "only-on-failure",
        video: "retain-on-failure",
        trace: "on-first-retry",
    },

    // Start the local app before the tests. Skipped when BASE_URL points to a real environment.
    webServer: process.env.BASE_URL
        ? undefined
        : {
            command: 'node server/server.mjs',
            url: `${BASE_URL}/api/health`,
            reuseExistingServer: !process.env.CI,
            env: {PORT: String(PORT)},
        },
    // Every test runs once per project. Test code never chooses the browser: the built-in
    // `page` fixture is created from the project's settings, so every pattern is cross-browser.
    // Run one browser with --project=chrome or --project=firefox.
    projects: [
        // API tests use only `request`, so Playwright never launches a browser for them.
        // {
        //     name: 'api',
        //     testDir: './tests/api'
        // },
        {
            name: "chrome",
            // The installed Google Chrome (stable channel), not Playwright's bundled Chromium.
            // If Chrome is missing, install it with: npx playwright install chrome
            use: {...devices["Desktop Chrome"], channel: "chrome"},
        },
        // {
        //     name: "firefox",
        //     use: {...devices["Desktop Firefox"]},
        // },
    ],
});