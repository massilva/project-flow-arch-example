import { Test, TestingModule } from '@nestjs/testing';
import { RoleService } from './role.service';
import { ROLE_REPOSITORY } from './role.repository';
import { Role } from './role.entity';

const mockRoleRepository = {
  create: jest.fn(),
  findAll: jest.fn(),
  findById: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe('RoleService', () => {
  let service: RoleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RoleService,
        {
          provide: ROLE_REPOSITORY,
          useValue: mockRoleRepository,
        },
      ],
    }).compile();

    service = module.get<RoleService>(RoleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a role', async () => {
      const dto = { name: 'Test', description: 'desc' };
      const expectedResult = new Role({
        id: '1',
        ...dto,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      mockRoleRepository.create.mockResolvedValue(expectedResult);

      const result = await service.create(dto);

      expect(result).toEqual(expectedResult);
      expect(mockRoleRepository.create).toHaveBeenCalledWith({
        ...dto,
        description: dto.description,
      });
    });
  });

  describe('findAll', () => {
    it('should return an array of roles', async () => {
      const result = [new Role({ id: '1', name: 'Test' })];
      mockRoleRepository.findAll.mockResolvedValue(result);

      expect(await service.findAll()).toEqual(result);
    });
  });

  describe('findOne', () => {
    it('should return a role by id', async () => {
      const result = new Role({ id: '1', name: 'Test' });
      mockRoleRepository.findById.mockResolvedValue(result);

      expect(await service.findOne('1')).toEqual(result);
    });

    it('should throw NotFoundException if role not found', async () => {
      mockRoleRepository.findById.mockResolvedValue(null);
      await expect(service.findOne('1')).rejects.toThrow(
        'Role with ID 1 not found',
      );
    });
  });
});
