import { PrismaService } from '../prisma.service';
import { CreateMessageDto } from '../common/dto/create-message.dto';
export declare class MessagesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createMessageDto: CreateMessageDto): Promise<{
        id: number;
        timestamp: Date;
        chatId: number;
        content: string;
        senderId: number;
    }>;
    findByChatId(chatId: any): Promise<{
        id: number;
        timestamp: Date;
        chatId: number;
        content: string;
        senderId: number;
    }[]>;
}
