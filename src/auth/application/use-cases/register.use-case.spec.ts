import { Test, TestingModule } from '@nestjs/testing';
import { RegisterUseCase } from './register.use-case';
import {
  UserRepository,
  USER_REPOSITORY,
} from '../../domain/repositories/user.repository';
import { HashService } from '../../infrastructure/services/hash.service';
import { ConflictException } from '@nestjs/common';
import { User, UserProps } from '../../domain/entities/user.entity';

describe('RegisterUseCase', () => {
  let useCase: RegisterUseCase;
  let userRepository: jest.Mocked<UserRepository>;

  beforeEach(async () => {
    userRepository = {
      findByEmail: jest.fn(),
      create: jest.fn(),
      findById: jest.fn(),
    } as unknown as jest.Mocked<UserRepository>;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RegisterUseCase,
        HashService,
        {
          provide: USER_REPOSITORY,
          useValue: userRepository,
        },
      ],
    }).compile();

    useCase = module.get<RegisterUseCase>(RegisterUseCase);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should register a new user successfully', async () => {
    const props = {
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User',
    };

    userRepository.findByEmail.mockResolvedValue(null);
    userRepository.create.mockImplementation((data) =>
      Promise.resolve(new User({ id: '1', ...data } as UserProps)),
    );

    const result = await useCase.execute(props);

    expect(result).toBeInstanceOf(User);
    expect(result.email).toBe(props.email);
    expect(result.password).not.toBe(props.password); // Should be hashed
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(userRepository.create).toHaveBeenCalled();
  });

  it('should throw ConflictException if user already exists', async () => {
    const props = {
      email: 'existing@example.com',
      password: 'password123',
      name: 'Existing User',
    };

    const existingUser = new User({ id: '1', ...props } as UserProps);
    userRepository.findByEmail.mockResolvedValue(existingUser);

    await expect(useCase.execute(props)).rejects.toThrow(ConflictException);
  });
});
