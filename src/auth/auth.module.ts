import { Module, Global } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './presentation/auth.controller';
import {
  RegisterUseCase,
  REGISTER_USE_CASE,
} from './application/use-cases/register.use-case';
import {
  LoginUseCase,
  LOGIN_USE_CASE,
} from './application/use-cases/login.use-case';
import { PrismaUserRepository } from './infrastructure/repositories/prisma-user.repository';
import { USER_REPOSITORY } from './domain/repositories/user.repository';
import { HashService } from './infrastructure/services/hash.service';
import { PrismaService } from '../prisma.service';
import { AuthGuard } from './infrastructure/guards/auth.guard';
import { APP_GUARD } from '@nestjs/core';

@Global()
@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [
    PrismaService,
    {
      provide: REGISTER_USE_CASE,
      useClass: RegisterUseCase,
    },
    {
      provide: LOGIN_USE_CASE,
      useClass: LoginUseCase,
    },
    HashService,
    {
      provide: USER_REPOSITORY,
      useClass: PrismaUserRepository,
    },
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
  exports: [USER_REPOSITORY, HashService],
})
export class AuthModule {}
