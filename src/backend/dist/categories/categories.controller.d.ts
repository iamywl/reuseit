import { CategoriesService } from './categories.service';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(): Promise<import("./entities/category.entity").Category[]>;
    findProductsByCategory(slug: string, page?: number, limit?: number): Promise<{
        products: import("../products/entities/product.entity").Product[];
        total: number;
        page: number;
        totalPages: number;
    }>;
}
