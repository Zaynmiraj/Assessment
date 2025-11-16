import { Module } from '@nestjs/common';
import { GroupChatsService } from './group-chats.service';
import { GroupChatsController } from './group-chats.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [GroupChatsController],
  providers: [GroupChatsService, PrismaService],
})
export class GroupChatsModule {}
