
export interface ProductData {
    name: string;
    price: string;
    description: string;
}

export interface InventoryData {
    pageTitle: string;
    expectedProductCount: number;
    products: ProductData[];
}
