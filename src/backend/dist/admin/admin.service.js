"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../users/users.service");
const products_service_1 = require("../products/products.service");
const transactions_service_1 = require("../transactions/transactions.service");
let AdminService = class AdminService {
    constructor(usersService, productsService, transactionsService) {
        this.usersService = usersService;
        this.productsService = productsService;
        this.transactionsService = transactionsService;
    }
    async getDashboard() {
        const [totalUsers, totalProducts, totalTransactions, totalRevenue] = await Promise.all([
            this.usersService.countAll(),
            this.productsService.countAll(),
            this.transactionsService.countAll(),
            this.transactionsService.getTotalRevenue(),
        ]);
        return {
            totalUsers,
            totalProducts,
            totalTransactions,
            totalRevenue,
        };
    }
    async getUsers(page = 1, limit = 20, search) {
        return this.usersService.findAll(page, limit, search);
    }
    async banUser(id, banned) {
        await this.usersService.banUser(id, banned);
        return { message: banned ? 'User banned successfully' : 'User unbanned successfully' };
    }
    async getReports(page = 1, limit = 20) {
        return {
            reports: [],
            total: 0,
            page,
            totalPages: 0,
        };
    }
    async handleReport(id, data) {
        return {
            reportId: id,
            action: data.action,
            note: data.note,
            handledAt: new Date().toISOString(),
        };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        products_service_1.ProductsService,
        transactions_service_1.TransactionsService])
], AdminService);
//# sourceMappingURL=admin.service.js.map