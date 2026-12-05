import {test, expect} from '../../src/fixtures/api-fixture';
import {RegisterPage} from "../../src/ui/paje-objects/register-page"
import {LoginPage} from "../../src/ui/paje-objects/login-page";
import {RegisterData, buildRegisterData} from "../../src/data/register-data";
import {SearchPage} from "../../src/ui/paje-objects/search-page";

test('A1 A new visitor can create an account and then log in with it.', {tag: '@ui'},
    async ({page}) => {
        const newAccountData: RegisterData = buildRegisterData();

        let registerPage: RegisterPage = new RegisterPage(page);
        await registerPage.open();
        const loginPage: LoginPage = await registerPage.createAccount(newAccountData);

        await expect(loginPage.accountCreatedSuccessMessage).toBeVisible();
        await expect(loginPage.accountCreatedSuccessMessage).toHaveText("Account created. You can log in now.")

        const searchPage: SearchPage = await loginPage.login(newAccountData.email, newAccountData.password);
        await expect(searchPage.currentUserField).toBeVisible();
        await expect(searchPage.currentUserField).toHaveText(`Hello, ${newAccountData.name}`);
        await expect(searchPage.logOutButton).toBeVisible();
    })