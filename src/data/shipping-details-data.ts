import {faker} from "@faker-js/faker";

export interface ShippingDetailsData {
    name: string;
    address: string;
    city: string;
    postcode: string;
}

export function buildShippingDetailsData(data: Partial<ShippingDetailsData> = {}): ShippingDetailsData {
    return {
        name: faker.person.fullName(),
        address: faker.location.streetAddress(),
        city: faker.location.city(),
        postcode: faker.location.zipCode("####"),
        ...data,
    };
}