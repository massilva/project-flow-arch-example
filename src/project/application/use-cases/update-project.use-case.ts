import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Project } from '../../domain/entities/project.entity';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';
import { UseCase } from '../../../shared/application/use-case.interface';

export interface UpdateProjectInput {
  id: string;
  name?: string;
  type?: string;
  status?: string;
}

@Injectable()
export class UpdateProjectUseCase implements UseCase<
  UpdateProjectInput,
  Project
> {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(input: UpdateProjectInput): Promise<Project> {
    const exists = await this.projectRepository.findById(input.id);
    if (!exists) {
      throw new NotFoundException(`Project with ID ${input.id} not found`);
    }

    return this.projectRepository.update(input.id, {
      name: input.name,
      type: input.type,
      status: input.status,
    });
  }
}

export const UPDATE_PROJECT_USE_CASE = 'UPDATE_PROJECT_USE_CASE';
