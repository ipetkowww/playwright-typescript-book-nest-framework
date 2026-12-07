import {Item} from "./add-to-cart-response"

export interface OrderResponse {
    id: number
    userId: number
    status: string
    createdAt: string
    shippingAddress: ShippingAddress
    promoCode: string | null
    items: Item[]
    subtotal: number
    discountPercent: number
    discount: number
    shipping: number
    total: number
}

export interface ShippingAddress {
    fullName: string
    address: string
    city: string
    postcode: string
}

export type OrderPageItem = Omit<Item, "bookId">;

export interface OrderRowData {
    orderId: string;
    date: string;
    items: string;
    total: string;
    status: string;
}