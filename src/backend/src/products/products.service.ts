import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product, ProductCategory, ProductCondition, ProductStatus } from './entities/product.entity';

interface CreateProductDto {
  title: string;
  description: string;
  price: number;
  category: ProductCategory;
  condition: ProductCondition;
  images?: string[];
  isbn?: string;
  sellerId: string;
}

interface UpdateProductDto {
  title?: string;
  description?: string;
  price?: number;
  category?: ProductCategory;
  condition?: ProductCondition;
  status?: ProductStatus;
  images?: string[];
}

interface ProductFilter {
  category?: ProductCategory;
  condition?: ProductCondition;
  status?: ProductStatus;
  search?: string;
  sortBy?: 'latest' | 'price-asc' | 'price-desc';
  page?: number;
  limit?: number;
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async findAll(filter: ProductFilter) {
    const qb = this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.seller', 'seller');

    if (filter.category) {
      qb.andWhere('product.category = :category', { category: filter.category });
    }

    if (filter.condition) {
      qb.andWhere('product.condition = :condition', { condition: filter.condition });
    }

    if (filter.status) {
      qb.andWhere('product.status = :status', { status: filter.status });
    } else {
      qb.andWhere('product.status = :status', { status: ProductStatus.AVAILABLE });
    }

    if (filter.search) {
      qb.andWhere('(product.title ILIKE :search OR product.description ILIKE :search)', {
        search: `%${filter.search}%`,
      });
    }

    switch (filter.sortBy) {
      case 'price-asc':
        qb.orderBy('product.price', 'ASC');
        break;
      case 'price-desc':
        qb.orderBy('product.price', 'DESC');
        break;
      case 'latest':
      default:
        qb.orderBy('product.createdAt', 'DESC');
    }

    const page = filter.page || 1;
    const limit = filter.limit || 20;
    qb.skip((page - 1) * limit).take(limit);

    const [products, total] = await qb.getManyAndCount();

    return {
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['seller'],
    });

    if (!product) {
      throw new NotFoundException('상품을 찾을 수 없습니다.');
    }

    // Increment view count
    await this.productRepository.increment({ id }, 'viewCount', 1);

    return product;
  }

  async create(dto: CreateProductDto) {
    const product = this.productRepository.create(dto);
    return this.productRepository.save(product);
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.findOne(id);
    Object.assign(product, dto);
    return this.productRepository.save(product);
  }

  async remove(id: string) {
    const product = await this.findOne(id);
    return this.productRepository.remove(product);
  }
}
