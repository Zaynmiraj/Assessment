import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from '../common/dto/create-transaction.dto';
export declare class TransactionsController {
    private readonly transactionsService;
    constructor(transactionsService: TransactionsService);
    create(createTransactionDto: CreateTransactionDto): Promise<{
        id: number;
        amount: number;
        timestamp: Date;
        projectId: number;
        buyerId: number;
        sellerId: number;
    }>;
    findByProjectId(projectId: number): Promise<{
        id: number;
        amount: number;
        timestamp: Date;
        projectId: number;
        buyerId: number;
        sellerId: number;
    }[]>;
}
