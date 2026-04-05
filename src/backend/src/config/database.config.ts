import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const getMySQLConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: configService.get<string>('MYSQL_HOST', 'localhost'),
  port: configService.get<number>('MYSQL_PORT', 3306),
  username: configService.get<string>('MYSQL_USER', 'reuseit'),
  password: configService.get<string>('MYSQL_PASSWORD', 'reuseit123'),
  database: configService.get<string>('MYSQL_DATABASE', 'reuseit_users'),
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  synchronize: configService.get<string>('NODE_ENV') !== 'production',
  logging: configService.get<string>('NODE_ENV') === 'development',
});

export const getPostgresConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  name: 'postgresConnection',
  host: configService.get<string>('POSTGRES_HOST', 'localhost'),
  port: configService.get<number>('POSTGRES_PORT', 5432),
  username: configService.get<string>('POSTGRES_USER', 'reuseit'),
  password: configService.get<string>('POSTGRES_PASSWORD', 'reuseit123'),
  database: configService.get<string>('POSTGRES_DATABASE', 'reuseit_products'),
  entities: [__dirname + '/../**/*.pg-entity{.ts,.js}'],
  synchronize: configService.get<string>('NODE_ENV') !== 'production',
  logging: configService.get<string>('NODE_ENV') === 'development',
});
