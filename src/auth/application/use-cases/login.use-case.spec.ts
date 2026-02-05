import { Test, TestingModule } from '@nestjs/testing';
import { LoginUseCase } from './login.use-case';
import {
  UserRepository,
  USER_REPOSITORY,
} from '../../domain/repositories/user.repository';
import { HashService } from '../../infrastructure/services/hash.service';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import { User, UserProps } from '../../domain/entities/user.entity';

describe('LoginUseCase', () => {
  let useCase: LoginUseCase;
  let userRepository: jest.Mocked<UserRepository>;
  let hashService: HashService;
  let jwtService: jest.Mocked<JwtService>;

  beforeEach(async () => {
    userRepository = {
      findByEmail: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
    } as unknown as jest.Mocked<UserRepository>;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LoginUseCase,
        HashService,
        {
          provide: JwtService,
          useValue: {
            signAsync: jest.fn().mockResolvedValue('mocked_token'),
          } as unknown as JwtService,
        },
        {
          provide: USER_REPOSITORY,
          useValue: userRepository,
        },
      ],
    }).compile();

    useCase = module.get<LoginUseCase>(LoginUseCase);
    hashService = module.get<HashService>(HashService);
    jwtService = module.get<JwtService>(
      JwtService,
    ) as unknown as jest.Mocked<JwtService>;
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should login successfully with valid credentials', async () => {
    const input = {
      email: 'test@example.com',
      password: 'password123',
    };

    const hashedPassword = await hashService.hash(input.password);
    const user = new User({
      id: '1',
      email: input.email,
      password: hashedPassword,
      name: 'Test User',
    } as UserProps);

    userRepository.findByEmail.mockResolvedValue(user);

    const result = await useCase.execute(input);

    expect(result).toHaveProperty('access_token');
    expect(result.user.email).toBe(input.email);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(jwtService.signAsync).toHaveBeenCalled();
  });

  it('should throw UnauthorizedException for invalid email', async () => {
    userRepository.findByEmail.mockResolvedValue(null);

    await expect(
      useCase.execute({ email: 'wrong@example.com', password: 'any' }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('should throw UnauthorizedException for invalid password', async () => {
    const user = new User({
      id: '1',
      email: 'test@example.com',
      password: 'hashed_password',
      name: 'Test User',
    } as UserProps);

    userRepository.findByEmail.mockResolvedValue(user);

    await expect(
      useCase.execute({
        email: 'test@example.com',
        password: 'wrong_password',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
