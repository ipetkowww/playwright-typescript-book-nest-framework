import {Locator, Page} from "@playwright/test";
import {ShippingDetailsData} from "../../data/shipping-details-data"
import {OrdersPage} from "./orders-page"

export class CheckoutPage {

    public readonly fullNameField: Locator;
    public readonly addressField: Locator;
    public readonly cityField: Locator;
    public readonly postcodeField: Locator;
    public readonly promoCodeField: Locator;
    public readonly placeOrderButton: Locator;

    constructor(private readonly page: Page) {
        this.fullNameField = page.locator("input[name='fullName']");
        this.addressField = page.locator("input[name='address']");
        this.cityField = page.locator("input[name='city']");
        this.postcodeField = page.locator("input[name='postcode']");
        this.promoCodeField = page.locator("input[name='promo']");
        this.placeOrderButton = page.getByRole("button", {name: "Place order"});
    }

    public async fillFullName(name: string): Promise<void> {
        await this.fullNameField.fill(name);
    }

    public async fillAddress(address: string): Promise<void> {
        await this.addressField.fill(address);
    }

    public async fillCity(city: string): Promise<void> {
        await this.cityField.fill(city);
    }

    public async fillPostcode(postcode: string): Promise<void> {
        await this.postcodeField.fill(postcode);
    }

    public async fillPromoCode(promoCode: string): Promise<void> {
        await this.promoCodeField.fill(promoCode);
    }

    public async clickPlaceOrderButton(): Promise<void> {
        await this.placeOrderButton.click();
    }

    /**
     * Fills the shipping form: name, address, city and postcode.
     * The promo code is not part of the shipping details; use {@link fillPromoCode} for it.
     * @param shippingDetails Values to enter into the form.
     */
    public async fillShippingDetails(shippingDetails: ShippingDetailsData): Promise<void> {
        await this.fillFullName(shippingDetails.name);
        await this.fillAddress(shippingDetails.address);
        await this.fillCity(shippingDetails.city);
        await this.fillPostcode(shippingDetails.postcode);
    }

    /**
     * Completes checkout: fills the shipping details, optionally applies a promo code, and submits the order.
     * @param shippingDetails Values to enter into the shipping form.
     * @param promoCode Optional promo code. Skipped when omitted or empty.
     * @returns The {@link OrdersPage} shown after the order is placed.
     */
    public async placeOrder(shippingDetails: ShippingDetailsData, promoCode?: string): Promise<OrdersPage> {
        await this.fillShippingDetails(shippingDetails);
        if (promoCode) {
            await this.fillPromoCode(promoCode);
        }
        await this.clickPlaceOrderButton();
        return new OrdersPage(this.page);
    }
}