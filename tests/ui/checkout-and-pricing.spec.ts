import {testAuth, expect} from "../../src/fixtures/test-fixtures";
import {BookDataResponse} from "../../src/data/book-data";
import {CartPage} from "../../src/ui/page-objects/cart-page";
import {CheckoutPage} from "../../src/ui/page-objects/checkout-page";
import {buildShippingDetailsData} from "../../src/data/shipping-details-data";
import {OrderPage} from "../../src/ui/page-objects/order-page";
import {OrderPageItem} from "../../src/data/orders-data";
import {Item} from "../../src/data/add-to-cart-response";

testAuth("D1 A customer can buy books end to end and gets an order confirmation with the right items and total.", {tag: "@ui"},
    async ({booksApi, searchPage, ordersApi}) => {
        const randomBooks: BookDataResponse[] = await booksApi.getRandomBooks(2);
        const bookTitles: string[] = randomBooks.map(book => book.title);

        await searchPage.open();
        await searchPage.addBooksToCart(bookTitles);

        const cartPage: CartPage = await searchPage.headerComponent.clickCart();
        const checkoutPage: CheckoutPage = await cartPage.proceedToCheckout();

        const ordersPage: OrderPage = await checkoutPage.placeOrder(buildShippingDetailsData());
        await expect(ordersPage.successPlaceOrderMessage).toBeVisible();
        await expect(ordersPage.successPlaceOrderMessage).toHaveText("Thank you! Your order has been placed.");

        const actualOrderItems: OrderPageItem[] = await ordersPage.getOrderItems();
        const expectedOrderItems: Item[] = (await ordersApi.getLatestOrder()).items;

        expect(actualOrderItems).toHaveLength(expectedOrderItems.length);

        const expectedOrderItemsNoBookId: OrderPageItem[] = expectedOrderItems.map(({bookId, ...rest}) => rest);
        expect(actualOrderItems).toEqual(expectedOrderItemsNoBookId);
    }
)
