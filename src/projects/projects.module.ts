import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectsController } from 'src/projects/projects.controller';
import { ProjectsService } from 'src/projects/projects.service';
import { Project } from 'src/projects/projects.entity';
import { TasksService } from 'src/tasks/tasks.service';
import { Task } from 'src/tasks/tasks.entity';
import { User } from 'src/users/users.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Project, Task])],
  controllers: [ProjectsController],
  providers: [ProjectsService, TasksService],
  exports: [ProjectsService],
})
export class ProjectsModule {}
