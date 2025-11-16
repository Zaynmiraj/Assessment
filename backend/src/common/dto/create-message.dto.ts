import { IsInt, IsString } from 'class-validator';

export class CreateMessageDto {
  @IsInt()
  chatId: number;

  @IsInt()
  senderId: number; // ID of the sender

  @IsString()
  content: string;

  @IsString()
  timestamp: string; // Timestamp of when the message is sent
}
