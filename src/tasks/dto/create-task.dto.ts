import { IsString, IsNumber, MinLength } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @MinLength(3)
  name: string;

  @IsString()
  @MinLength(3)
  description: string;

  @IsString()
  time: string;

  @IsNumber()
  deadline: number;
}
