import {Locator, Page} from "@playwright/test";
import {CheckoutPage} from "./checkout-page"

export class CartPage {

    public readonly proceedToCheckoutButton: Locator;

    constructor(private readonly page: Page) {
        this.proceedToCheckoutButton = page.getByRole("link", {name: "Proceed to checkout"})
    }

    public async proceedToCheckout(): Promise<CheckoutPage> {
        await this.proceedToCheckoutButton.click()
        return new CheckoutPage(this.page)
    }
}