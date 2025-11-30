import {
  Injectable,
  NestMiddleware,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Request, Response, NextFunction } from 'express';
import { Project } from 'src/projects/projects.entity';

@Injectable()
export class ProjectMiddleware implements NestMiddleware {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const projectId = req.header('Project-ID');
    if (!projectId)
      throw new BadRequestException('Project-ID header is required');

    const user = req.user!;

    const project = await this.projectRepository.findOne({
      where: { id: projectId, user: { id: user.id } },
    });

    if (!project) throw new NotFoundException('Project not found');

    req.project = project;

    next();
  }
}
