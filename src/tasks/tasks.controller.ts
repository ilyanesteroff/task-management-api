import {
  Get,
  Put,
  Req,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Controller,
} from '@nestjs/common';
import type { Request } from 'express';
import { UpdateTaskDto } from 'src/tasks/dto/update-task.dto';
import { CreateTaskDto } from 'src/tasks/dto/create-task.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { TasksService } from 'src/tasks/tasks.service';
import { Task } from 'src/tasks/tasks.entity';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @UseGuards(JwtAuthGuard)
  @Post('create')
  async create(
    @Req() req: Request,
    @Body() body: CreateTaskDto,
  ): Promise<Task> {
    return this.tasksService.create(body, req.project);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Req() req: Request, @Param('id') id: string): Promise<Task> {
    return this.tasksService.findById(req.project, id);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  updateOne(
    @Req() req: Request,
    @Param('id') id: string,
    @Body() body: UpdateTaskDto,
  ): Promise<Task> {
    return this.tasksService.update(body, req.project, id);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  deleteOne(@Param('id') id: string) {
    return this.tasksService.delete(id);
  }
}
