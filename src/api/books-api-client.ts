import {APIRequestContext, APIResponse} from "@playwright/test";
import {GenreBookEnum} from "../data/enums/genre-book-enum";
import {BookDataResponse} from "../data/book-data";

export class BooksApiClient {

    constructor(private readonly request: APIRequestContext) {
    }

    public async getBooksByGenre(genre: GenreBookEnum): Promise<APIResponse<BookDataResponse[]>> {
        return await this.request.get("api/books", {params: {genre: genre}});
    }


}