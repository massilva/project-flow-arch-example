import { Inject, Injectable } from '@nestjs/common';
import { Project } from '../../domain/entities/project.entity';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';
import { UseCase } from '../../../shared/application/use-case.interface';

export interface CreateProjectInput {
  name: string;
  type?: string;
  status?: string;
}

@Injectable()
export class CreateProjectUseCase implements UseCase<
  CreateProjectInput,
  Project
> {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(input: CreateProjectInput): Promise<Project> {
    return this.projectRepository.create({
      name: input.name,
      type: input.type ?? null,
      status: input.status ?? null,
    });
  }
}

export const CREATE_PROJECT_USE_CASE = 'CREATE_PROJECT_USE_CASE';
