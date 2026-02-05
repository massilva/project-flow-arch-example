import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { RoleRepository } from '../role.repository';
import { CreateRoleProps, Role } from '../role.entity';
import { PaginationQueryDto } from '../../shared/presentation/dto/pagination-query.dto';

@Injectable()
export class PrismaRoleRepository implements RoleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(role: CreateRoleProps): Promise<Role> {
    const created = await this.prisma.role.create({
      data: {
        name: role.name,
        description: role.description,
      },
    });
    return new Role(created);
  }

  async findAll(query?: PaginationQueryDto): Promise<Role[]> {
    const {
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      orderBy = 'desc',
    } = query || {};
    const roles = await this.prisma.role.findMany({
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        [sortBy]: orderBy,
      },
    });
    return roles.map((r: Partial<Role>) => new Role(r));
  }

  async findById(id: string): Promise<Role | null> {
    const role = await this.prisma.role.findUnique({ where: { id } });
    return role ? new Role(role) : null;
  }

  async update(id: string, role: Partial<Role>): Promise<Role> {
    const updated = await this.prisma.role.update({
      where: { id },
      data: {
        name: role.name,
        description: role.description,
      },
    });
    return new Role(updated as Partial<Role>);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.role.delete({ where: { id } });
  }
}
