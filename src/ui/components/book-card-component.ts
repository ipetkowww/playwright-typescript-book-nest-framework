import {Locator} from "@playwright/test";

export class BookCardComponent {

    constructor(private readonly root: Locator) {
    }

    public get bookTitleLink(): Locator {
        return this.root.locator("a");
    }

    public get genreBadge(): Locator {
        return this.root.locator("[class='badge']");
    }
}