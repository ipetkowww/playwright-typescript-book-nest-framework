import {APIRequestContext, APIResponse} from "@playwright/test";
import {OrderResponse} from "../data/orders-data";
import {AddToCartResponse} from "../data/add-to-cart-response";
import {ShippingDetailsData} from "../data/shipping-details-data";

export class OrdersApiClient {

    constructor(private readonly request: APIRequestContext) {
    }

    /**
     * Gets all orders of the currently authenticated user.
     * @returns The raw API response. The status is not asserted, so negative cases can be tested.
     */
    public async getAllOrders(): Promise<APIResponse<OrderResponse[]>> {
        return await this.request.get("/api/orders");
    }

    /**
     * Gets the most recent order, which is assumed to be the first item returned by `getAllOrders()`.
     * The response status is not asserted: a non-JSON or error response will fail while parsing.
     *
     * @returns The first order from the list.
     * @throws {Error} If the user has no orders ("Order not found.").
     */
    public async getLatestOrder(): Promise<OrderResponse> {
        const orderResponses: OrderResponse[] = await (await this.getAllOrders()).json();
        const order: OrderResponse | undefined = orderResponses[0];
        if (!order) {
            throw new Error("Order not found.");
        }
        return order;
    }

    public async createOrder(addToCartResponse: AddToCartResponse, shippingDetailsData: ShippingDetailsData)
        : Promise<APIResponse<OrderResponse>> {
        return await this.request.post("/api/orders", {data: {addToCartResponse, shipping: shippingDetailsData}});
    }
}