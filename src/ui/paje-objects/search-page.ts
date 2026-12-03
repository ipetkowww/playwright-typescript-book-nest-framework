import {Locator, Page} from "@playwright/test";
import {GenreBookEnum} from "../../data/enums/genre-book-enum";
import {BookCardComponent} from "../components/book-card-component"

class SearchPage {

    public get currentUserField(): Locator {
        return this.page.getByTestId("current-user");
    }

    public get logOutButton(): Locator {
        return this.page.locator("#logout");
    }

    public get genreDropdown(): Locator {
        return this.page.locator("select[name='genre']");
    }

    public async bookCards(): Promise<BookCardComponent[]> {
        const cards = await this.page.getByTestId("book-card").all();
        return cards.map((card) => new BookCardComponent(card));
    }



    constructor(private readonly page: Page) {
    }

    public async open() {
        await this.page.goto("http://localhost:3003/")
    }

    public async filterBooksByGenre(genre: GenreBookEnum): Promise<void> {
        await this.genreDropdown.selectOption(genre);
    }
}

export default SearchPage