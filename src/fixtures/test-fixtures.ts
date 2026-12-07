import {mergeTests} from '@playwright/test';
import {test as uiTest} from './ui-fixtures';
import {test as apiTest} from './api-fixtures';

/**
 * Base test for anonymous (not logged in) users.
 * Combines the UI fixtures (page objects) and the API fixtures (API clients) into a single `test`,
 * so a test can use both without extra setup.
 */
export const test = mergeTests(uiTest, apiTest);

/**
 * Test for logged-in users. Extends {@link test} by overriding the `page` fixture:
 * before any navigation, it injects the auth token and user into `localStorage`
 * (`booknest.token` and `booknest.user`), so the app treats the browser as already logged in
 * and the UI login step is skipped.
 *
 * Relies on the `loggedUser` fixture (from the API fixtures) to provide the token and user data.
 * The init script runs on every page load and in every frame of this page, before the app's own scripts.
 */
export const testAuth = test.extend({
    page: async ({page, loggedUser}, use) => {
        await page.addInitScript(({token, user}) => {
            window.localStorage.setItem('booknest.token', token);
            window.localStorage.setItem('booknest.user', JSON.stringify(user));
        }, {token: loggedUser.token, user: loggedUser.user});

        await use(page);
    },
});

export {expect} from '@playwright/test';