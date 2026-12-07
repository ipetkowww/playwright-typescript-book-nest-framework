import {faker} from "@faker-js/faker";

export interface ShippingDetailsData {
    fullName: string;
    address: string;
    city: string;
    postcode: string;
}

export function buildShippingDetailsData(data: Partial<ShippingDetailsData> = {}): ShippingDetailsData {
    return {
        fullName: faker.person.fullName(),
        address: faker.location.streetAddress(),
        city: faker.location.city(),
        postcode: faker.location.zipCode("####"),
        ...data,
    };
}