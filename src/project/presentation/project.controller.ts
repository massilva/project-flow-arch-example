import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { Project } from '../domain/entities/project.entity';
import { BaseCrudController } from '../../shared/presentation/controllers/base-crud.controller';
import { ProjectCrudService } from '../application/project-crud.service';

@ApiTags('projects')
@Controller('projects')
export class ProjectController extends BaseCrudController<
  Project,
  CreateProjectDto,
  UpdateProjectDto
>('Project') {
  constructor(private readonly projectCrudService: ProjectCrudService) {
    super(projectCrudService);
  }
}
