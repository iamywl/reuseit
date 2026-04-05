import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto, UpdateProductStatusDto } from './dto/update-product.dto';
import { ProductStatus } from './entities/product.entity';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(page?: number, limit?: number, category?: string, status?: ProductStatus, university?: string, minPrice?: number, maxPrice?: number, condition?: string, search?: string): Promise<{
        products: import("./entities/product.entity").Product[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    getMyProducts(userId: string, page?: number, limit?: number): Promise<{
        products: import("./entities/product.entity").Product[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<import("./entities/product.entity").Product>;
    create(userId: string, createProductDto: CreateProductDto): Promise<import("./entities/product.entity").Product>;
    update(id: string, userId: string, updateProductDto: UpdateProductDto): Promise<import("./entities/product.entity").Product>;
    remove(id: string, userId: string): Promise<{
        message: string;
    }>;
    updateStatus(id: string, userId: string, dto: UpdateProductStatusDto): Promise<import("./entities/product.entity").Product>;
    toggleWish(id: string, userId: string): Promise<{
        wished: boolean;
        wishCount: number;
    }>;
}
