import { Project as PrismaProject } from '@prisma/client';
import { Project } from '../../domain/entities/project.entity';

export class ProjectMapper {
  static toDomain(prismaProject: PrismaProject): Project {
    return new Project({
      id: prismaProject.id,
      name: prismaProject.name,
      type: prismaProject.type ?? undefined,
      status: prismaProject.status ?? undefined,
      createdAt: prismaProject.createdAt,
      updatedAt: prismaProject.updatedAt,
    });
  }
}
