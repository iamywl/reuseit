import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { ProductsService } from '../products/products.service';
import { TransactionsService } from '../transactions/transactions.service';

@Injectable()
export class AdminService {
  constructor(
    private readonly usersService: UsersService,
    private readonly productsService: ProductsService,
    private readonly transactionsService: TransactionsService,
  ) {}

  async getDashboard() {
    const [totalUsers, totalProducts, totalTransactions, totalRevenue] =
      await Promise.all([
        this.usersService.countAll(),
        this.productsService.countAll(),
        this.transactionsService.countAll(),
        this.transactionsService.getTotalRevenue(),
      ]);

    return {
      totalUsers,
      totalProducts,
      totalTransactions,
      totalRevenue,
    };
  }

  async getUsers(page: number = 1, limit: number = 20, search?: string) {
    return this.usersService.findAll(page, limit, search);
  }

  async banUser(id: string, banned: boolean) {
    await this.usersService.banUser(id, banned);
    return { message: banned ? 'User banned successfully' : 'User unbanned successfully' };
  }

  async getReports(page: number = 1, limit: number = 20) {
    // Reports would typically come from a reports table
    // Returning placeholder structure
    return {
      reports: [],
      total: 0,
      page,
      totalPages: 0,
    };
  }

  async handleReport(id: string, data: { action: string; note?: string }) {
    return {
      reportId: id,
      action: data.action,
      note: data.note,
      handledAt: new Date().toISOString(),
    };
  }
}
