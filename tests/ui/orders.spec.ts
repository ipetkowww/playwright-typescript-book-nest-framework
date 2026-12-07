import {testAuth, expect} from "../../src/fixtures/test-fixtures";
import {OrderRowData} from "../../src/data/orders-data";
import {removeCurrency} from "../../utils/utils";

testAuth('E1 A placed order appears in "My orders" with its status and total.', {tag: "@ui"},
    async ({placedOrderOneItem, myOrdersPage}) => {
        await myOrdersPage.open();
        const rowData: OrderRowData = await myOrdersPage.getRowDataByOrderId(placedOrderOneItem.id.toString())

        expect(rowData.status).toEqual(placedOrderOneItem.status);
        expect(removeCurrency(rowData.total)).toEqual(placedOrderOneItem.total);
    }
)