export declare enum UserRole {
    USER = "USER",
    ADMIN = "ADMIN"
}
export declare class User {
    id: string;
    email: string;
    password: string;
    nickname: string;
    profileImage: string;
    department: string;
    university: string;
    entranceYear: number;
    mannerTemp: number;
    role: UserRole;
    isVerified: boolean;
    verificationToken: string;
    refreshToken: string;
    isBanned: boolean;
    createdAt: Date;
    updatedAt: Date;
}
