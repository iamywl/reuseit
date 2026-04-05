import { ProductCondition, TradeType } from '../entities/product.entity';
export declare class CreateProductDto {
    title: string;
    description: string;
    price: number;
    originalPrice?: number;
    category?: string;
    condition: ProductCondition;
    images?: string[];
    isbn?: string;
    university?: string;
    department?: string;
    latitude?: number;
    longitude?: number;
    tradeType?: TradeType;
}
