import { faker } from '@faker-js/faker';

export interface RegisterData {
    name: string;
    email: string;
    password: string;
}

export interface RegisterResponse {
    id: number;
    name: string;
    email: string;
    role: "customer" | "admin";
}

export function buildRegisterData(data: Partial<RegisterData> = {}): RegisterData {
    return {
        name: faker.person.fullName(),
        email: `user.${Date.now()}.${faker.string.alphanumeric(6)}@testapp.com`,
        password: `${faker.internet.password({ length: 7 })}${faker.number.int(9)}`,
        ...data,
    };
}

export interface InvalidRegisterData {
    title: string;
    data: RegisterData;
    errorMessage: string;
}