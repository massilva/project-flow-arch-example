import { Inject, Injectable } from '@nestjs/common';

import { CreateProjectDto } from '../presentation/dto/create-project.dto';
import { UpdateProjectDto } from '../presentation/dto/update-project.dto';
import { Project } from '../domain/entities/project.entity';
import {
  CREATE_PROJECT_USE_CASE,
  CreateProjectInput,
} from './use-cases/create-project.use-case';
import { LIST_PROJECTS_USE_CASE } from './use-cases/list-projects.use-case';
import { GET_PROJECT_USE_CASE } from './use-cases/get-project.use-case';
import {
  UPDATE_PROJECT_USE_CASE,
  UpdateProjectInput,
} from './use-cases/update-project.use-case';
import { DELETE_PROJECT_USE_CASE } from './use-cases/delete-project.use-case';
import { CrudService } from '../../shared/application/crud-service.interface';
import type { UseCase } from '../../shared/application/use-case.interface';
import { PaginationQueryDto } from '../../shared/presentation/dto/pagination-query.dto';

@Injectable()
export class ProjectCrudService implements CrudService<
  Project,
  CreateProjectDto,
  UpdateProjectDto
> {
  constructor(
    @Inject(CREATE_PROJECT_USE_CASE)
    private readonly createProjectUseCase: UseCase<CreateProjectInput, Project>,
    @Inject(LIST_PROJECTS_USE_CASE)
    private readonly listProjectsUseCase: UseCase<
      PaginationQueryDto | undefined,
      Project[]
    >,
    @Inject(GET_PROJECT_USE_CASE)
    private readonly getProjectUseCase: UseCase<string, Project>,
    @Inject(UPDATE_PROJECT_USE_CASE)
    private readonly updateProjectUseCase: UseCase<UpdateProjectInput, Project>,
    @Inject(DELETE_PROJECT_USE_CASE)
    private readonly deleteProjectUseCase: UseCase<string, void>,
  ) {}

  async create(createDto: CreateProjectDto): Promise<Project> {
    return this.createProjectUseCase.execute(createDto);
  }

  async findAll(query?: PaginationQueryDto): Promise<Project[]> {
    return this.listProjectsUseCase.execute(query);
  }

  async findOne(id: string): Promise<Project> {
    return this.getProjectUseCase.execute(id);
  }

  async update(id: string, updateDto: UpdateProjectDto): Promise<Project> {
    return this.updateProjectUseCase.execute({ id, ...updateDto });
  }

  async remove(id: string): Promise<void> {
    return this.deleteProjectUseCase.execute(id);
  }
}
