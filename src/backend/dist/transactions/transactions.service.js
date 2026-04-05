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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const transaction_entity_1 = require("./entities/transaction.entity");
const FEE_RATE = 0.035;
let TransactionsService = class TransactionsService {
    constructor(transactionRepository) {
        this.transactionRepository = transactionRepository;
    }
    async create(buyerId, data) {
        if (buyerId === data.sellerId) {
            throw new common_1.BadRequestException('Cannot buy your own product');
        }
        const fee = Math.round(data.amount * FEE_RATE * 100) / 100;
        const transaction = this.transactionRepository.create({
            productId: data.productId,
            buyerId,
            sellerId: data.sellerId,
            amount: data.amount,
            fee,
            paymentMethod: data.paymentMethod || 'ESCROW',
            status: transaction_entity_1.TransactionStatus.PENDING,
        });
        return this.transactionRepository.save(transaction);
    }
    async confirm(id, userId) {
        const transaction = await this.findById(id);
        if (transaction.buyerId !== userId) {
            throw new common_1.ForbiddenException('Only buyer can confirm receipt');
        }
        if (transaction.status !== transaction_entity_1.TransactionStatus.PAID && transaction.status !== transaction_entity_1.TransactionStatus.PENDING) {
            throw new common_1.BadRequestException('Transaction cannot be confirmed in current state');
        }
        transaction.status = transaction_entity_1.TransactionStatus.CONFIRMED;
        return this.transactionRepository.save(transaction);
    }
    async cancel(id, userId) {
        const transaction = await this.findById(id);
        if (transaction.buyerId !== userId && transaction.sellerId !== userId) {
            throw new common_1.ForbiddenException('Only buyer or seller can cancel');
        }
        if (transaction.status === transaction_entity_1.TransactionStatus.COMPLETED ||
            transaction.status === transaction_entity_1.TransactionStatus.CANCELLED) {
            throw new common_1.BadRequestException('Transaction cannot be cancelled in current state');
        }
        transaction.status = transaction_entity_1.TransactionStatus.CANCELLED;
        return this.transactionRepository.save(transaction);
    }
    async findByUser(userId, page = 1, limit = 20) {
        const [transactions, total] = await this.transactionRepository.findAndCount({
            where: [{ buyerId: userId }, { sellerId: userId }],
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return { transactions, total, page, totalPages: Math.ceil(total / limit) };
    }
    async findById(id) {
        const transaction = await this.transactionRepository.findOne({ where: { id } });
        if (!transaction) {
            throw new common_1.NotFoundException('Transaction not found');
        }
        return transaction;
    }
    async getTotalRevenue() {
        const result = await this.transactionRepository
            .createQueryBuilder('t')
            .select('SUM(t.fee)', 'totalRevenue')
            .where('t.status IN (:...statuses)', {
            statuses: [transaction_entity_1.TransactionStatus.CONFIRMED, transaction_entity_1.TransactionStatus.COMPLETED],
        })
            .getRawOne();
        return result?.totalRevenue || 0;
    }
    async countAll() {
        return this.transactionRepository.count();
    }
};
exports.TransactionsService = TransactionsService;
exports.TransactionsService = TransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(transaction_entity_1.Transaction, 'postgresConnection')),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TransactionsService);
//# sourceMappingURL=transactions.service.js.map