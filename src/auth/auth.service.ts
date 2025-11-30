import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { User } from 'src/users/users.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validatePw(pw1: string, pw2: string) {
    return await bcrypt.compare(pw1, pw2);
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new NotFoundException('User not found');

    const isValidPw = await this.validatePw(password, user.password);

    if (isValidPw) {
      const { password, ...result } = user;
      return result;
    }

    return null;
  }

  async login(user: any) {
    const payload = {
      username: user.email,
      sub: user.id,
    };

    return this.jwtService.sign(payload);
  }

  async hashPassword(password: string) {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  async resetPassword({
    user,
    newPassword,
    prevPassword,
  }: {
    user: User;
    newPassword: string;
    prevPassword?: string;
  }) {
    if (prevPassword) {
      const isValidPw = await this.validatePw(prevPassword, user.password);

      if (!isValidPw) {
        throw new NotFoundException('Current password is invalid password');
      }
    }

    if (!prevPassword || newPassword !== prevPassword) {
      const hashed = await this.hashPassword(newPassword);
      await this.usersRepository.update(user.id, { password: hashed });
    }

    return { success: true };
  }
}
