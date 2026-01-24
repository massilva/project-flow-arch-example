/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import {
  UpdateProjectUseCase,
  UpdateProjectInput,
} from './update-project.use-case';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';
import { Project } from '../../domain/entities/project.entity';
import { NotFoundException } from '@nestjs/common';

describe('UpdateProjectUseCase', () => {
  let useCase: UpdateProjectUseCase;
  let repositoryMock: jest.Mocked<ProjectRepository>;

  beforeEach(async () => {
    repositoryMock = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UpdateProjectUseCase,
        {
          provide: PROJECT_REPOSITORY,
          useValue: repositoryMock,
        },
      ],
    }).compile();

    useCase = module.get<UpdateProjectUseCase>(UpdateProjectUseCase);
  });

  it('should update a project', async () => {
    const input: UpdateProjectInput = { id: '1', name: 'Updated' };
    const existing = new Project({ id: '1', name: 'Old' });
    const updated = new Project({ id: '1', name: 'Updated' });

    repositoryMock.findById.mockResolvedValue(existing);
    repositoryMock.update.mockResolvedValue(updated);

    expect(await useCase.execute(input)).toEqual(updated);
    expect(repositoryMock.findById).toHaveBeenCalledWith('1');
    expect(repositoryMock.update).toHaveBeenCalledWith('1', {
      name: 'Updated',
      status: undefined,
      type: undefined,
    });
  });

  it('should throw NotFoundException if project not found', async () => {
    repositoryMock.findById.mockResolvedValue(null);
    await expect(useCase.execute({ id: '1' })).rejects.toThrow(
      NotFoundException,
    );
  });
});
