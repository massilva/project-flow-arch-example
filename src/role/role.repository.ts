import { Role } from './role.entity';

export interface RoleRepository {
  create(role: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>): Promise<Role>;
  findAll(): Promise<Role[]>;
  findById(id: string): Promise<Role | null>;
  update(id: string, role: Partial<Role>): Promise<Role>;
  delete(id: string): Promise<void>;
}

export const ROLE_REPOSITORY = 'ROLE_REPOSITORY';
