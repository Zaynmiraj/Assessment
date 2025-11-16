import { GroupChatsService } from './group-chats.service';
import { CreateGroupChatDto } from '../common/dto/create-group-chat.dto';
export declare class GroupChatsController {
    private readonly groupChatsService;
    constructor(groupChatsService: GroupChatsService);
    create(createGroupChatDto: CreateGroupChatDto): Promise<{
        id: number;
        projectId: number;
        mlsId: string;
        createdAt: Date;
    }>;
}
