import {APIRequestContext, APIResponse} from "@playwright/test";
import {AddToCartResponse} from "../data/add-to-cart-response";

export class CartApiClient {

    constructor(private readonly request: APIRequestContext) {
    }

    public async addToCart(bookId: number, quantity: number): Promise<APIResponse<AddToCartResponse>> {
        return await this.request.post("/api/cart/items", {data: {bookId: bookId, quantity: quantity}});
    }
}