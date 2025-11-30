import { Type } from 'class-transformer';
import {
  IsArray,
  IsString,
  MinLength,
  ArrayMinSize,
  ValidateNested,
} from 'class-validator';
import { CreateTaskDto } from 'src/tasks/dto/create-task.dto';

export class CreateProjectDto {
  @IsString()
  @MinLength(6)
  name: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateTaskDto)
  tasks: CreateTaskDto[];
}
