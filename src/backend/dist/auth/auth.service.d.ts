import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    private readonly configService;
    private readonly redis;
    constructor(usersService: UsersService, jwtService: JwtService, configService: ConfigService, redis: Redis);
    register(registerDto: RegisterDto): Promise<{
        message: string;
        userId: string;
        verificationToken: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: string;
            email: string;
            nickname: string;
            role: import("../users/entities/user.entity").UserRole;
        };
    }>;
    verifyEmail(token: string): Promise<{
        message: string;
    }>;
    refreshTokens(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string, accessToken: string): Promise<{
        message: string;
    }>;
    private generateTokens;
}
