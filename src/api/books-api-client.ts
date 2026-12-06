import {APIRequestContext, APIResponse, expect} from "@playwright/test";
import {GenreBookEnum} from "../data/enums/genre-book-enum";
import {BookDataResponse} from "../data/book-data";
import {getRandomItems} from "../../utils/utils"
import {StatusCodes} from "http-status-codes";

export class BooksApiClient {

    private readonly url: string = "/api/books";

    constructor(private readonly request: APIRequestContext) {
    }

    /**
     * Searches books by title or author via the `search` query parameter.
     * @param searchText Text to look for in the book title or author.
     * @returns The raw API response. The status is not asserted, so negative cases can be tested.
     */
    public async getBooksByTitleOrAuthor(searchText: string): Promise<APIResponse<BookDataResponse[]>> {
        return await this.fetchBooks({search: searchText});
    }

    /**
     * Gets books of a single genre via the `genre` query parameter.
     * @param genre Genre to filter by.
     * @returns The raw API response. The status is not asserted.
     */
    public async getBooksByGenre(genre: GenreBookEnum): Promise<APIResponse<BookDataResponse[]>> {
        return await this.fetchBooks({genre});
    }

    /**
     * Gets all books, with no filters applied.
     * @returns The raw API response. The status is not asserted.
     */
    public async getAllBooks(): Promise<APIResponse<BookDataResponse[]>> {
        return this.fetchBooks();
    }

    /**
     * Sends `GET /api/books` with optional query parameters.
     * Shared by all public getters so the request logic lives in one place.
     * @param params Optional query parameters, e.g. `{search: "robot"}` or `{genre: "FICTION"}`.
     * @returns The raw API response.
     */
    private fetchBooks(params?: Record<string, string>): Promise<APIResponse<BookDataResponse[]>> {
        return this.request.get(this.url, {params});
    }

    /**
     * Fetches all books, keeps only those in stock, and returns a random sample of them.
     * Asserts that the `getAllBooks()` request returns HTTP `200 OK`.
     *
     * @param booksCount Number of random in-stock books to return. Defaults to `1`.
     * @returns Randomly selected books where `inStock` is truthy.
     * @throws {Error} If the response status is not `StatusCodes.OK`.
     */
    public async getRandomBooks(booksCount: number = 1): Promise<BookDataResponse[]> {
        const apiResponse: APIResponse<BookDataResponse[]> = await this.getAllBooks();
        expect(apiResponse.status()).toEqual(StatusCodes.OK);

        const booksDataResponse: BookDataResponse[] = (await apiResponse.json())
            .filter(book => book.inStock);

        return getRandomItems(booksDataResponse, booksCount);
    }
}