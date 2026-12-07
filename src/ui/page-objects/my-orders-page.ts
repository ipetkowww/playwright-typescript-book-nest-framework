import {Locator, Page} from "@playwright/test";
import {OrderRowData} from "../../data/orders-data";

export class MyOrdersPage {

    private readonly ordersTable: Locator;

    constructor(private readonly page: Page) {
        this.ordersTable = page.getByRole("table", {name: "Orders"});
    }

    public async open(): Promise<void> {
        await this.page.goto("/orders");
        await this.ordersTable.waitFor({state: "visible"});
    }

    /**
     * Returns a single row by order id (e.g. "1003"), using the data-order-id attribute.
     * This is order-independent, so it works no matter how many orders exist or how they're sorted.
     */
    public getRowByOrderId(orderId: string): Locator {
        return this.page.locator(`[data-testid="order-row"][data-order-id="${orderId}"]`);
    }

    /**
     * Clicks the order link (e.g. "#1003") inside the row to open the order details page.
     */
    public async openOrder(orderId: string): Promise<void> {
        await this.getRowByOrderId(orderId).getByRole("link").click();
    }

    /**
     * Reads one row and returns all of its cells as a typed object.
     * Reads all cells in a single call (allInnerTexts) for efficiency.
     */
    public async getRowDataByOrderId(orderId: string): Promise<OrderRowData> {
        const orderRow = this.getRowByOrderId(orderId);

        const cells: string[] = (await orderRow.locator("td").allInnerTexts())
            .map(text => text.trim());

        return {
            orderId: cells[0]!,
            date: cells[1]!,
            items: cells[2]!,
            total: cells[3]!,
            status: cells[4]!,
        };
    }
}