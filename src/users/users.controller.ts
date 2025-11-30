import {
  Req,
  Res,
  Put,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Controller,
  ParseIntPipe,
} from '@nestjs/common';
import type { Response, Request } from 'express';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { LoginUserDto } from 'src/users/dto/login-user.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UsersService } from 'src/users/users.service';
import { AuthService } from 'src/auth/auth.service';
import { ensureOwnership } from 'src/auth/utils';
import { User } from 'src/users/users.entity';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly authService: AuthService,
  ) {}

  @Post('create')
  async create(@Body() body: CreateUserDto): Promise<Omit<User, 'password'>> {
    const hashedPassword = await this.authService.hashPassword(body.password);
    return this.usersService.create({ ...body, password: hashedPassword });
  }

  @Post('login')
  async login(@Res() res: Response, @Body() body: LoginUserDto) {
    const user = await this.authService.validateUser(body.email, body.password);

    if (!user) return { message: 'Invalid credentials' };

    const accessToken = await this.authService.login(user);

    res.cookie('access_token', accessToken, {
      secure: true,
      httpOnly: true,
      sameSite: 'none',
      maxAge: 1000 * 60 * 60,
    });

    return res.send({ success: true, accessToken });
  }

  @Get()
  findAll(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<User> {
    return this.usersService.findById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateUserDto,
  ): Promise<User> {
    ensureOwnership(req, id);

    return this.usersService.update(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Req() req: Request, @Param('id', ParseIntPipe) id: number) {
    ensureOwnership(req, id);

    return this.usersService.remove(id);
  }
}
