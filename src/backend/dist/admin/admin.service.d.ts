import { UsersService } from '../users/users.service';
import { ProductsService } from '../products/products.service';
import { TransactionsService } from '../transactions/transactions.service';
export declare class AdminService {
    private readonly usersService;
    private readonly productsService;
    private readonly transactionsService;
    constructor(usersService: UsersService, productsService: ProductsService, transactionsService: TransactionsService);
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
    banUser(id: string, banned: boolean): Promise<{
        message: string;
    }>;
    getReports(page?: number, limit?: number): Promise<{
        reports: never[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    handleReport(id: string, data: {
        action: string;
        note?: string;
    }): Promise<{
        reportId: string;
        action: string;
        note: string | undefined;
        handledAt: string;
    }>;
}
