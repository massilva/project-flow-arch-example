import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { RoleRepository } from '../role.repository';
import { Role } from '../role.entity';

@Injectable()
export class PrismaRoleRepository implements RoleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(role: Role): Promise<Role> {
    const created = await this.prisma.role.create({
      data: {
        id: role.id,
        name: role.name,
        description: role.description,
        createdAt: role.createdAt, // usually handled by db default but we can pass it
      },
    });
    return new Role(created);
  }

  async findAll(): Promise<Role[]> {
    const roles = await this.prisma.role.findMany();
    return roles.map((r) => new Role(r));
  }

  async findById(id: string): Promise<Role | null> {
    const role = await this.prisma.role.findUnique({ where: { id } });
    return role ? new Role(role) : null;
  }

  async update(id: string, role: Partial<Role>): Promise<Role> {
    const updated = await this.prisma.role.update({
      where: { id },
      data: {
        ...role,
      },
    });
    return new Role(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.role.delete({ where: { id } });
  }
}
