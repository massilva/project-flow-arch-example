import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { UseCase } from '../../../shared/application/use-case.interface';
import { Project } from '../../domain/entities/project.entity';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';

@Injectable()
export class GetProjectUseCase implements UseCase<string, Project> {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(id: string): Promise<Project> {
    const project = await this.projectRepository.findById(id);
    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }
    return project;
  }
}

export const GET_PROJECT_USE_CASE = 'GET_PROJECT_USE_CASE';
