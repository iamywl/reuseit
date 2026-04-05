import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';

@ApiTags('Categories')
@Controller('api/categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all categories tree' })
  async findAll() {
    return this.categoriesService.findAll();
  }

  @Get(':slug/products')
  @ApiOperation({ summary: 'Get products by category slug' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async findProductsByCategory(
    @Param('slug') slug: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.categoriesService.findProductsByCategory(
      slug,
      page ? Number(page) : 1,
      limit ? Number(limit) : 20,
    );
  }
}
