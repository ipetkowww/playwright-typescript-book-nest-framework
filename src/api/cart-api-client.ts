import {APIRequestContext, APIResponse} from "@playwright/test";
import {AddToCartResponse} from "../data/add-to-cart-response";

export class CartApiClient {

    constructor(private readonly request: APIRequestContext) {
    }

    /**
     * Adds a book to the cart.
     *
     * Sends `POST /api/cart/items` with `{bookId, quantity}` as the JSON body.
     *
     * @param bookId Identifier of the book to add.
     * @param quantity Number of copies to add.
     * @returns The raw API response, typed as `AddToCartResponse`.
     */
    public async addToCart(bookId: number, quantity: number): Promise<APIResponse<AddToCartResponse>> {
        return await this.request.post("/api/cart/items", {data: {bookId: bookId, quantity: quantity}});
    }

    /**
     * Get cart state.
     *
     * Sends `GET /api/cart`
     *
     * @returns The raw API response, typed as `AddToCartResponse`.
     */
    public async getCart(): Promise<APIResponse<AddToCartResponse>> {
        return await this.request.get("/api/cart");
    }

    /**
     * Delete added item from the cart.
     *
     * Sends `DELETE /api/cart/items/:bookId`
     *
     * @param bookId Identifier of the book to add.
     * @returns The raw API response, typed as `AddToCartResponse`.
     */
    public async deleteItem(bookId: number): Promise<APIResponse<AddToCartResponse>> {
        return await this.request.delete(`/api/cart/items/${bookId}`);
    }
}