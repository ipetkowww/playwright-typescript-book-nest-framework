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

export interface Item {
    bookId: number
    title: string
    quantity: number
    price: number
    lineTotal: number
}

export type OrderPageItem = Omit<Item, "bookId">;