import { Injectable } from '@nestjs/common';
import { CreateProjectDto } from '../presentation/dto/create-project.dto';
import { UpdateProjectDto } from '../presentation/dto/update-project.dto';
import { Project } from '../domain/entities/project.entity';
import { CreateProjectUseCase } from './use-cases/create-project.use-case';
import { ListProjectsUseCase } from './use-cases/list-projects.use-case';
import { GetProjectUseCase } from './use-cases/get-project.use-case';
import { UpdateProjectUseCase } from './use-cases/update-project.use-case';
import { DeleteProjectUseCase } from './use-cases/delete-project.use-case';
import { CrudService } from '../../shared/application/crud-service.interface';
import { PaginationQueryDto } from '../../shared/presentation/dto/pagination-query.dto';

@Injectable()
export class ProjectCrudService implements CrudService<
  Project,
  CreateProjectDto,
  UpdateProjectDto
> {
  constructor(
    private readonly createProjectUseCase: CreateProjectUseCase,
    private readonly listProjectsUseCase: ListProjectsUseCase,
    private readonly getProjectUseCase: GetProjectUseCase,
    private readonly updateProjectUseCase: UpdateProjectUseCase,
    private readonly deleteProjectUseCase: DeleteProjectUseCase,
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
