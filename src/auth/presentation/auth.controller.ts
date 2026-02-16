import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { REGISTER_USE_CASE } from '../application/use-cases/register.use-case';
import {
  LoginOutput,
  LOGIN_USE_CASE,
  LoginInput,
} from '../application/use-cases/login.use-case';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Public } from '../../shared/presentation/decorators/public.decorator';
import type { UseCase } from '../../shared/application/use-case.interface';
import { CreateUserProps, User } from '../domain/entities/user.entity';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    @Inject(REGISTER_USE_CASE)
    private readonly registerUseCase: UseCase<CreateUserProps, User>,
    @Inject(LOGIN_USE_CASE)
    private readonly loginUseCase: UseCase<LoginInput, LoginOutput>,
  ) {}

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User successfully registered' })
  @ApiResponse({ status: 409, description: 'User already exists' })
  async register(@Body() registerDto: RegisterDto) {
    const user = await this.registerUseCase.execute(registerDto);
    return user.toJSON();
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login with credentials' })
  @ApiResponse({ status: 200, description: 'User successfully logged in' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() loginDto: LoginDto): Promise<LoginOutput> {
    return this.loginUseCase.execute(loginDto);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Logout (client-side implementation)' })
  @ApiResponse({ status: 200, description: 'Successfully logged out' })
  logout() {
    return { message: 'Successfully logged out' };
  }
}
