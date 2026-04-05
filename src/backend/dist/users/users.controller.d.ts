import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getMe(userId: string): Promise<{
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
    updateMe(userId: string, updateUserDto: UpdateUserDto): Promise<import("./entities/user.entity").User>;
    getUser(id: string): Promise<{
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
    getManner(id: string): Promise<{
        userId: string;
        nickname: string;
        mannerTemp: number;
        level: string;
    }>;
}
