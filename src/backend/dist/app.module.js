"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const ioredis_1 = require("ioredis");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const products_module_1 = require("./products/products.module");
const categories_module_1 = require("./categories/categories.module");
const chat_module_1 = require("./chat/chat.module");
const transactions_module_1 = require("./transactions/transactions.module");
const reviews_module_1 = require("./reviews/reviews.module");
const upload_module_1 = require("./upload/upload.module");
const notifications_module_1 = require("./notifications/notifications.module");
const admin_module_1 = require("./admin/admin.module");
const user_entity_1 = require("./users/entities/user.entity");
const review_entity_1 = require("./reviews/entities/review.entity");
const product_entity_1 = require("./products/entities/product.entity");
const category_entity_1 = require("./categories/entities/category.entity");
const transaction_entity_1 = require("./transactions/entities/transaction.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'mysql',
                    host: config.get('MYSQL_HOST', 'localhost'),
                    port: config.get('MYSQL_PORT', 3306),
                    username: config.get('MYSQL_USER', 'reuseit'),
                    password: config.get('MYSQL_PASSWORD', 'reuseit123'),
                    database: config.get('MYSQL_DATABASE', 'reuseit_users'),
                    entities: [user_entity_1.User, review_entity_1.Review],
                    synchronize: config.get('NODE_ENV') !== 'production',
                    logging: config.get('NODE_ENV') === 'development',
                }),
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                name: 'postgresConnection',
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    name: 'postgresConnection',
                    host: config.get('POSTGRES_HOST', 'localhost'),
                    port: config.get('POSTGRES_PORT', 5432),
                    username: config.get('POSTGRES_USER', 'reuseit'),
                    password: config.get('POSTGRES_PASSWORD', 'reuseit123'),
                    database: config.get('POSTGRES_DATABASE', 'reuseit_products'),
                    entities: [product_entity_1.Product, category_entity_1.Category, transaction_entity_1.Transaction],
                    synchronize: config.get('NODE_ENV') !== 'production',
                    logging: config.get('NODE_ENV') === 'development',
                }),
            }),
            mongoose_1.MongooseModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    uri: config.get('MONGODB_URI', 'mongodb://reuseit:reuseit123@localhost:27017/reuseit_chat?authSource=admin'),
                }),
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            products_module_1.ProductsModule,
            categories_module_1.CategoriesModule,
            chat_module_1.ChatModule,
            transactions_module_1.TransactionsModule,
            reviews_module_1.ReviewsModule,
            upload_module_1.UploadModule,
            notifications_module_1.NotificationsModule,
            admin_module_1.AdminModule,
        ],
        providers: [
            {
                provide: 'REDIS_CLIENT',
                useFactory: (config) => {
                    return new ioredis_1.default({
                        host: config.get('REDIS_HOST', 'localhost'),
                        port: config.get('REDIS_PORT', 6379),
                        maxRetriesPerRequest: 3,
                        retryStrategy: (times) => Math.min(times * 100, 3000),
                    });
                },
                inject: [config_1.ConfigService],
            },
        ],
        exports: ['REDIS_CLIENT'],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map