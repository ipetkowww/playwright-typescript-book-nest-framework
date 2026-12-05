import {test, expect} from '../../src/fixtures/api-fixture';
import {SearchPage} from "../../src/ui/paje-objects/search-page";
import {BookDataResponse} from "../../src/data/book-data";
import {GenreBookEnum} from "../../src/data/enums/genre-book-enum"
import {BookCardComponent} from "../../src/ui/components/book-card-component";

for (const genre of Object.values(GenreBookEnum)) {
    test(`B2 Filtering by genre shows only books of genre: ${genre}`, {tag: '@ui'},
        async ({booksApiClient, page}) => {
            const expectedBooks: BookDataResponse[] = await (await booksApiClient.getBooksByGenre(genre)).json();

            const searchPage = new SearchPage(page);
            await searchPage.open();
            await searchPage.filterBooksByGenre(genre);

            await expect(page.getByTestId("book-card")).toHaveCount(expectedBooks.length);

            const foundBooks: BookCardComponent[] = await searchPage.bookCards();
            for (const [i, expected] of expectedBooks.entries()) {
                await expect(foundBooks[i]!.bookTitleLink).toHaveText(expected.title);
                await expect(foundBooks[i]!.genreBadge).toHaveText(expected.genre);
            }
        });
}