import { User, CreateUserProps } from '../entities/user.entity';

export interface UserRepository {
  create(user: CreateUserProps): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
}

export const USER_REPOSITORY = 'USER_REPOSITORY';
