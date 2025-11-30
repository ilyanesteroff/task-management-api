import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProjectDto } from 'src/projects/dto/create-project.dto';
import { UpdateProjectDto } from 'src/projects/dto/update-project.dto';
import { Project } from 'src/projects/projects.entity';
import { User } from 'src/users/users.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
  ) {}

  async findProjectWithOwner(id: string, user: User) {
    const [project] = await this.projectRepository.find({
      where: { id, user: { id: user.id } },
    });

    if (!project) throw new NotFoundException('Project not found');

    return project;
  }

  async create(dto: CreateProjectDto, user: User) {
    const project = this.projectRepository.create({ name: dto.name, user });
    const savedProject = await this.projectRepository.save(project);

    return savedProject;
  }

  async findById(id: string, user: User) {
    return this.findProjectWithOwner(id, user);
  }

  async update(id: string, data: UpdateProjectDto, user: User) {
    const project = await this.findProjectWithOwner(id, user);
    await this.projectRepository.update(id, data);

    return Object.fromEntries(
      Object.entries(project).map(([key, _]) => [
        key,
        data[key] || project[key],
      ]),
    ) as Project;
  }

  async remove(id: string, user: User) {
    await this.findProjectWithOwner(id, user);

    return this.usersRepository.delete(id);
  }
}
