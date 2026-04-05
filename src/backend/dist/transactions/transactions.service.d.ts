import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity';
export declare class TransactionsService {
    private readonly transactionRepository;
    constructor(transactionRepository: Repository<Transaction>);
    create(buyerId: string, data: {
        productId: string;
        sellerId: string;
        amount: number;
        paymentMethod?: string;
    }): Promise<Transaction>;
    confirm(id: string, userId: string): Promise<Transaction>;
    cancel(id: string, userId: string): Promise<Transaction>;
    findByUser(userId: string, page?: number, limit?: number): Promise<{
        transactions: Transaction[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findById(id: string): Promise<Transaction>;
    getTotalRevenue(): Promise<number>;
    countAll(): Promise<number>;
}
