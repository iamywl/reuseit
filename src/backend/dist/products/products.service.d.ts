import { Repository } from 'typeorm';
import { Product, ProductStatus } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
interface ProductFilter {
    page?: number;
    limit?: number;
    category?: string;
    status?: ProductStatus;
    university?: string;
    minPrice?: number;
    maxPrice?: number;
    condition?: string;
    search?: string;
}
export declare class ProductsService {
    private readonly productRepository;
    constructor(productRepository: Repository<Product>);
    findAll(filter: ProductFilter): Promise<{
        products: Product[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findById(id: string): Promise<Product>;
    findByIdAndIncrementView(id: string): Promise<Product>;
    create(sellerId: string, createProductDto: CreateProductDto): Promise<Product>;
    update(id: string, userId: string, updateProductDto: UpdateProductDto): Promise<Product>;
    softDelete(id: string, userId: string): Promise<void>;
    updateStatus(id: string, userId: string, status: ProductStatus): Promise<Product>;
    toggleWish(id: string, _userId: string): Promise<{
        wished: boolean;
        wishCount: number;
    }>;
    findByUser(userId: string, page?: number, limit?: number): Promise<{
        products: Product[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findByCategory(categorySlug: string, page?: number, limit?: number): Promise<{
        products: Product[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    countAll(): Promise<number>;
}
export {};
