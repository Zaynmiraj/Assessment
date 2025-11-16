import { Controller, Post, Body } from '@nestjs/common';
import { GroupChatsService } from './group-chats.service';
import { CreateGroupChatDto } from '../common/dto/create-group-chat.dto';

@Controller('group-chats')
export class GroupChatsController {
  constructor(private readonly groupChatsService: GroupChatsService) {}

  @Post()
  create(@Body() createGroupChatDto: CreateGroupChatDto) {
    return this.groupChatsService.create(createGroupChatDto);
  }
}
