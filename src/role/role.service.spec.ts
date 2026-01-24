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
      const result = new Role({ id: '1', ...dto, createdAt: new Date(), updatedAt: new Date() });
      mockRoleRepository.create.mockResolvedValue(result);

      expect(await service.create(dto)).toEqual(result);
      expect(mockRoleRepository.create).toHaveBeenCalled();
    });
  });
});
