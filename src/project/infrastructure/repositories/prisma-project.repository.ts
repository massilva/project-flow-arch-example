/* eslint-disable @typescript-eslint/unbound-method */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service';
import { ProjectRepository } from '../../domain/repositories/project.repository';
import {
  Project,
  CreateProjectProps,
} from '../../domain/entities/project.entity';
import { ProjectMapper } from '../mappers/project.mapper';

@Injectable()
export class PrismaProjectRepository implements ProjectRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(project: CreateProjectProps): Promise<Project> {
    const created = await this.prisma.project.create({
      data: {
        name: project.name,
        type: project.type,
        status: project.status,
      },
    });
    return ProjectMapper.toDomain(created);
  }

  async findAll(): Promise<Project[]> {
    const projects = await this.prisma.project.findMany();
    return projects.map(ProjectMapper.toDomain);
  }

  async findById(id: string): Promise<Project | null> {
    const project = await this.prisma.project.findUnique({ where: { id } });
    return project ? ProjectMapper.toDomain(project) : null;
  }

  async update(id: string, project: Partial<Project>): Promise<Project> {
    const updated = await this.prisma.project.update({
      where: { id },
      data: {
        name: project.name,
        type: project.type,
        status: project.status,
      },
    });
    return ProjectMapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.project.delete({ where: { id } });
  }
}
