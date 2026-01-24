/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import { ListProjectsUseCase } from './list-projects.use-case';
import { PROJECT_REPOSITORY } from '../../domain/repositories/project.repository';
import type { ProjectRepository } from '../../domain/repositories/project.repository';
import { Project } from '../../domain/entities/project.entity';

describe('ListProjectsUseCase', () => {
  let useCase: ListProjectsUseCase;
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
        ListProjectsUseCase,
        {
          provide: PROJECT_REPOSITORY,
          useValue: repositoryMock,
        },
      ],
    }).compile();

    useCase = module.get<ListProjectsUseCase>(ListProjectsUseCase);
  });

  it('should return a list of projects', async () => {
    const projects = [new Project({ id: '1', name: 'Test' })];
    repositoryMock.findAll.mockResolvedValue(projects);

    expect(await useCase.execute()).toEqual(projects);
    expect(repositoryMock.findAll).toHaveBeenCalled();
  });
});
