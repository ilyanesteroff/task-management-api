import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersController } from 'src/users/users.controller';
import { TasksController } from 'src/tasks/tasks.controller';
import { ProjectsController } from 'src/projects/projects.controller';
import { ProjectsModule } from 'src/projects/projects.module';
import { UsersModule } from 'src/users/users.module';
import { TasksModule } from 'src/tasks/tasks.module';
import { AuthModule } from 'src/auth/auth.module';
import { DBModule } from 'src/config/db';
import { config } from 'src/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [config],
      isGlobal: true,
      envFilePath: '.env',
    }),
    ProjectsModule,
    UsersModule,
    TasksModule,
    AuthModule,
    DBModule,
  ],
  controllers: [UsersController, TasksController, ProjectsController],
  providers: [],
})
export class AppModule {}
