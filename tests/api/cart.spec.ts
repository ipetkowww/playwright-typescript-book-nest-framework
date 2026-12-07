import {expect, test, testAuth} from '../../src/fixtures/test-fixtures';
import {APIResponse} from "@playwright/test";
import {StatusCodes} from "http-status-codes";
import {BookDataResponse} from "../../src/data/book-data";
import {AddToCartResponse, Item} from "../../src/data/add-to-cart-response";
import {unauthorizedScenarios} from "../../src/data/test-data/test-data"
import {getRandomInRange} from "../../utils/utils";

test.describe('Cart API: ', {tag: "@cart-api"}, (): void => {
    for (const {name, token} of unauthorizedScenarios) {
        test.describe(`Unauthorized (${name})`, (): void => {
            test.use({tokenOverride: token});

            test(`Error returned when add to cart ${name}`, {tag: '@api'},
                async ({booksApi, cartApi}) => {
                    const [book]: BookDataResponse[] = await booksApi.getRandomBooks();

                    const response: APIResponse<AddToCartResponse> = await cartApi.addToCart(book!.id, 1);

                    expect(response.status()).toEqual(StatusCodes.UNAUTHORIZED);
                    expect(await response.json()).toEqual({error: "Authentication required"});
                });
        });
    }

    test.describe("Authorized", (): void => {
        testAuth.only("Can add items to cart", async ({booksApi, cartApi}): Promise<void> => {
            const books: BookDataResponse[] = (await booksApi.getRandomBooks(2))!;

            const expectedItems: Item[] = [];
            let response!: APIResponse<AddToCartResponse>;

            for (const book of books) {
                const randomQuantity: number = getRandomInRange(book.stock);
                response = await cartApi.addToCart(book.id, randomQuantity);
                expect(response.status()).toEqual(StatusCodes.CREATED);

                expectedItems.push({
                    bookId: book.id,
                    title: book.title,
                    quantity: randomQuantity,
                    price: book.price,
                    lineTotal: randomQuantity * book.price,
                });
            }

            const cartItems: Item[] = (await response.json()).items;
            expect(cartItems).toHaveLength(expectedItems.length);

            for (const expected of expectedItems) {
                const actual: Item = cartItems.find(item => item.bookId === expected.bookId)!;
                expect(actual, `Item with bookId ${expected.bookId} not found in cart`).toBeDefined();
                expect(actual).toEqual(expected);
            }
        })
    })
});