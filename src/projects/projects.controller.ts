import {
  Put,
  Req,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Controller,
} from '@nestjs/common';
import type { Request } from 'express';
import { CreateProjectDto } from 'src/projects/dto/create-project.dto';
import { UpdateProjectDto } from 'src/projects/dto/update-project.dto';
import { ProjectsService } from 'src/projects/projects.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { TasksService } from 'src/tasks/tasks.service';
import { Project } from 'src/projects/projects.entity';

@Controller('projects')
export class ProjectsController {
  constructor(
    private readonly projectsService: ProjectsService,
    private readonly tasksService: TasksService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('create')
  async create(
    @Req() req: Request,
    @Body() body: CreateProjectDto,
  ): Promise<Project> {
    const project = await this.projectsService.create(body, req.user!);
    const tasks = await this.tasksService.createTasksForProject(
      project,
      body.tasks,
    );

    return { ...project, tasks };
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Req() req: Request, @Param('id') id: string): Promise<Project> {
    return this.projectsService.findById(id, req.user!);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  updateOne(
    @Req() req: Request,
    @Param('id') id: string,
    @Body() body: UpdateProjectDto,
  ): Promise<Project> {
    return this.projectsService.update(id, body, req.user!);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteOne(@Req() req: Request, @Param('id') id: string) {
    return this.projectsService.remove(id, req.user!);
  }
}
