import { CreateRoleProps, Role } from './role.entity';
import { PaginationQueryDto } from '../shared/presentation/dto/pagination-query.dto';

export interface RoleRepository {
  create(role: CreateRoleProps): Promise<Role>;
  findAll(query?: PaginationQueryDto): Promise<Role[]>;
  findById(id: string): Promise<Role | null>;
  update(id: string, role: Partial<Role>): Promise<Role>;
  delete(id: string): Promise<void>;
}

export const ROLE_REPOSITORY = 'ROLE_REPOSITORY';
