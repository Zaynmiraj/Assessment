import { PrismaService } from '../prisma.service';
import { CreateTransactionDto } from '../common/dto/create-transaction.dto';
export declare class TransactionsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createTransactionDto: CreateTransactionDto): Promise<{
        id: number;
        amount: number;
        timestamp: Date;
        projectId: number;
        buyerId: number;
        sellerId: number;
    }>;
    findByProjectId(projectId: any): Promise<{
        id: number;
        amount: number;
        timestamp: Date;
        projectId: number;
        buyerId: number;
        sellerId: number;
    }[]>;
}
