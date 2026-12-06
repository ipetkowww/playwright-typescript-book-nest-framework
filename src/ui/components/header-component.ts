import {Locator, Page} from "@playwright/test";
import {CartPage} from "../page-objects/cart-page"

export class HeaderComponent {

    public get cartLink(): Locator {
        return this.page.getByRole('link', { name: 'Cart' });
    }

    public get cartCountSpan(): Locator {
        return this.page.getByTestId("cart-count");
    }

    constructor(private readonly page: Page) {
    }

    public async clickCart(): Promise<CartPage> {
        await this.cartLink.click();
        return new CartPage(this.page);
    }
}