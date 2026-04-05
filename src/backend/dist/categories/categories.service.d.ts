import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { ProductsService } from '../products/products.service';
export declare class CategoriesService implements OnModuleInit {
    private readonly categoryRepository;
    private readonly productsService;
    constructor(categoryRepository: Repository<Category>, productsService: ProductsService);
    onModuleInit(): Promise<void>;
    seed(): Promise<void>;
    findAll(): Promise<Category[]>;
    findProductsByCategory(slug: string, page?: number, limit?: number): Promise<{
        products: import("../products/entities/product.entity").Product[];
        total: number;
        page: number;
        totalPages: number;
    }>;
}
