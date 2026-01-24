/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import { DeleteProjectUseCase } from './delete-project.use-case';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';
import { Project } from '../../domain/entities/project.entity';
import { NotFoundException } from '@nestjs/common';

describe('DeleteProjectUseCase', () => {
  let useCase: DeleteProjectUseCase;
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
        DeleteProjectUseCase,
        {
          provide: PROJECT_REPOSITORY,
          useValue: repositoryMock,
        },
      ],
    }).compile();

    useCase = module.get<DeleteProjectUseCase>(DeleteProjectUseCase);
  });

  it('should delete a project', async () => {
    const existing = new Project({ id: '1', name: 'Test' });
    repositoryMock.findById.mockResolvedValue(existing);

    await useCase.execute('1');
    expect(repositoryMock.findById).toHaveBeenCalledWith('1');
    expect(repositoryMock.delete).toHaveBeenCalledWith('1');
  });

  it('should throw NotFoundException if project not found', async () => {
    repositoryMock.findById.mockResolvedValue(null);
    await expect(useCase.execute('1')).rejects.toThrow(NotFoundException);
  });
});
