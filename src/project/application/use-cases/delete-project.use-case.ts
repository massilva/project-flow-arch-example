import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { UseCase } from '../../../shared/application/use-case.interface';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';

@Injectable()
export class DeleteProjectUseCase implements UseCase<string, void> {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const exists = await this.projectRepository.findById(id);
    if (!exists) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }
    await this.projectRepository.delete(id);
  }
}

export const DELETE_PROJECT_USE_CASE = 'DELETE_PROJECT_USE_CASE';
