export interface CustomerData {
    firstName: string;
    lastName: string;
    postalCode: string;
}

export interface CheckoutData {
    customer: CustomerData;

    validationMessages: {
        firstName: string;
        lastName: string;
        postalCode: string;
    };

    confirmation: {
        title: string;
        message: string;
    };
}