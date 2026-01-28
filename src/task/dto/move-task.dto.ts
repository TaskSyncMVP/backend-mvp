import { IsDateString, IsString } from 'class-validator';

export class MoveTaskDto {
  @IsString()
  @IsDateString()
  targetDate: string;
}