import { Module } from '@nestjs/common';
import { ProjectController } from './presentation/project.controller';
import { PrismaService } from '../prisma.service';
import { CreateProjectUseCase } from './application/use-cases/create-project.use-case';
import { ListProjectsUseCase } from './application/use-cases/list-projects.use-case';
import { GetProjectUseCase } from './application/use-cases/get-project.use-case';
import { UpdateProjectUseCase } from './application/use-cases/update-project.use-case';
import { DeleteProjectUseCase } from './application/use-cases/delete-project.use-case';
import { PrismaProjectRepository } from './infrastructure/repositories/prisma-project.repository';
import { PROJECT_REPOSITORY } from './domain/repositories/project.repository';
import { ProjectCrudService } from './application/project-crud.service';

@Module({
  controllers: [ProjectController],
  providers: [
    PrismaService,
    CreateProjectUseCase,
    ListProjectsUseCase,
    GetProjectUseCase,
    UpdateProjectUseCase,
    DeleteProjectUseCase,
    ProjectCrudService,
    {
      provide: PROJECT_REPOSITORY,
      useClass: PrismaProjectRepository,
    },
  ],
})
export class ProjectModule {}
