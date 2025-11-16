import { IsInt, IsString } from 'class-validator';

export class CreateGroupChatDto {
  @IsInt()
  projectId: number;

  @IsString()
  mlsId: string; // MLS ID or Property ID

  @IsString()
  createdAt: string; // Date and time when the chat is created
}
