export interface AddToCartResponse {
    items: Item[]
    itemCount: number
    subtotal: number
    discountPercent: number
    discount: number
    shipping: number
    total: number
}

export interface Item {
    bookId: number
    title: string
    quantity: number
    price: number
    lineTotal: number
}