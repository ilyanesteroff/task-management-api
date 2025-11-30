import { PartialType } from '@nestjs/mapped-types';
import { IsEmail, IsString, IsOptional, Validate } from 'class-validator';
import { HasAtLeastOneDefined } from 'src/users/validators/has-at-least-one-defined.validator';
import { CreateUserDto } from 'src/users/dto/create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @Validate(HasAtLeastOneDefined)
  _atLeastOne!: true;
}
