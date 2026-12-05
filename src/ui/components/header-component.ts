import {Locator, Page} from "@playwright/test";

export class HeaderComponent {

    public get cartCountSpan(): Locator {
        return this.page.getByTestId("cart-count");
    }

    constructor(private readonly page: Page) {
    }
}