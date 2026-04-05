"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("./entities/product.entity");
let ProductsService = class ProductsService {
    constructor(productRepository) {
        this.productRepository = productRepository;
    }
    async findAll(filter) {
        const { page = 1, limit = 20, category, status, university, minPrice, maxPrice, condition, search, } = filter;
        const query = this.productRepository
            .createQueryBuilder('product')
            .where('product.isDeleted = :isDeleted', { isDeleted: false });
        if (category) {
            query.andWhere('product.category = :category', { category });
        }
        if (status) {
            query.andWhere('product.status = :status', { status });
        }
        if (university) {
            query.andWhere('product.university = :university', { university });
        }
        if (minPrice !== undefined) {
            query.andWhere('product.price >= :minPrice', { minPrice });
        }
        if (maxPrice !== undefined) {
            query.andWhere('product.price <= :maxPrice', { maxPrice });
        }
        if (condition) {
            query.andWhere('product.condition = :condition', { condition });
        }
        if (search) {
            query.andWhere('(product.title ILIKE :search OR product.description ILIKE :search)', {
                search: `%${search}%`,
            });
        }
        query.orderBy('product.createdAt', 'DESC');
        query.skip((page - 1) * limit).take(limit);
        const [products, total] = await query.getManyAndCount();
        return {
            products,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
    async findById(id) {
        const product = await this.productRepository.findOne({
            where: { id, isDeleted: false },
        });
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        return product;
    }
    async findByIdAndIncrementView(id) {
        const product = await this.findById(id);
        await this.productRepository.increment({ id }, 'viewCount', 1);
        product.viewCount += 1;
        return product;
    }
    async create(sellerId, createProductDto) {
        const product = this.productRepository.create({
            ...createProductDto,
            sellerId,
            images: createProductDto.images || [],
        });
        return this.productRepository.save(product);
    }
    async update(id, userId, updateProductDto) {
        const product = await this.findById(id);
        if (product.sellerId !== userId) {
            throw new common_1.ForbiddenException('You can only update your own products');
        }
        Object.assign(product, updateProductDto);
        return this.productRepository.save(product);
    }
    async softDelete(id, userId) {
        const product = await this.findById(id);
        if (product.sellerId !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own products');
        }
        await this.productRepository.update(id, { isDeleted: true });
    }
    async updateStatus(id, userId, status) {
        const product = await this.findById(id);
        if (product.sellerId !== userId) {
            throw new common_1.ForbiddenException('You can only update your own products');
        }
        product.status = status;
        return this.productRepository.save(product);
    }
    async toggleWish(id, _userId) {
        const product = await this.findById(id);
        product.wishCount += 1;
        await this.productRepository.save(product);
        return { wished: true, wishCount: product.wishCount };
    }
    async findByUser(userId, page = 1, limit = 20) {
        const [products, total] = await this.productRepository.findAndCount({
            where: { sellerId: userId, isDeleted: false },
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return { products, total, page, totalPages: Math.ceil(total / limit) };
    }
    async findByCategory(categorySlug, page = 1, limit = 20) {
        const [products, total] = await this.productRepository.findAndCount({
            where: { category: categorySlug, isDeleted: false },
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return { products, total, page, totalPages: Math.ceil(total / limit) };
    }
    async countAll() {
        return this.productRepository.count({ where: { isDeleted: false } });
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product, 'postgresConnection')),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProductsService);
//# sourceMappingURL=products.service.js.map