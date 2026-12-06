import {expect, Locator, Page} from "@playwright/test";
import {GenreBookEnum} from "../../data/enums/genre-book-enum";
import {BookCardComponent} from "../components/book-card-component"
import {HeaderComponent} from "../components/header-component"

export class SearchPage {

    public readonly headerComponent: HeaderComponent;
    public readonly currentUserField: Locator;
    public readonly logOutButton: Locator;
    public readonly genreDropdown: Locator;
    public readonly searchField: Locator;
    public readonly searchButton: Locator;
    public readonly bookAddedToCartSuccessMessage: Locator;

    constructor(private readonly page: Page) {
        this.headerComponent = new HeaderComponent(page);
        this.currentUserField = page.getByTestId("current-user");
        this.logOutButton = page.locator("#logout");
        this.genreDropdown = page.locator("select[name='genre']");
        this.searchField = page.locator("input[name='search']");
        this.searchButton = page.getByRole("button", {name: "Search"});
        this.bookAddedToCartSuccessMessage = page.locator(".success");
    }

    /**
     * Returns the "Add to cart" button of a single book.
     * @param bookTitle Book title as displayed on the card.
     */
    public addToCartButtonForBook(bookTitle: string): Locator {
        return this.page.getByRole("button", {name: `Add ${bookTitle} to cart`});
    }

    /**
     * Returns all book cards currently displayed, wrapped as components.
     * Does not auto-wait: it returns whatever is in the DOM at the moment of the call.
     * @returns One {@link BookCardComponent} per card, in the order shown on the page.
     */
    public async bookCards(): Promise<BookCardComponent[]> {
        const cards: Locator[] = await this.page.getByTestId("book-card").all();
        return cards.map((card) => new BookCardComponent(card));
    }

    /**
     * Navigates to the catalog page.
     * Uses a relative URL, so the base URL comes from the Playwright config (`baseURL`).
     * @returns This page object, so calls can be chained.
     */
    public async open(): Promise<this> {
        await this.page.goto("/");
        return this;
    }

    /**
     * Filters the catalog by genre using the dropdown.
     * @param genre Genre to select.
     * @returns The book cards displayed right after selecting the genre.
     */
    public async filterBooksByGenre(genre: GenreBookEnum): Promise<BookCardComponent[]> {
        await this.genreDropdown.selectOption(genre);
        return this.bookCards();
    }

    /**
     * Adds a single book to the cart and verifies the confirmation message.
     * @param bookTitle Book title as displayed on the card.
     * @throws If the message is not shown or does not match `"<title>" was added to your cart`.
     */
    public async addBookToCart(bookTitle: string): Promise<void> {
        await this.addToCartButtonForBook(bookTitle).click();
        await expect(this.bookAddedToCartSuccessMessage).toBeVisible();
        await expect(this.bookAddedToCartSuccessMessage).toHaveText(`"${bookTitle}" was added to your cart`);
    }

    /**
     * Adds several books to the cart, one after another, verifying the message for each.
     * @param bookTitles Titles of the books to add.
     */
    public async addBooksToCart(bookTitles: Array<string>): Promise<void> {
        for (const bookTitle of bookTitles) {
            await this.addBookToCart(bookTitle);
        }
    }

    /** Fills the search field. */
    public async fillSearchField(searchText: string): Promise<void> {
        await this.searchField.fill(searchText);
    }

    /**
     * Clicks "Search" and waits for the `GET /api/books?search=...` response triggered by the click.
     * The wait is registered before the click, so the response can't be missed.
     */
    public async clickSearchButton(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse(response =>
                response.url().includes("/api/books?search") &&
                response.request().method() === "GET"
            ),
            this.searchButton.click()
        ]);
    }

    /**
     * Searches books by title or author.
     * @param searchText Text to search for.
     * @returns The book cards displayed after the search response arrived.
     */
    public async searchBook(searchText: string): Promise<BookCardComponent[]> {
        await this.fillSearchField(searchText);
        await this.clickSearchButton();
        return this.bookCards();
    }
}