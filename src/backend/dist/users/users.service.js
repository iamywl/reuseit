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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./entities/user.entity");
let UsersService = class UsersService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async findById(id) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return user;
    }
    async findByEmail(email) {
        return this.userRepository.findOne({ where: { email } });
    }
    async create(data) {
        const user = this.userRepository.create(data);
        return this.userRepository.save(user);
    }
    async update(id, updateUserDto) {
        const user = await this.findById(id);
        Object.assign(user, updateUserDto);
        return this.userRepository.save(user);
    }
    async getPublicProfile(id) {
        const user = await this.findById(id);
        const { password, refreshToken, verificationToken, ...profile } = user;
        return profile;
    }
    async getMannerDetails(id) {
        const user = await this.findById(id);
        return {
            userId: user.id,
            nickname: user.nickname,
            mannerTemp: user.mannerTemp,
            level: this.getMannerLevel(Number(user.mannerTemp)),
        };
    }
    getMannerLevel(temp) {
        if (temp >= 50)
            return 'EXCELLENT';
        if (temp >= 42)
            return 'GREAT';
        if (temp >= 36.5)
            return 'GOOD';
        if (temp >= 30)
            return 'FAIR';
        return 'POOR';
    }
    async updateMannerTemp(userId, delta) {
        const user = await this.findById(userId);
        const newTemp = Math.max(0, Math.min(99.9, Number(user.mannerTemp) + delta));
        await this.userRepository.update(userId, { mannerTemp: newTemp });
    }
    async updateRefreshToken(userId, refreshToken) {
        await this.userRepository.update(userId, { refreshToken: refreshToken ?? undefined });
    }
    async findAll(page = 1, limit = 20, search) {
        const query = this.userRepository.createQueryBuilder('user');
        if (search) {
            query.where('user.nickname LIKE :search OR user.email LIKE :search', {
                search: `%${search}%`,
            });
        }
        query.orderBy('user.createdAt', 'DESC');
        query.skip((page - 1) * limit).take(limit);
        const [users, total] = await query.getManyAndCount();
        return {
            users: users.map(({ password, refreshToken, verificationToken, ...u }) => u),
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
    async banUser(id, banned) {
        await this.findById(id);
        await this.userRepository.update(id, { isBanned: banned });
    }
    async countAll() {
        return this.userRepository.count();
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map