import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { categorySeedData } from './seeds/category.seed';
import { ProductsService } from '../products/products.service';

@Injectable()
export class CategoriesService implements OnModuleInit {
  constructor(
    @InjectRepository(Category, 'postgresConnection')
    private readonly categoryRepository: Repository<Category>,
    private readonly productsService: ProductsService,
  ) {}

  async onModuleInit() {
    const count = await this.categoryRepository.count();
    if (count === 0) {
      await this.seed();
    }
  }

  async seed() {
    for (const data of categorySeedData) {
      const category = this.categoryRepository.create({
        name: data.name,
        slug: data.slug,
        icon: data.icon,
        sortOrder: data.sortOrder,
      });
      await this.categoryRepository.save(category);
    }
  }

  async findAll() {
    const categories = await this.categoryRepository.find({
      order: { sortOrder: 'ASC' },
    });
    return categories;
  }

  async findProductsByCategory(slug: string, page: number = 1, limit: number = 20) {
    return this.productsService.findByCategory(slug, page, limit);
  }
}
