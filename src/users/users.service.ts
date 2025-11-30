import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { User } from 'src/users/users.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  private async checkEmailAvailability({
    email,
    id,
  }: {
    email: string;
    id?: number;
  }) {
    const hasId = !!id;
    const output = { isAvailable: false, needVerification: false };
    const existing = await this.usersRepository.findOne({
      where: { email },
    });

    output.isAvailable = hasId ? !existing || existing.id === id : !existing;
    output.needVerification = hasId ? !existing : output.isAvailable;

    return output;
  }

  async create(user: CreateUserDto) {
    const { isAvailable: emailAvailable } = await this.checkEmailAvailability({
      email: user.email,
    });

    if (!emailAvailable) {
      throw new ConflictException('User with this email already exists');
    }

    const newUser = this.usersRepository.create(user);
    const res = await this.usersRepository.save(newUser);

    const { password, ...safeUser } = res;
    return safeUser;
  }

  findAll() {
    return this.usersRepository.find();
  }

  async findById(id: number) {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    return user;
  }

  async findByEmail(email: string): Promise<User | undefined> {
    const user = await this.usersRepository.findOne({
      where: { email },
      select: ['password', 'email'],
    });
    if (!user) throw new NotFoundException('User not found');

    return user;
  }

  async update(id: number, updateData: UpdateUserDto) {
    if (updateData.email) {
      const { isAvailable: emailAvailable } = await this.checkEmailAvailability(
        {
          email: updateData.email,
          id,
        },
      );

      if (!emailAvailable) {
        throw new ConflictException('User with this email already exists');
      }
    }

    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    await this.usersRepository.update(id, updateData);

    return Object.fromEntries(
      Object.entries(user).map(([key, _]) => [
        key,
        updateData[key] || user[key],
      ]),
    ) as User;
  }

  async remove(id: number): Promise<{ success: boolean }> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    await this.usersRepository.delete(id);

    return { success: true };
  }
}
