import { Module } from '@nestjs/common';
import { ProjectController } from './presentation/project.controller';
import { PrismaService } from '../prisma.service';
import {
  CreateProjectUseCase,
  CREATE_PROJECT_USE_CASE,
} from './application/use-cases/create-project.use-case';
import {
  ListProjectsUseCase,
  LIST_PROJECTS_USE_CASE,
} from './application/use-cases/list-projects.use-case';
import {
  GetProjectUseCase,
  GET_PROJECT_USE_CASE,
} from './application/use-cases/get-project.use-case';
import {
  UpdateProjectUseCase,
  UPDATE_PROJECT_USE_CASE,
} from './application/use-cases/update-project.use-case';
import {
  DeleteProjectUseCase,
  DELETE_PROJECT_USE_CASE,
} from './application/use-cases/delete-project.use-case';
import { PrismaProjectRepository } from './infrastructure/repositories/prisma-project.repository';
import { PROJECT_REPOSITORY } from './domain/repositories/project.repository';
import { ProjectCrudService } from './application/project-crud.service';

@Module({
  controllers: [ProjectController],
  providers: [
    PrismaService,
    {
      provide: CREATE_PROJECT_USE_CASE,
      useClass: CreateProjectUseCase,
    },
    {
      provide: LIST_PROJECTS_USE_CASE,
      useClass: ListProjectsUseCase,
    },
    {
      provide: GET_PROJECT_USE_CASE,
      useClass: GetProjectUseCase,
    },
    {
      provide: UPDATE_PROJECT_USE_CASE,
      useClass: UpdateProjectUseCase,
    },
    {
      provide: DELETE_PROJECT_USE_CASE,
      useClass: DeleteProjectUseCase,
    },
    ProjectCrudService,
    {
      provide: PROJECT_REPOSITORY,
      useClass: PrismaProjectRepository,
    },
  ],
})
export class ProjectModule {}
