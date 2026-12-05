import {test, expect} from '../../src/fixtures/api-fixture';
import {SearchPage} from "../../src/ui/paje-objects/search-page";

test.use({authenticated: true});

test('C1 A customer can add books to the cart, and the cart badge shows the correct number of items.', {tag: '@ui'},
    async ({page}) => {
        const expectedBookTitle: string = "Clean TypeScript";
        const expectedCountOfAddedBooks: number = 1;

        const searchPage = new SearchPage(page);
        await searchPage.open();

        await searchPage.addBookToCart(expectedBookTitle);

        await expect(searchPage.bookAddedToCartSuccessMessage).toBeVisible();
        await expect(searchPage.bookAddedToCartSuccessMessage).toHaveText(`"${expectedBookTitle}" was added to your cart`)
        await expect(searchPage.headerComponent.cartCountSpan).toHaveText(expectedCountOfAddedBooks.toString());
    }
);
