import { IsInt, IsNumber, IsDate } from 'class-validator';

export class CreateTransactionDto {
  @IsInt()
  projectId: number;

  @IsInt()
  buyerId: number;

  @IsInt()
  sellerId: number;

  @IsNumber()
  amount: number;

  @IsDate()
  timestamp: Date;
}
