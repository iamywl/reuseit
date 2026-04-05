import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ length: 30 })
  nickname!: string;

  @Column({ nullable: true })
  profileImage!: string;

  @Column({ length: 100 })
  department!: string;

  @Column({ length: 100, nullable: true })
  university!: string;

  @Column()
  entranceYear!: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, default: 36.5 })
  mannerTemp!: number;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
  role!: UserRole;

  @Column({ default: false })
  isVerified!: boolean;

  @Column({ nullable: true })
  verificationToken!: string;

  @Column({ nullable: true })
  refreshToken!: string;

  @Column({ default: false })
  isBanned!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
