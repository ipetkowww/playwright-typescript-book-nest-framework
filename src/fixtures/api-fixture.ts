import {test as base, expect, APIRequestContext, BrowserContextOptions, APIResponse} from '@playwright/test';
import {BooksApiClient} from '../api/books-api-client';
import {AuthApiClient} from '../api/auth-api-client';
import {buildRegisterData, RegisterData, RegisterResponse} from '../data/register-data';
import {LoginResponseData} from "../data/login-response-data";

export type Options = {
    apiURL: string;
    apiToken: string | undefined;
    /** Включва се с test.use({ authenticated: true }) */
    authenticated: boolean;
};

export type AuthSession = {
    user: RegisterData;      // данните, с които е регистриран (email, password...)
    token: string;
    userJson: string;        // стойността за booknest.user
};

type Fixtures = {
    booksApiClient: BooksApiClient;
    authApiClient: AuthApiClient;
    /** Само за четене в тестовете: данни за потребителя на текущия тест */
    authSession: AuthSession | undefined;
};

export const test = base.extend<Options & Fixtures>({
    apiURL: ['http://localhost:3003', {option: true}],
    apiToken: [process.env.API_TOKEN, {option: true}],
    authenticated: [false, {option: true}],

    booksApiClient: async ({playwright, apiURL}, use) => {
        const ctx: APIRequestContext = await playwright.request.newContext({
            baseURL: apiURL,
            extraHTTPHeaders: {Accept: 'application/json'},
        });
        await use(new BooksApiClient(ctx));
        await ctx.dispose();
    },

    authApiClient: async ({playwright, apiURL}, use) => {
        const ctx: APIRequestContext = await playwright.request.newContext({
            baseURL: apiURL,
            extraHTTPHeaders: {Accept: 'application/json'},
        });
        await use(new AuthApiClient(ctx));
        await ctx.dispose();
    },

    // test-scoped (по подразбиране) => нов потребител за ВСЕКИ тест
    authSession: async ({playwright, apiURL, authenticated}, use) => {
        if (!authenticated) {
            await use(undefined);
            return;
        }

        const ctx = await playwright.request.newContext({
            baseURL: apiURL,
            extraHTTPHeaders: {Accept: 'application/json'},
        });
        const authApi = new AuthApiClient(ctx);

        const user: RegisterData = buildRegisterData();
        const registerResponse: APIResponse<RegisterResponse> = await authApi.register(user);
        expect(registerResponse.ok(), 'register failed').toBeTruthy();

        const loginResponse: APIResponse<LoginResponseData> = await authApi.login(user.email, user.password);
        expect(loginResponse.ok(), 'login failed').toBeTruthy();
        const loginResponseData: LoginResponseData = await loginResponse.json();   // напр. { token, user }

        await ctx.dispose();

        await use({
            user,
            token: loginResponseData.token,
            userJson: JSON.stringify(loginResponseData.user),
        });
    },

    // Подменяме вградения storageState, така че стандартният `page` да стартира логнат
    storageState: async ({authSession, baseURL}, use) => {
        if (!authSession) {
            await use(undefined);
            return;
        }
        const state: BrowserContextOptions['storageState'] = {
            cookies: [],
            origins: [{
                origin: new URL(baseURL!).origin,
                localStorage: [
                    {name: 'booknest.token', value: authSession.token},
                    {name: 'booknest.user', value: authSession.userJson},
                ],
            }],
        };
        await use(state);
    },
});

export {expect};