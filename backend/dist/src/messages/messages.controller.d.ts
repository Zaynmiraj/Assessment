import { MessagesService } from './messages.service';
import { CreateMessageDto } from '../common/dto/create-message.dto';
export declare class MessagesController {
    private readonly messagesService;
    constructor(messagesService: MessagesService);
    create(createMessageDto: CreateMessageDto): Promise<{
        id: number;
        timestamp: Date;
        chatId: number;
        content: string;
        senderId: number;
    }>;
    findByChatId(chatId: number): Promise<{
        id: number;
        timestamp: Date;
        chatId: number;
        content: string;
        senderId: number;
    }[]>;
}
