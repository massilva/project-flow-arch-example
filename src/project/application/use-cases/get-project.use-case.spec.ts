/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import { GetProjectUseCase } from './get-project.use-case';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';
import { Project } from '../../domain/entities/project.entity';
import { NotFoundException } from '@nestjs/common';

describe('GetProjectUseCase', () => {
  let useCase: GetProjectUseCase;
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
        GetProjectUseCase,
        {
          provide: PROJECT_REPOSITORY,
          useValue: repositoryMock,
        },
      ],
    }).compile();

    useCase = module.get<GetProjectUseCase>(GetProjectUseCase);
  });

  it('should return a project if found', async () => {
    const project = new Project({ id: '1', name: 'Test' });
    repositoryMock.findById.mockResolvedValue(project);

    expect(await useCase.execute('1')).toEqual(project);
    expect(repositoryMock.findById).toHaveBeenCalledWith('1');
  });

  it('should throw NotFoundException if not found', async () => {
    repositoryMock.findById.mockResolvedValue(null);
    await expect(useCase.execute('1')).rejects.toThrow(NotFoundException);
  });
});
