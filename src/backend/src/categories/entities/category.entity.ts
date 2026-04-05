import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Tree,
  TreeChildren,
  TreeParent,
} from 'typeorm';

@Entity('categories')
@Tree('materialized-path')
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  name!: string;

  @Column({ length: 100, unique: true })
  slug!: string;

  @Column({ length: 50, nullable: true })
  icon!: string;

  @Column({ type: 'int', nullable: true })
  parentId!: number;

  @Column({ type: 'int', default: 0 })
  sortOrder!: number;

  @TreeChildren()
  children!: Category[];

  @TreeParent()
  parent!: Category;
}
