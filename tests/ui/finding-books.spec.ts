import {expect, test} from '../../src/fixtures/test-fixtures';
import {BookDataResponse} from "../../src/data/book-data";
import {GenreBookEnum} from "../../src/data/enums/genre-book-enum"
import {BookCardComponent} from "../../src/ui/components/book-card-component";

test("B1 Searching by part of a title or an author shows only matching books.", {tag: "@ui"},
    async ({booksApi, searchPage}) => {
        const booksData: BookDataResponse[] = await (await booksApi.getBooksByTitleOrAuthor("TypeScript")).json();
        await searchPage.open();
        const bookCards: BookCardComponent[] = await searchPage.searchBook("TypeScript");

        expect(bookCards).toHaveLength(booksData.length);

        for (let i = 0; i < bookCards.length; i++) {
            const bookCard: BookCardComponent = bookCards[i]!;
            const bookData: BookDataResponse = booksData[i]!;

            await expect(bookCard.bookTitleLink).toHaveText(bookData.title);
            await expect(bookCard.genreBadge).toHaveText(bookData.genre);
        }
    });


for (const genre of Object.values(GenreBookEnum)) {
    test(`B2 Filtering by genre shows only books of genre: ${genre}`, {tag: '@ui'},
        async ({booksApi, searchPage}) => {
            const expectedBooks: BookDataResponse[] = await (await booksApi.getBooksByGenre(genre)).json();
            await searchPage.open();
            const foundBooks: BookCardComponent[] = await searchPage.filterBooksByGenre(genre);

            expect(foundBooks).toHaveLength(expectedBooks.length);

            for (const [i, expected] of expectedBooks.entries()) {
                await expect(foundBooks[i]!.bookTitleLink).toHaveText(expected.title);
                await expect(foundBooks[i]!.genreBadge).toHaveText(expected.genre);
            }
        });
}