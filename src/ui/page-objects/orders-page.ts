import {Locator, Page} from "@playwright/test";
import {OrderPageItem} from "../../data/orders-data";

export class OrdersPage {

    public readonly successPlaceOrderMessage: Locator;
    public readonly orderItemsTable: Locator;
    public readonly orderItemRows: Locator;

    constructor(private readonly page: Page) {
        this.successPlaceOrderMessage = page.locator(".success");
        this.orderItemsTable = page.getByRole("table", {name: "Order items"});
        this.orderItemRows = this.orderItemsTable.getByTestId("order-item");
    }

    /**
     * Returns the row of a single book, matched by its exact title.
     * @param title Book title as displayed in the "Book" column.
     * @returns Locator for the matching row. Use it with web-first assertions or pass it to {@link getRowCells}.
     */
    public getOrderItemRow(title: string): Locator {
        return this.orderItemRows.filter({
            has: this.page.getByRole("cell", {name: title, exact: true}),
        });
    }

    /**
     * Returns all cells of the given row in column order:
     * Book, Price, Quantity, Line total.
     * @param row Row locator, e.g. from {@link getOrderItemRow} or an element of {@link orderItemRows}.
     */
    public getRowCells(row: Locator): Locator {
        return row.getByRole("cell");
    }

    /**
     * Reads every row of the table and returns it as parsed data, regardless of how many products the order has.
     * Does not auto-wait for rows: assert the row count first if the page may still be loading.
     * @returns One {@link OrderPageItem} per row, in the order shown on the page.
     */
    public async getOrderItems(): Promise<OrderPageItem[]> {
        const rows: Locator[] = await this.orderItemRows.all();
        return Promise.all(rows.map(row => this.parseRow(row)));
    }

    /**
     * Converts the cells of a row into an {@link OrderPageItem}:
     * trims the title, parses the quantity, and converts price and line total to numbers.
     */
    private async parseRow(row: Locator): Promise<OrderPageItem> {
        const [title, price, quantity, lineTotal] = await this.getRowCells(row).allInnerTexts();
        return {
            title: title!.trim(),
            price: this.removeCurrency(price!),
            quantity: Number(quantity!.trim()),
            lineTotal: this.removeCurrency(lineTotal!),
        };
    }

    /**
     * Strips the currency symbol and any other non-numeric characters and returns the value as a number.
     * Example: "€19.99" -> 19.99. Assumes "." as the decimal separator.
     */
    private removeCurrency(text: string): number {
        return Number(text.replace(/[^\d.-]/g, ""));
    }
}