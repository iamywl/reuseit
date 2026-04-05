import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
export declare const getMySQLConfig: (configService: ConfigService) => TypeOrmModuleOptions;
export declare const getPostgresConfig: (configService: ConfigService) => TypeOrmModuleOptions;
