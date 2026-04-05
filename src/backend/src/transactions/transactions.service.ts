import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction, TransactionStatus } from './entities/transaction.entity';

const FEE_RATE = 0.035;

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction, 'postgresConnection')
    private readonly transactionRepository: Repository<Transaction>,
  ) {}

  async create(buyerId: string, data: { productId: string; sellerId: string; amount: number; paymentMethod?: string }) {
    if (buyerId === data.sellerId) {
      throw new BadRequestException('Cannot buy your own product');
    }

    const fee = Math.round(data.amount * FEE_RATE * 100) / 100;

    const transaction = this.transactionRepository.create({
      productId: data.productId,
      buyerId,
      sellerId: data.sellerId,
      amount: data.amount,
      fee,
      paymentMethod: data.paymentMethod || 'ESCROW',
      status: TransactionStatus.PENDING,
    });

    return this.transactionRepository.save(transaction);
  }

  async confirm(id: string, userId: string): Promise<Transaction> {
    const transaction = await this.findById(id);
    if (transaction.buyerId !== userId) {
      throw new ForbiddenException('Only buyer can confirm receipt');
    }
    if (transaction.status !== TransactionStatus.PAID && transaction.status !== TransactionStatus.PENDING) {
      throw new BadRequestException('Transaction cannot be confirmed in current state');
    }
    transaction.status = TransactionStatus.CONFIRMED;
    return this.transactionRepository.save(transaction);
  }

  async cancel(id: string, userId: string): Promise<Transaction> {
    const transaction = await this.findById(id);
    if (transaction.buyerId !== userId && transaction.sellerId !== userId) {
      throw new ForbiddenException('Only buyer or seller can cancel');
    }
    if (
      transaction.status === TransactionStatus.COMPLETED ||
      transaction.status === TransactionStatus.CANCELLED
    ) {
      throw new BadRequestException('Transaction cannot be cancelled in current state');
    }
    transaction.status = TransactionStatus.CANCELLED;
    return this.transactionRepository.save(transaction);
  }

  async findByUser(userId: string, page: number = 1, limit: number = 20) {
    const [transactions, total] = await this.transactionRepository.findAndCount({
      where: [{ buyerId: userId }, { sellerId: userId }],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { transactions, total, page, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string): Promise<Transaction> {
    const transaction = await this.transactionRepository.findOne({ where: { id } });
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }
    return transaction;
  }

  async getTotalRevenue(): Promise<number> {
    const result = await this.transactionRepository
      .createQueryBuilder('t')
      .select('SUM(t.fee)', 'totalRevenue')
      .where('t.status IN (:...statuses)', {
        statuses: [TransactionStatus.CONFIRMED, TransactionStatus.COMPLETED],
      })
      .getRawOne();
    return result?.totalRevenue || 0;
  }

  async countAll(): Promise<number> {
    return this.transactionRepository.count();
  }
}
