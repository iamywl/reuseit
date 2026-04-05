export declare enum TransactionStatus {
    PENDING = "PENDING",
    PAID = "PAID",
    CONFIRMED = "CONFIRMED",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED",
    REFUNDED = "REFUNDED"
}
export declare class Transaction {
    id: string;
    productId: string;
    buyerId: string;
    sellerId: string;
    amount: number;
    fee: number;
    status: TransactionStatus;
    paymentMethod: string;
    createdAt: Date;
    updatedAt: Date;
}
