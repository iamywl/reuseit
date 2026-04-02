import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 거래 목록 조회' })
  @ApiQuery({ name: 'role', required: false, enum: ['buyer', 'seller'] })
  @ApiResponse({ status: 200, description: '거래 목록' })
  async findAll(
    @Request() req: any,
    @Query('role') role: 'buyer' | 'seller' = 'buyer',
  ) {
    return this.transactionsService.findByUser(req.user.id, role);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '거래 생성 (에스크로 시작)' })
  @ApiResponse({ status: 201, description: '거래 생성 성공' })
  async create(
    @Request() req: any,
    @Body()
    body: {
      productId: string;
      sellerId: string;
      amount: number;
    },
  ) {
    return this.transactionsService.create({
      ...body,
      buyerId: req.user.id,
    });
  }

  @Patch(':id/escrow')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '에스크로 결제 (금액 예치)' })
  @ApiResponse({ status: 200, description: '에스크로 결제 완료' })
  async escrowPayment(@Param('id') id: string) {
    return this.transactionsService.escrowPayment(id);
  }

  @Patch(':id/schedule')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '거래 일정 확정' })
  @ApiResponse({ status: 200, description: '거래 일정 확정 완료' })
  async scheduleMeeting(
    @Param('id') id: string,
    @Body() body: { meetingLocation: string; meetingTime: string },
  ) {
    return this.transactionsService.scheduleMeeting(id, body);
  }

  @Patch(':id/complete')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '거래 완료 (에스크로 해제)' })
  @ApiResponse({ status: 200, description: '거래 완료' })
  async complete(@Param('id') id: string) {
    return this.transactionsService.complete(id);
  }

  @Patch(':id/cancel')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '거래 취소' })
  @ApiResponse({ status: 200, description: '거래 취소 완료' })
  async cancel(@Param('id') id: string) {
    return this.transactionsService.cancel(id);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '거래 상세 조회' })
  @ApiResponse({ status: 200, description: '거래 상세 정보' })
  async findOne(@Param('id') id: string) {
    return this.transactionsService.findOne(id);
  }
}
