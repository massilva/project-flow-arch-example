import { Injectable, Inject, ConflictException } from '@nestjs/common';
import { UseCase } from '../../../shared/application/use-case.interface';
import { CreateUserProps, User } from '../../domain/entities/user.entity';
import type { UserRepository } from '../../domain/repositories/user.repository';
import { USER_REPOSITORY } from '../../domain/repositories/user.repository';
import { HashService } from '../../infrastructure/services/hash.service';

@Injectable()
export class RegisterUseCase implements UseCase<CreateUserProps, User> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    private readonly hashService: HashService,
  ) {}

  async execute(props: CreateUserProps): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(props.email);
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const hashedPassword = await this.hashService.hash(props.password);

    return this.userRepository.create({
      ...props,
      password: hashedPassword,
    });
  }
}

export const REGISTER_USE_CASE = 'REGISTER_USE_CASE';
