import { PrismaService } from '../prisma.service';
import { CreateGroupChatDto } from '../common/dto/create-group-chat.dto';
export declare class GroupChatsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createGroupChatDto: CreateGroupChatDto): Promise<{
        id: number;
        projectId: number;
        mlsId: string;
        createdAt: Date;
    }>;
}
