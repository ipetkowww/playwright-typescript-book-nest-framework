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

const nameErrorMessage: string = "Name must be at least 2 characters"
const emailErrorMessage: string = "Email is not valid"
const passwordErrorMessage: string = "Password must be at least 8 characters and contain a number";

export const invalidRegisterData: InvalidRegisterData[] = [
    {title: "empty name", data: buildRegisterData({name: ""}), errorMessage: nameErrorMessage},
    {title: "name with 1 character", data: buildRegisterData({name: "i"}), errorMessage: nameErrorMessage},
    {title: "empty email", data: buildRegisterData({email: ""}), errorMessage: emailErrorMessage},
    {title: "email without local part and domain name", data: buildRegisterData({email: "i@.test"}), errorMessage: emailErrorMessage},
    {title: "email without local part", data: buildRegisterData({email: "@.test.com"}), errorMessage: emailErrorMessage},
    {title: "email with empty TLD", data: buildRegisterData({email: "i@test."}), errorMessage: emailErrorMessage},
    {title: "email with missing username", data: buildRegisterData({email: "@test.com"}), errorMessage: emailErrorMessage},
    {title: "email with domain starting with dot", data: buildRegisterData({email: "i@.test.com"}), errorMessage: emailErrorMessage},
    {title: "password with 1 character", data: buildRegisterData({password: "1"}), errorMessage: passwordErrorMessage},
    {title: "password with 2 characters", data: buildRegisterData({password: "1a"}), errorMessage: passwordErrorMessage},
    {title: "password with 7 digits only", data: buildRegisterData({password: "1234567"}), errorMessage: passwordErrorMessage},
    {title: "password shorter than 8 with digits", data: buildRegisterData({password: "test123"}), errorMessage: passwordErrorMessage},
    {title: "password without digit", data: buildRegisterData({password: "computer"}), errorMessage: passwordErrorMessage},
];