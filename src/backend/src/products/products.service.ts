import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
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

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product, 'postgresConnection')
    private readonly productRepository: Repository<Product>,
  ) {}

  async findAll(filter: ProductFilter) {
    const {
      page = 1,
      limit = 20,
      category,
      status,
      university,
      minPrice,
      maxPrice,
      condition,
      search,
    } = filter;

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

  async findById(id: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id, isDeleted: false },
    });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async findByIdAndIncrementView(id: string): Promise<Product> {
    const product = await this.findById(id);
    await this.productRepository.increment({ id }, 'viewCount', 1);
    product.viewCount += 1;
    return product;
  }

  async create(sellerId: string, createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create({
      ...createProductDto,
      sellerId,
      images: createProductDto.images || [],
    });
    return this.productRepository.save(product);
  }

  async update(id: string, userId: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findById(id);
    if (product.sellerId !== userId) {
      throw new ForbiddenException('You can only update your own products');
    }
    Object.assign(product, updateProductDto);
    return this.productRepository.save(product);
  }

  async softDelete(id: string, userId: string): Promise<void> {
    const product = await this.findById(id);
    if (product.sellerId !== userId) {
      throw new ForbiddenException('You can only delete your own products');
    }
    await this.productRepository.update(id, { isDeleted: true });
  }

  async updateStatus(id: string, userId: string, status: ProductStatus): Promise<Product> {
    const product = await this.findById(id);
    if (product.sellerId !== userId) {
      throw new ForbiddenException('You can only update your own products');
    }
    product.status = status;
    return this.productRepository.save(product);
  }

  async toggleWish(id: string, _userId: string): Promise<{ wished: boolean; wishCount: number }> {
    const product = await this.findById(id);
    // Simplified: in production, track per-user wish in a separate table
    product.wishCount += 1;
    await this.productRepository.save(product);
    return { wished: true, wishCount: product.wishCount };
  }

  async findByUser(userId: string, page: number = 1, limit: number = 20) {
    const [products, total] = await this.productRepository.findAndCount({
      where: { sellerId: userId, isDeleted: false },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { products, total, page, totalPages: Math.ceil(total / limit) };
  }

  async findByCategory(categorySlug: string, page: number = 1, limit: number = 20) {
    const [products, total] = await this.productRepository.findAndCount({
      where: { category: categorySlug, isDeleted: false },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { products, total, page, totalPages: Math.ceil(total / limit) };
  }

  async countAll(): Promise<number> {
    return this.productRepository.count({ where: { isDeleted: false } });
  }
}
