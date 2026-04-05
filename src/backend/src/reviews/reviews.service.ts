import {
  Injectable,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
    private readonly usersService: UsersService,
  ) {}

  async create(reviewerId: string, data: {
    transactionId: string;
    targetId: string;
    rating: number;
    content?: string;
    mannerItems?: string[];
  }): Promise<Review> {
    if (data.rating < 1 || data.rating > 5) {
      throw new BadRequestException('Rating must be between 1 and 5');
    }

    const existingReview = await this.reviewRepository.findOne({
      where: { transactionId: data.transactionId, reviewerId },
    });
    if (existingReview) {
      throw new ConflictException('You already reviewed this transaction');
    }

    const review = this.reviewRepository.create({
      transactionId: data.transactionId,
      reviewerId,
      targetId: data.targetId,
      rating: data.rating,
      content: data.content || '',
      mannerItems: data.mannerItems || [],
    });

    const saved = await this.reviewRepository.save(review);

    // Update manner temperature based on rating
    const delta = (data.rating - 3) * 0.5;
    await this.usersService.updateMannerTemp(data.targetId, delta);

    return saved;
  }

  async findByUser(userId: string, page: number = 1, limit: number = 20) {
    const [reviews, total] = await this.reviewRepository.findAndCount({
      where: { targetId: userId },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    const avgRating = await this.reviewRepository
      .createQueryBuilder('review')
      .select('AVG(review.rating)', 'avg')
      .where('review.targetId = :userId', { userId })
      .getRawOne();

    return {
      reviews,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      averageRating: avgRating?.avg ? parseFloat(avgRating.avg) : 0,
    };
  }
}
