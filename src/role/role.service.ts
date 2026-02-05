import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ROLE_REPOSITORY } from './role.repository';
import type { RoleRepository } from './role.repository';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './role.entity';
import { CrudService } from '../shared/application/crud-service.interface';
import { PaginationQueryDto } from '../shared/presentation/dto/pagination-query.dto';

@Injectable()
export class RoleService implements CrudService<
  Role,
  CreateRoleDto,
  UpdateRoleDto
> {
  constructor(
    @Inject(ROLE_REPOSITORY)
    private readonly roleRepository: RoleRepository,
  ) {}

  async create(createRoleDto: CreateRoleDto): Promise<Role> {
    return this.roleRepository.create({
      ...createRoleDto,
      description: createRoleDto.description ?? null,
    });
  }

  async findAll(query?: PaginationQueryDto): Promise<Role[]> {
    return this.roleRepository.findAll(query);
  }

  async findOne(id: string): Promise<Role> {
    const role = await this.roleRepository.findById(id);
    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }
    return role;
  }

  async update(id: string, updateRoleDto: UpdateRoleDto): Promise<Role> {
    await this.findOne(id); // Ensure exists
    return this.roleRepository.update(id, updateRoleDto);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // Ensure exists
    await this.roleRepository.delete(id);
  }
}
