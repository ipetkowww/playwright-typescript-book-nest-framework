import {APIRequestContext, APIResponse, expect, test as base} from '@playwright/test';
import {AuthApiClient} from "../api/auth-api-client";
import {BooksApiClient} from '../api/books-api-client';
import {OrdersApiClient} from '../api/orders-api-client';
import {buildRegisterData, RegisterData, RegisterResponse} from "../data/register-data";
import {StatusCodes} from "http-status-codes";
import {LoginResponseData} from "../data/login-response-data";

type ApiFixtures = {
    authRequest: APIRequestContext;
    authApi: AuthApiClient;
    booksApi: BooksApiClient;
    ordersApi: OrdersApiClient;
    registerData: RegisterData;
    registeredUser: RegisterResponse;
    loggedUser: LoginResponseData;
}

export const test = base.extend<ApiFixtures>({
    authRequest: async ({playwright, loggedUser}, use) => {
        const context: APIRequestContext = await playwright.request.newContext({
            extraHTTPHeaders: {
                Authorization: `Bearer ${loggedUser.token}`,
            },
        });
        await use(context);
        await context.dispose();
    },

    authApi: async ({request}, use) => {
        await use(new AuthApiClient(request));
    },

    booksApi: async ({request}, use) => {
        await use(new BooksApiClient(request));
    },

    ordersApi: async ({authRequest}, use) => {
        await use(new OrdersApiClient(authRequest));
    },

    registerData: async ({}, use) => {
        await use(buildRegisterData());
    },

    registeredUser: async ({authApi, registerData}, use) => {
        const response: APIResponse<RegisterResponse> = await authApi.register(registerData);
        expect(response.status(), "Setup failed: user registration not completed.").toEqual(StatusCodes.CREATED);
        await use(await response.json());
    },

    loggedUser: async ({authApi, registerData}, use) => {
        const response: APIResponse<LoginResponseData> = await authApi.login(registerData.email, registerData.password);
        expect(response.status(), "Setup failed: user login not completed.").toEqual(StatusCodes.OK);
        const loginData: LoginResponseData = await response.json();
        await use(loginData);
    }
})