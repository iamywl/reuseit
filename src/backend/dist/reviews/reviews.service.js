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
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const review_entity_1 = require("./entities/review.entity");
const users_service_1 = require("../users/users.service");
let ReviewsService = class ReviewsService {
    constructor(reviewRepository, usersService) {
        this.reviewRepository = reviewRepository;
        this.usersService = usersService;
    }
    async create(reviewerId, data) {
        if (data.rating < 1 || data.rating > 5) {
            throw new common_1.BadRequestException('Rating must be between 1 and 5');
        }
        const existingReview = await this.reviewRepository.findOne({
            where: { transactionId: data.transactionId, reviewerId },
        });
        if (existingReview) {
            throw new common_1.ConflictException('You already reviewed this transaction');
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
        const delta = (data.rating - 3) * 0.5;
        await this.usersService.updateMannerTemp(data.targetId, delta);
        return saved;
    }
    async findByUser(userId, page = 1, limit = 20) {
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
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(review_entity_1.Review)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        users_service_1.UsersService])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map