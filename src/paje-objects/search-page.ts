import {Locator, Page} from "@playwright/test";

export class SearchPage {

    public get currentUserField(): Locator {
        return this.page.getByTestId("current-user");
    }

    public get logOutButton(): Locator {
        return this.page.locator("#logout");
    }


    constructor(private readonly page: Page) {
    }
}