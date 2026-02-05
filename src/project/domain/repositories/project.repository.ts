import { PaginationQueryDto } from '../../../shared/presentation/dto/pagination-query.dto';
import { Project, CreateProjectProps } from '../entities/project.entity';

export interface ProjectRepository {
  create(project: CreateProjectProps): Promise<Project>;
  findAll(query?: PaginationQueryDto): Promise<Project[]>;
  findById(id: string): Promise<Project | null>;
  update(id: string, project: Partial<Project>): Promise<Project>;
  delete(id: string): Promise<void>;
}

export const PROJECT_REPOSITORY = 'PROJECT_REPOSITORY';
