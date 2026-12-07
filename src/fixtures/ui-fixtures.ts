import {test as base} from '@playwright/test';
import {RegisterPage} from "../ui/page-objects/register-page";
import {SearchPage} from "../ui/page-objects/search-page";
import {MyOrdersPage} from "../ui/page-objects/my-orders-page";

type UiFixtures = {
    registerPage: RegisterPage;
    searchPage: SearchPage;
    myOrdersPage: MyOrdersPage;
}

export const test = base.extend<UiFixtures>({
    registerPage: async ({page}, use) => {
        await use(new RegisterPage(page));
    },
    searchPage: async ({page}, use) => {
        await use(new SearchPage(page));
    },
    myOrdersPage: async ({page}, use) => {
        await use(new MyOrdersPage(page));
    },
})

export { expect } from '@playwright/test';