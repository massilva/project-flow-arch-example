import { Inject, Injectable } from '@nestjs/common';
import { UseCase } from '../../../shared/application/use-case.interface';
import { Project } from '../../domain/entities/project.entity';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';
import { PaginationQueryDto } from '../../../shared/presentation/dto/pagination-query.dto';

@Injectable()
export class ListProjectsUseCase implements UseCase<
  PaginationQueryDto | undefined,
  Project[]
> {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(query?: PaginationQueryDto): Promise<Project[]> {
    return this.projectRepository.findAll(query);
  }
}

export const LIST_PROJECTS_USE_CASE = 'LIST_PROJECTS_USE_CASE';
