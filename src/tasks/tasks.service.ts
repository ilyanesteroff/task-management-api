import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Body, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProjectDto } from 'src/projects/dto/create-project.dto';
import { CreateTaskDto } from 'src/tasks/dto/create-task.dto';
import { UpdateTaskDto } from 'src/tasks/dto/update-task.dto';
import { Project } from 'src/projects/projects.entity';
import { Task } from 'src/tasks/tasks.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async findTaskOfProject(id: string, projectId: string) {
    const [task] = await this.taskRepository.find({
      where: { id, project: { id: projectId } },
    });

    if (!task) throw new NotFoundException('Task not found');

    return task;
  }

  async createTasksForProject(
    project: Project,
    data: CreateProjectDto['tasks'],
  ) {
    if (data.length > 0) {
      const tasks = data.map((taskDto) =>
        this.taskRepository.create({ ...taskDto, project }),
      );

      await this.taskRepository.save(tasks);
    }

    return [];
  }

  async findById(project: Project, id: string): Promise<Task> {
    return this.findTaskOfProject(id, project.id);
  }

  async create(@Body() body: CreateTaskDto, project: Project): Promise<Task> {
    const task = this.taskRepository.create({ ...body, project });

    return this.taskRepository.save(task);
  }

  async update(
    @Body() data: UpdateTaskDto,
    project: Project,
    id: string,
  ): Promise<Task> {
    const task = await this.findTaskOfProject(id, project.id);

    await this.taskRepository.update(id, data);

    return { ...task, ...data };
  }

  async delete(id: string) {
    return this.taskRepository.delete({ id });
  }
}
