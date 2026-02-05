import { Controller } from '@nestjs/common';
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { ApiTags } from '@nestjs/swagger';
import { BaseCrudController } from '../shared/presentation/controllers/base-crud.controller';
import { Role } from './role.entity';

@ApiTags('roles')
@Controller('roles')
export class RoleController extends BaseCrudController<
  Role,
  CreateRoleDto,
  UpdateRoleDto
>('Role') {
  constructor(private readonly roleService: RoleService) {
    super(roleService);
  }
}
