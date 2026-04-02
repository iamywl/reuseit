import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { IsString, IsNumber, IsEnum, IsOptional, IsArray, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ProductsService } from './products.service';
import { ProductCategory, ProductCondition } from './entities/product.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

class CreateProductDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  price: number;

  @IsEnum(ProductCategory)
  category: ProductCategory;

  @IsEnum(ProductCondition)
  condition: ProductCondition;

  @IsArray()
  @IsOptional()
  images?: string[];

  @IsString()
  @IsOptional()
  isbn?: string;
}

class UpdateProductDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  price?: number;

  @IsEnum(ProductCategory)
  @IsOptional()
  category?: ProductCategory;

  @IsEnum(ProductCondition)
  @IsOptional()
  condition?: ProductCondition;

  @IsArray()
  @IsOptional()
  images?: string[];
}

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: '상품 목록 조회' })
  @ApiQuery({ name: 'category', required: false, enum: ProductCategory })
  @ApiQuery({ name: 'condition', required: false, enum: ProductCondition })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'sortBy', required: false, enum: ['latest', 'price-asc', 'price-desc'] })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: '상품 목록' })
  async findAll(
    @Query('category') category?: ProductCategory,
    @Query('condition') condition?: ProductCondition,
    @Query('search') search?: string,
    @Query('sortBy') sortBy?: 'latest' | 'price-asc' | 'price-desc',
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.productsService.findAll({
      category,
      condition,
      search,
      sortBy,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: '상품 상세 조회' })
  @ApiResponse({ status: 200, description: '상품 상세 정보' })
  @ApiResponse({ status: 404, description: '상품을 찾을 수 없음' })
  async findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '상품 등록' })
  @ApiResponse({ status: 201, description: '상품 등록 성공' })
  @ApiResponse({ status: 401, description: '인증 필요' })
  async create(@Request() req: any, @Body() dto: CreateProductDto) {
    const sellerId = req.user.id;
    return this.productsService.create({ ...dto, sellerId });
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '상품 수정' })
  @ApiResponse({ status: 200, description: '상품 수정 성공' })
  @ApiResponse({ status: 404, description: '상품을 찾을 수 없음' })
  async update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }
}
