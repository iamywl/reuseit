import { TransactionsService } from './transactions.service';
declare class CreateTransactionDto {
    productId: string;
    sellerId: string;
    amount: number;
    paymentMethod?: string;
}
export declare class TransactionsController {
    private readonly transactionsService;
    constructor(transactionsService: TransactionsService);
    create(userId: string, dto: CreateTransactionDto): Promise<import("./entities/transaction.entity").Transaction>;
    confirm(id: string, userId: string): Promise<import("./entities/transaction.entity").Transaction>;
    cancel(id: string, userId: string): Promise<import("./entities/transaction.entity").Transaction>;
    getMyTransactions(userId: string, page?: number, limit?: number): Promise<{
        transactions: import("./entities/transaction.entity").Transaction[];
        total: number;
        page: number;
        totalPages: number;
    }>;
}
export {};
