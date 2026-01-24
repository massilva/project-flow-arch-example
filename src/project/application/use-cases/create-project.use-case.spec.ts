/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import {
  CreateProjectUseCase,
  CreateProjectInput,
} from './create-project.use-case';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';
import { Project } from '../../domain/entities/project.entity';

describe('CreateProjectUseCase', () => {
  let useCase: CreateProjectUseCase;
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
        CreateProjectUseCase,
        {
          provide: PROJECT_REPOSITORY,
          useValue: repositoryMock,
        },
      ],
    }).compile();

    useCase = module.get<CreateProjectUseCase>(CreateProjectUseCase);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should create a project', async () => {
    const input: CreateProjectInput = { name: 'Test', type: 'Dev' };
    const expectedProject = new Project({
      id: '1',
      name: 'Test',
      type: 'Dev',
      status: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    repositoryMock.create.mockResolvedValue(expectedProject);

    const result = await useCase.execute(input);

    expect(result).toEqual(expectedProject);
    expect(repositoryMock.create).toHaveBeenCalledWith({
      name: input.name,
      type: input.type,
      status: null,
    });
  });
});
