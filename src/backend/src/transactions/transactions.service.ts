import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction, TransactionStatus } from './entities/transaction.entity';

interface CreateTransactionDto {
  productId: string;
  buyerId: string;
  sellerId: string;
  amount: number;
}

interface ScheduleDto {
  meetingLocation: string;
  meetingTime: string;
}

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
  ) {}

  async create(dto: CreateTransactionDto): Promise<Transaction> {
    const transaction = this.transactionRepository.create({
      ...dto,
      status: TransactionStatus.PENDING,
    });
    return this.transactionRepository.save(transaction);
  }

  async findOne(id: string): Promise<Transaction> {
    const transaction = await this.transactionRepository.findOne({
      where: { id },
      relations: ['product', 'buyer', 'seller'],
    });

    if (!transaction) {
      throw new NotFoundException('거래를 찾을 수 없습니다.');
    }

    return transaction;
  }

  async findByUser(
    userId: string,
    role: 'buyer' | 'seller',
  ): Promise<Transaction[]> {
    const where = role === 'buyer' ? { buyerId: userId } : { sellerId: userId };
    return this.transactionRepository.find({
      where,
      relations: ['product', 'buyer', 'seller'],
      order: { createdAt: 'DESC' },
    });
  }

  async escrowPayment(id: string): Promise<Transaction> {
    const transaction = await this.findOne(id);

    if (transaction.status !== TransactionStatus.PENDING) {
      throw new BadRequestException(
        '에스크로 결제는 대기중 상태에서만 가능합니다.',
      );
    }

    transaction.status = TransactionStatus.ESCROW_HELD;
    transaction.escrowId = `ESC-${Date.now()}`;
    return this.transactionRepository.save(transaction);
  }

  async scheduleMeeting(id: string, dto: ScheduleDto): Promise<Transaction> {
    const transaction = await this.findOne(id);

    if (transaction.status !== TransactionStatus.ESCROW_HELD) {
      throw new BadRequestException(
        '거래 약속은 에스크로 결제 후에만 가능합니다.',
      );
    }

    transaction.status = TransactionStatus.MEETING_SCHEDULED;
    transaction.meetingLocation = dto.meetingLocation;
    transaction.meetingTime = new Date(dto.meetingTime);
    return this.transactionRepository.save(transaction);
  }

  async complete(id: string): Promise<Transaction> {
    const transaction = await this.findOne(id);

    if (transaction.status !== TransactionStatus.MEETING_SCHEDULED) {
      throw new BadRequestException(
        '거래 완료는 거래 약속 후에만 가능합니다.',
      );
    }

    transaction.status = TransactionStatus.COMPLETED;
    return this.transactionRepository.save(transaction);
  }

  async cancel(id: string): Promise<Transaction> {
    const transaction = await this.findOne(id);

    if (
      transaction.status === TransactionStatus.COMPLETED ||
      transaction.status === TransactionStatus.CANCELLED
    ) {
      throw new BadRequestException(
        '이미 완료되거나 취소된 거래는 취소할 수 없습니다.',
      );
    }

    transaction.status = TransactionStatus.CANCELLED;
    return this.transactionRepository.save(transaction);
  }
}
