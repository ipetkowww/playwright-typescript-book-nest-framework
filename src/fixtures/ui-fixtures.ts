import {test as base} from '@playwright/test';
import {RegisterPage} from "../ui/page-objects/register-page";
import {SearchPage} from "../ui/page-objects/search-page";

type UiFixtures = {
    registerPage: RegisterPage;
    searchPage: SearchPage;
}

export const test = base.extend<UiFixtures>({
    registerPage: async ({page}, use) => {
        await use(new RegisterPage(page));
    },
    searchPage: async ({page}, use) => {
        await use(new SearchPage(page));
    },
})

export { expect } from '@playwright/test';