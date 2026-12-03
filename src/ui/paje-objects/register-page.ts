import {Locator, Page} from "@playwright/test";
import {AccountData} from "../../data/account-data";
import {LoginPage} from "./login-page";

export class RegisterPage {

    public fullNameField(): Locator {
        return this.page.getByRole('textbox', {name: 'Full name'});
    }

    public emailField(): Locator {
        return this.page.getByRole('textbox', {name: 'Email'});
    }

    public passwordField(): Locator {
        return this.page.getByRole('textbox', {name: 'Password'});
    }

    public get registerButton(): Locator {
        return this.page.getByRole('button', {name: 'Register'});
    }


    constructor(private readonly page: Page) {
    }

    public async open(): Promise<void> {
        await this.page.goto("http://localhost:3003/register");
    }

    public async fillFullName(fullName: string): Promise<void> {
        await this.fullNameField().fill(fullName)
    }

    public async fillEmail(email: string): Promise<void> {
        await this.emailField().fill(email)
    }

    public async fillPassword(email: string): Promise<void> {
        await this.passwordField().fill(email)
    }

    public async clickRegisterButton(): Promise<void> {
        await this.registerButton.click()
    }

    public async createAccount(createAccountData: AccountData): Promise<LoginPage> {
        await this.fillFullName(createAccountData.fullName);
        await this.fillEmail(createAccountData.email);
        await this.fillPassword(createAccountData.password);
        await this.clickRegisterButton();
        return new LoginPage(this.page);
    }
}