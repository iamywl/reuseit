export declare enum ProductCondition {
    NEW = "NEW",
    LIKE_NEW = "LIKE_NEW",
    GOOD = "GOOD",
    FAIR = "FAIR",
    POOR = "POOR"
}
export declare enum ProductStatus {
    SELLING = "SELLING",
    RESERVED = "RESERVED",
    SOLD = "SOLD"
}
export declare enum TradeType {
    DIRECT = "DIRECT",
    DELIVERY = "DELIVERY",
    BOTH = "BOTH"
}
export declare class Product {
    id: string;
    title: string;
    description: string;
    price: number;
    originalPrice: number;
    category: string;
    condition: ProductCondition;
    status: ProductStatus;
    images: string[];
    isbn: string;
    university: string;
    department: string;
    sellerId: string;
    viewCount: number;
    wishCount: number;
    latitude: number;
    longitude: number;
    tradeType: TradeType;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}
