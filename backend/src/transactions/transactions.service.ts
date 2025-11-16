import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateTransactionDto } from '../common/dto/create-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async create(createTransactionDto: CreateTransactionDto) {
    return this.prisma.transaction.create({
      data: createTransactionDto,
    });
  }

  async findByProjectId(projectId) {
    return this.prisma.transaction.findMany({
      where: { projectId: parseInt(projectId) },
      include: {
        buyer: true,
        seller: true,
      },
    });
  }
}
