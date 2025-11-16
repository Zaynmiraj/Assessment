import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateGroupChatDto } from '../common/dto/create-group-chat.dto';

@Injectable()
export class GroupChatsService {
  constructor(private prisma: PrismaService) {}

  async create(createGroupChatDto: CreateGroupChatDto) {
    return this.prisma.groupChat.create({
      data: createGroupChatDto,
    });
  }
}
