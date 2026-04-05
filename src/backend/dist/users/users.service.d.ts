import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersService {
    private readonly userRepository;
    constructor(userRepository: Repository<User>);
    findById(id: string): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    create(data: Partial<User>): Promise<User>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<User>;
    getPublicProfile(id: string): Promise<{
        id: string;
        email: string;
        nickname: string;
        profileImage: string;
        department: string;
        university: string;
        entranceYear: number;
        mannerTemp: number;
        role: import("./entities/user.entity").UserRole;
        isVerified: boolean;
        isBanned: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getMannerDetails(id: string): Promise<{
        userId: string;
        nickname: string;
        mannerTemp: number;
        level: string;
    }>;
    private getMannerLevel;
    updateMannerTemp(userId: string, delta: number): Promise<void>;
    updateRefreshToken(userId: string, refreshToken: string | null): Promise<void>;
    findAll(page?: number, limit?: number, search?: string): Promise<{
        users: {
            id: string;
            email: string;
            nickname: string;
            profileImage: string;
            department: string;
            university: string;
            entranceYear: number;
            mannerTemp: number;
            role: import("./entities/user.entity").UserRole;
            isVerified: boolean;
            isBanned: boolean;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    banUser(id: string, banned: boolean): Promise<void>;
    countAll(): Promise<number>;
}
