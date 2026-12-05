import {test, expect} from '../../src/fixtures/api-fixture';
import {buildRegisterData, RegisterData} from "../../src/data/register-data";
//
// // test.describe('Auth API: ', (): void => {
    test("can create a user",  {tag: '@api'}, async ({authApiClient}) => {
        const payload: RegisterData = buildRegisterData();

        const registerApiResponse = await authApiClient.register(payload);
        expect(registerApiResponse.ok()).toBeTruthy();
        expect(registerApiResponse.status()).toEqual(201);

        const registerData: RegisterData = await registerApiResponse.json();

        console.log(registerData);

    })
//
//
// // })