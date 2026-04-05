import { ReviewsService } from './reviews.service';
declare class CreateReviewDto {
    transactionId: string;
    targetId: string;
    rating: number;
    content?: string;
    mannerItems?: string[];
}
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    create(userId: string, dto: CreateReviewDto): Promise<import("./entities/review.entity").Review>;
    findByUser(userId: string, page?: number, limit?: number): Promise<{
        reviews: import("./entities/review.entity").Review[];
        total: number;
        page: number;
        totalPages: number;
        averageRating: number;
    }>;
}
export {};
