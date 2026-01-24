import { Module } from '@nestjs/common';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';
import { PrismaService } from '../prisma.service';
import { PrismaRoleRepository } from './infrastructure/prisma-role.repository';
import { ROLE_REPOSITORY } from './role.repository';

@Module({
  controllers: [RoleController],
  providers: [
    RoleService,
    PrismaService,
    {
      provide: ROLE_REPOSITORY,
      useClass: PrismaRoleRepository,
    },
  ],
})
export class RoleModule {}
