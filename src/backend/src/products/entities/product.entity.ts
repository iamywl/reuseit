import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum ProductCondition {
  NEW = 'NEW',
  LIKE_NEW = 'LIKE_NEW',
  GOOD = 'GOOD',
  FAIR = 'FAIR',
  POOR = 'POOR',
}

export enum ProductStatus {
  SELLING = 'SELLING',
  RESERVED = 'RESERVED',
  SOLD = 'SOLD',
}

export enum TradeType {
  DIRECT = 'DIRECT',
  DELIVERY = 'DELIVERY',
  BOTH = 'BOTH',
}

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 200 })
  title!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column({ type: 'int' })
  price!: number;

  @Column({ type: 'int', nullable: true })
  originalPrice!: number;

  @Column({ length: 100, nullable: true })
  category!: string;

  @Column({ type: 'enum', enum: ProductCondition, default: ProductCondition.GOOD })
  condition!: ProductCondition;

  @Column({ type: 'enum', enum: ProductStatus, default: ProductStatus.SELLING })
  status!: ProductStatus;

  @Column({ type: 'text', array: true, default: '{}' })
  images!: string[];

  @Column({ length: 20, nullable: true })
  isbn!: string;

  @Column({ length: 100, nullable: true })
  university!: string;

  @Column({ length: 100, nullable: true })
  department!: string;

  @Column({ type: 'uuid' })
  sellerId!: string;

  @Column({ type: 'int', default: 0 })
  viewCount!: number;

  @Column({ type: 'int', default: 0 })
  wishCount!: number;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  latitude!: number;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  longitude!: number;

  @Column({ type: 'enum', enum: TradeType, default: TradeType.DIRECT })
  tradeType!: TradeType;

  @Column({ default: false })
  isDeleted!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
