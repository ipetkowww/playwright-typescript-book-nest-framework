import {APIRequestContext, APIResponse, expect, test as base} from '@playwright/test';
import {AuthApiClient} from "../api/auth-api-client";
import {BooksApiClient} from '../api/books-api-client';
import {OrdersApiClient} from '../api/orders-api-client';
import {CartApiClient} from '../api/cart-api-client';
import {buildRegisterData, RegisterData, RegisterResponse} from "../data/register-data";
import {StatusCodes} from "http-status-codes";
import {LoginResponseData} from "../data/login-response-data";
import {OrderResponse} from "../data/orders-data";
import {BookDataResponse} from "../data/book-data";
import {AddToCartResponse, Item} from "../data/add-to-cart-response";
import {buildShippingDetailsData} from "../data/shipping-details-data";

type ApiFixtures = {
    authRequest: APIRequestContext;
    authApi: AuthApiClient;
    booksApi: BooksApiClient;
    ordersApi: OrdersApiClient;
    cartApi: CartApiClient;
    registerData: RegisterData;
    registeredUser: RegisterResponse;
    loggedUser: LoginResponseData;
    placedOrderOneItem: OrderResponse;
}

type ApiOptions = {
    // string    = specified token (invalid, expired, etc.)
    // null      = no Authorization header
    // undefined = real token from loggedUser
    tokenOverride: string | null | undefined;
}

export const test = base.extend<ApiFixtures & ApiOptions>({
    tokenOverride: [undefined, {option: true}],

    authRequest: async ({playwright, loggedUser, tokenOverride}, use) => {
        const token = tokenOverride === undefined ? loggedUser.token : tokenOverride;

        const context: APIRequestContext = await playwright.request.newContext({
            extraHTTPHeaders: token ? {Authorization: `Bearer ${token}`} : {},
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

    cartApi: async ({authRequest, tokenOverride}, use) => {
        const cartApi: CartApiClient = new CartApiClient(authRequest)

        await use(cartApi);

        if (tokenOverride !== undefined) {
            return;
        }

        let response: APIResponse<AddToCartResponse> = await cartApi.getCart();
        expect(response.status(), "Clear data: cart state cannot be retrieved.").toEqual(StatusCodes.OK);
        let addedItems: Item[] = (await response.json()).items;

        for (const item of addedItems) {
            await cartApi.deleteItem(item.bookId);
        }

        addedItems = (await (await cartApi.getCart()).json()).items;
        expect(addedItems).toHaveLength(0);
    },

    registerData: async ({}, use) => {
        await use(buildRegisterData());
    },

    registeredUser: async ({authApi, registerData}, use) => {
        const response: APIResponse<RegisterResponse> = await authApi.register(registerData);
        expect(response.status(), "Setup failed: user registration not completed through API.").toEqual(StatusCodes.CREATED);
        await use(await response.json());
    },

    loggedUser: async ({authApi, registeredUser, registerData}, use) => {
        const response: APIResponse<LoginResponseData> = await authApi.login(registeredUser.email, registerData.password);
        expect(response.status(), "Setup failed: user login not completed through API.").toEqual(StatusCodes.OK);
        const loginData: LoginResponseData = await response.json();
        await use(loginData);
    },

    placedOrderOneItem: async ({booksApi, cartApi, ordersApi}, use) => {
        const bookData: BookDataResponse = (await booksApi.getRandomBooks())[0]!;
        const bookQuantity: number = 1;
        const addToCartAPIResponse: APIResponse<AddToCartResponse> = await cartApi.addToCart(bookData.id, bookQuantity);
        expect(addToCartAPIResponse.status(),
            "Setup failed: item not added to cart through API.").toEqual(StatusCodes.CREATED);
        const addToCartResponse: AddToCartResponse = await addToCartAPIResponse.json();

        const orderResponseAPIResponse: APIResponse<OrderResponse> =
            await ordersApi.createOrder(addToCartResponse, buildShippingDetailsData());
        expect(orderResponseAPIResponse.status(),
            "Setup failed: order not placed through API.").toEqual(StatusCodes.CREATED);

        await use(await orderResponseAPIResponse.json());
    }
})