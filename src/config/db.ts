import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Project } from 'src/projects/projects.entity';
import { User } from 'src/users/users.entity';
import { Task } from 'src/tasks/tasks.entity';

export const DBModule = TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    type: 'postgres',
    entities: [User, Task, Project],
    host: config.get<string>('database.host'),
    port: config.get<number>('database.port'),
    database: config.get<string>('database.name'),
    username: config.get<string>('database.username'),
    password: config.get<string>('database.password'),
    synchronize: config.get<string>('app.NODE_ENV') !== 'production',
  }),
});
