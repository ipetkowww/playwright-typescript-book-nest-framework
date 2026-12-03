import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../api/api-client';

export type Options = {
    apiURL: string;
    apiToken: string | undefined;
};

type Fixtures = {
    /** Standalone API client. Works in UI and API tests, no browser needed. */
    api: ApiClient;
    /** API client sharing cookies/session with the browser context (UI tests). */
    pageApi: ApiClient;
};

export const test = base.extend<Options & Fixtures>({
    // Configurable per project in playwright.config.ts
    apiURL: ['http://localhost:3003', { option: true }],
    apiToken: [process.env.API_TOKEN, { option: true }],

    api: async ({ playwright, apiURL, apiToken }, use) => {
        const ctx = await playwright.request.newContext({
            baseURL: apiURL,
            extraHTTPHeaders: { Accept: 'application/json' },
        });
        await use(new ApiClient(ctx, { token: apiToken, log: !!process.env.API_LOG }));
        await ctx.dispose();
    },

    pageApi: async ({ context, apiToken }, use) => {
        await use(new ApiClient(context.request, { token: apiToken, log: !!process.env.API_LOG }));
    },
});

export { expect };