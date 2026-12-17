export interface CartProduct {
    name: string;
}

export interface CartData {
    singleProduct: {
        name: string;
        expectedCartCount: number;
    };
    multipleProducts: CartProduct[];
    expectedMultipleProductCount: number;
}