import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  async create(data: Partial<User>): Promise<User> {
    const user = this.userRepository.create(data);
    return this.userRepository.save(user);
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findById(id);
    Object.assign(user, updateUserDto);
    return this.userRepository.save(user);
  }

  async getPublicProfile(id: string) {
    const user = await this.findById(id);
    const { password, refreshToken, verificationToken, ...profile } = user;
    return profile;
  }

  async getMannerDetails(id: string) {
    const user = await this.findById(id);
    return {
      userId: user.id,
      nickname: user.nickname,
      mannerTemp: user.mannerTemp,
      level: this.getMannerLevel(Number(user.mannerTemp)),
    };
  }

  private getMannerLevel(temp: number): string {
    if (temp >= 50) return 'EXCELLENT';
    if (temp >= 42) return 'GREAT';
    if (temp >= 36.5) return 'GOOD';
    if (temp >= 30) return 'FAIR';
    return 'POOR';
  }

  async updateMannerTemp(userId: string, delta: number): Promise<void> {
    const user = await this.findById(userId);
    const newTemp = Math.max(0, Math.min(99.9, Number(user.mannerTemp) + delta));
    await this.userRepository.update(userId, { mannerTemp: newTemp });
  }

  async updateRefreshToken(userId: string, refreshToken: string | null): Promise<void> {
    await this.userRepository.update(userId, { refreshToken: refreshToken ?? undefined });
  }

  async findAll(page: number = 1, limit: number = 20, search?: string) {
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

  async banUser(id: string, banned: boolean): Promise<void> {
    await this.findById(id);
    await this.userRepository.update(id, { isBanned: banned });
  }

  async countAll(): Promise<number> {
    return this.userRepository.count();
  }
}
