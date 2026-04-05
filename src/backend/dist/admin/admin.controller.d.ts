import { AdminService } from './admin.service';
declare class BanUserDto {
    banned: boolean;
}
declare class HandleReportDto {
    action: string;
    note?: string;
}
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getDashboard(): Promise<{
        totalUsers: number;
        totalProducts: number;
        totalTransactions: number;
        totalRevenue: number;
    }>;
    getUsers(page?: number, limit?: number, search?: string): Promise<{
        users: {
            id: string;
            email: string;
            nickname: string;
            profileImage: string;
            department: string;
            university: string;
            entranceYear: number;
            mannerTemp: number;
            role: import("../users/entities/user.entity").UserRole;
            isVerified: boolean;
            isBanned: boolean;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    banUser(id: string, dto: BanUserDto): Promise<{
        message: string;
    }>;
    getReports(page?: number, limit?: number): Promise<{
        reports: never[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    handleReport(id: string, dto: HandleReportDto): Promise<{
        reportId: string;
        action: string;
        note: string | undefined;
        handledAt: string;
    }>;
}
export {};
