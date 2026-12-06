import {Locator, Page} from "@playwright/test";
import {RegisterData} from "../../data/register-data";
import {LoginPage} from "./login-page";

export class RegisterPage {

    public readonly fullNameField: Locator;
    public readonly emailField: Locator;
    public readonly passwordField: Locator;
    public readonly registerButton: Locator;
    public readonly registerErrorMessage: Locator;

    constructor(private readonly page: Page) {
        this.fullNameField = page.getByRole("textbox", {name: "Full name"});
        this.emailField = page.getByRole("textbox", {name: "Email"});
        this.passwordField = page.getByRole("textbox", {name: "Password"});
        this.registerButton = page.getByRole("button", {name: "Register"});
        this.registerErrorMessage = page.locator(".error");
    }

    public async open(): Promise<this> {
        await this.page.goto("/register");
        return this;
    }

    public async fillFullName(fullName: string): Promise<void> {
        await this.fullNameField.fill(fullName);
    }

    public async fillEmail(email: string): Promise<void> {
        await this.emailField.fill(email);
    }

    public async fillPassword(password: string): Promise<void> {
        await this.passwordField.fill(password);
    }

    /** Clicks the "Register" button. */
    public async clickRegisterButton(): Promise<void> {
        await this.registerButton.click();
    }

    /**
     * Registers a new account through the UI: fills the form and submits it.
     * @param createAccountData Name, email and password of the new account.
     * @returns The {@link LoginPage}, which the app shows after a successful registration.
     */
    public async createAccount(createAccountData: RegisterData): Promise<LoginPage> {
        await this.fillFullName(createAccountData.name);
        await this.fillEmail(createAccountData.email);
        await this.fillPassword(createAccountData.password);
        await this.clickRegisterButton();
        return new LoginPage(this.page);
    }
}