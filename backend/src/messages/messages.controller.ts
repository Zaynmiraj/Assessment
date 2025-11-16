import { Controller, Post, Get, Body, Query } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from '../common/dto/create-message.dto';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  create(@Body() createMessageDto: CreateMessageDto) {
    return this.messagesService.create(createMessageDto);
  }

  @Get()
  findByChatId(@Query('chatId') chatId: number) {
    return this.messagesService.findByChatId(chatId);
  }
}
