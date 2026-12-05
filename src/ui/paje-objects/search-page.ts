import {Locator, Page} from "@playwright/test";
import {GenreBookEnum} from "../../data/enums/genre-book-enum";
import {BookCardComponent} from "../components/book-card-component"
import {HeaderComponent} from "../components/header-component"

export class SearchPage {

    public get headerComponent(): HeaderComponent {
        return new HeaderComponent(this.page);
    }

    public get currentUserField(): Locator {
        return this.page.getByTestId("current-user");
    }

    public get logOutButton(): Locator {
        return this.page.locator("#logout");
    }

    public get genreDropdown(): Locator {
        return this.page.locator("select[name='genre']");
    }

    public addToCartButtonForBook(bookTitle: string): Locator {
        return this.page.getByRole('button', { name: `Add ${bookTitle} to cart` });
    }

    public async bookCards(): Promise<BookCardComponent[]> {
        const cards = await this.page.getByTestId("book-card").all();
        return cards.map((card) => new BookCardComponent(card));
    }

    public get bookAddedToCartSuccessMessage(): Locator {
        return this.page.locator(".success");
    }



    constructor(private readonly page: Page) {
    }

    public async open() {
        await this.page.goto("http://localhost:3003/")
    }

    public async filterBooksByGenre(genre: GenreBookEnum): Promise<void> {
        await this.genreDropdown.selectOption(genre);
    }

    public async addBookToCart(bookTitle: string): Promise<void> {
        await this.addToCartButtonForBook(bookTitle).click();
    }
}