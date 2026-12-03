import { faker } from '@faker-js/faker';

export interface AccountData {
    fullName: string;
    email: string;
    password: string;
}

export function buildAccountData(data: Partial<AccountData> = {}): AccountData {
    return {
        fullName: faker.person.fullName(),
        email: `user.${Date.now()}.${faker.string.alphanumeric(6)}@testapp.com`,
        password: `${faker.internet.password({ length: 7 })}${faker.number.int(9)}`,
        ...data,
    };
}