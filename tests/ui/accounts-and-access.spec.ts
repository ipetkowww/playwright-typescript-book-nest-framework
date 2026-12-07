import {test, expect} from "../../src/fixtures/test-fixtures"
import {LoginPage} from "../../src/ui/page-objects/login-page";
import {buildRegisterData, RegisterData} from "../../src/data/register-data";
import {SearchPage} from "../../src/ui/page-objects/search-page";
import {invalidRegisterData} from "../../src/data/test-data/test-data";

test('A1 A new visitor can create an account and then log in with it.', {tag: '@ui'},
    async ({registerPage}) => {
        const newAccountData: RegisterData = buildRegisterData();

        await registerPage.open();
        const loginPage: LoginPage = await registerPage.createAccount(newAccountData);

        await expect(loginPage.accountCreatedSuccessMessage).toBeVisible();
        await expect(loginPage.accountCreatedSuccessMessage).toHaveText("Account created. You can log in now.")

        const searchPage: SearchPage = await loginPage.login(newAccountData.email, newAccountData.password);
        await expect(searchPage.currentUserField).toBeVisible();
        await expect(searchPage.currentUserField).toHaveText(`Hello, ${newAccountData.name}`);
        await expect(searchPage.logOutButton).toBeVisible();
    })

for (const {title, data, errorMessage} of invalidRegisterData) {
    test(`A2 Registration rejects invalid input (name, email, password rules), and the user sees why. => ${title}`, {tag: '@ui'},
        async ({registerPage}) => {
            await registerPage.open();
            await registerPage.fillFullName(data.name);
            await registerPage.fillEmail(data.email);
            await registerPage.fillPassword(data.password);
            await registerPage.clickRegisterButton();

            await expect(registerPage.registerErrorMessage).toBeVisible();
            await expect(registerPage.registerErrorMessage).toHaveText(errorMessage);
        })
}

test('A3 An email address that is already registered cannot be used again.', {tag: '@ui'},
    async ({registeredUser, registerPage}) => {
        const registerData: RegisterData = buildRegisterData({email: registeredUser.email});

        await registerPage.open();
        await registerPage.createAccount(registerData);

        await expect(registerPage.registerErrorMessage).toBeVisible();
        await expect(registerPage.registerErrorMessage).toHaveText("Email is already registered");
    })












