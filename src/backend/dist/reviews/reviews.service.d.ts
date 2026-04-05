import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { UsersService } from '../users/users.service';
export declare class ReviewsService {
    private readonly reviewRepository;
    private readonly usersService;
    constructor(reviewRepository: Repository<Review>, usersService: UsersService);
    create(reviewerId: string, data: {
        transactionId: string;
        targetId: string;
        rating: number;
        content?: string;
        mannerItems?: string[];
    }): Promise<Review>;
    findByUser(userId: string, page?: number, limit?: number): Promise<{
        reviews: Review[];
        total: number;
        page: number;
        totalPages: number;
        averageRating: number;
    }>;
}
