"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPostgresConfig = exports.getMySQLConfig = void 0;
const getMySQLConfig = (configService) => ({
    type: 'mysql',
    host: configService.get('MYSQL_HOST', 'localhost'),
    port: configService.get('MYSQL_PORT', 3306),
    username: configService.get('MYSQL_USER', 'reuseit'),
    password: configService.get('MYSQL_PASSWORD', 'reuseit123'),
    database: configService.get('MYSQL_DATABASE', 'reuseit_users'),
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    synchronize: configService.get('NODE_ENV') !== 'production',
    logging: configService.get('NODE_ENV') === 'development',
});
exports.getMySQLConfig = getMySQLConfig;
const getPostgresConfig = (configService) => ({
    type: 'postgres',
    name: 'postgresConnection',
    host: configService.get('POSTGRES_HOST', 'localhost'),
    port: configService.get('POSTGRES_PORT', 5432),
    username: configService.get('POSTGRES_USER', 'reuseit'),
    password: configService.get('POSTGRES_PASSWORD', 'reuseit123'),
    database: configService.get('POSTGRES_DATABASE', 'reuseit_products'),
    entities: [__dirname + '/../**/*.pg-entity{.ts,.js}'],
    synchronize: configService.get('NODE_ENV') !== 'production',
    logging: configService.get('NODE_ENV') === 'development',
});
exports.getPostgresConfig = getPostgresConfig;
//# sourceMappingURL=database.config.js.map