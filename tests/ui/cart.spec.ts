import {testAuth, expect} from '../../src/fixtures/test-fixtures';
import {BookDataResponse} from "../../src/data/book-data";

testAuth('C1 A customer can add books to the cart, and the cart badge shows the correct number of items.', {tag: '@ui'},
    async ({booksApi, searchPage}) => {
        const randomBooks: BookDataResponse[] = await booksApi.getRandomBooks(3);
        const bookTitles: string[] = randomBooks.map(book => book.title);

        await searchPage.open();
        await searchPage.addBooksToCart(bookTitles);

        await expect(searchPage.headerComponent.cartCountSpan).toHaveText(bookTitles.length.toString())
    }
);
