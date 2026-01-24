import { Inject, Injectable } from '@nestjs/common';
import { UseCase } from '../../../shared/application/use-case.interface';
import { Project } from '../../domain/entities/project.entity';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';

@Injectable()
export class ListProjectsUseCase implements UseCase<void, Project[]> {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(): Promise<Project[]> {
    return this.projectRepository.findAll();
  }
}
