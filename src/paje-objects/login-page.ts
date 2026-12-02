import {Locator, Page} from "@playwright/test";
import {SearchPage} from "./search-page"

export class LoginPage {

    public get emailField(): Locator {
        return this.page.getByRole("textbox", {name: "Email"});
    }

    public get passwordField(): Locator {
        return this.page.getByRole("textbox", {name: "Password"});
    }

    public get accountCreatedSuccessMessage(): Locator {
        return this.page.locator(".success");
    }

    public get loginButton(): Locator {
        return this.page.getByRole("button", {name: "Log in"});
    }

    constructor(private readonly page: Page) {
    }

    public async open(): Promise<this> {
        await this.page.goto("/login");
        return this;
    }

    public async fillEmail(email: string): Promise<void> {
        await this.emailField.fill(email);
    }

    public async fillPassword(email: string): Promise<void> {
        await this.passwordField.fill(email);
    }

    public async clickLoginButton(): Promise<void> {
        await this.loginButton.click();
    }

    async login(email: string, password: string): Promise<SearchPage> {
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.clickLoginButton();
        return new SearchPage(this.page);
    }
}