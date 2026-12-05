import {test, expect} from '../../src/fixtures/api-fixture';
import {buildRegisterData, RegisterData, RegisterResponse} from "../../src/data/register-data";
import {APIResponse} from "@playwright/test";
import {StatusCodes} from "http-status-codes";

test.describe('Auth API: ', {tag: "@auth-api"}, (): void => {

    test.describe("unauthenticated", () => {
        test("registers new user", {tag: '@api'}, async ({authApiClient}) => {
            const payload: RegisterData = buildRegisterData();

            const registerApiResponse: APIResponse<RegisterResponse> = await authApiClient.register(payload);
            expect(registerApiResponse.status()).toEqual(StatusCodes.CREATED);

            const registerDataResponse: RegisterResponse = await registerApiResponse.json();
            const {password, ...expected} = payload;

            expect(registerDataResponse).toMatchObject({
                ...expected,
                email: expected.email.toLowerCase(),
                id: expect.any(Number),
                role: 'customer',
            });

            expect(registerDataResponse).not.toHaveProperty('password');
        });

        test("cannot register user with name shorter than 2 characters", {tag: '@api'}, async ({authApiClient}) => {
            const payload: RegisterData = buildRegisterData({name: "i"});

            const registerApiResponse: APIResponse<RegisterResponse> = await authApiClient.register(payload);
            expect(registerApiResponse.status()).toEqual(StatusCodes.BAD_REQUEST);

            expect(await registerApiResponse.json()).toEqual({
                error: "Name must be at least 2 characters"
            })
        });
    });

    test.describe("authenticated", () => {
        test.use({authenticated: true});

        test("error returned when try to register with already existing email", {tag: '@api'},
            async ({authApiClient, authSession}) => {
                const payload: RegisterData = buildRegisterData({email: authSession?.user.email});
                const registerApiResponse: APIResponse<RegisterResponse> = await authApiClient.register(payload);

                expect(registerApiResponse.status()).toEqual(StatusCodes.CONFLICT);
                expect(await registerApiResponse.json()).toEqual({
                    error: 'Email is already registered',
                });
            })
    });
});