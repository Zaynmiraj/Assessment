import { IsString, IsInt } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsInt()
  createdById: number; // ID of the user who created the project
}
