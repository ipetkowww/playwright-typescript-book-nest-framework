import {Locator, Page} from "@playwright/test";
import {SearchPage} from "./search-page"

export class LoginPage {

    public readonly emailField: Locator;
    public readonly passwordField: Locator;
    public readonly accountCreatedSuccessMessage: Locator;
    public readonly loginButton: Locator;

    constructor(private readonly page: Page) {
        this.emailField = page.getByRole("textbox", {name: "Email"});
        this.passwordField = page.getByRole("textbox", {name: "Password"});
        this.accountCreatedSuccessMessage = page.locator(".success");
        this.loginButton = page.getByRole("button", {name: "Log in"});
    }

    public async open(): Promise<this> {
        await this.page.goto("/login");
        return this;
    }

    public async fillEmail(email: string): Promise<void> {
        await this.emailField.fill(email);
    }

    public async fillPassword(password: string): Promise<void> {
        await this.passwordField.fill(password);
    }

    public async clickLoginButton(): Promise<void> {
        await this.loginButton.click();
    }

    /**
     * Logs in through the UI: fills the credentials and submits the form.
     * @param email Account email.
     * @param password Account password.
     * @returns The {@link SearchPage} shown after a successful login.
     */
    public async login(email: string, password: string): Promise<SearchPage> {
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.clickLoginButton();
        return new SearchPage(this.page);
    }
}