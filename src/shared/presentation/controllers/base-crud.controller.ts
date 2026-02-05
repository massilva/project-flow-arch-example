import {
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  Type,
} from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PaginationQueryDto } from '../dto/pagination-query.dto';
import { CrudService } from '../../application/crud-service.interface';
import { Public } from '../decorators/public.decorator';

export interface IBaseCrudController<T, CreateDto, UpdateDto> {
  create(createDto: CreateDto): Promise<T>;
  findAll(
    query: PaginationQueryDto,
  ): Promise<T[] | { data: T[]; total: number }>;
  findOne(id: string): Promise<T>;
  update(id: string, updateDto: UpdateDto): Promise<T>;
  remove(id: string): Promise<void>;
}

export function BaseCrudController<T, CreateDto, UpdateDto>(
  resourceName: string,
): Type<IBaseCrudController<T, CreateDto, UpdateDto>> {
  abstract class BaseController implements IBaseCrudController<
    T,
    CreateDto,
    UpdateDto
  > {
    constructor(
      protected readonly service: CrudService<T, CreateDto, UpdateDto>,
    ) {}

    @Post()
    @ApiOperation({ summary: `Create a new ${resourceName.toLowerCase()}` })
    @ApiResponse({
      status: 201,
      description: `The ${resourceName.toLowerCase()} has been successfully created.`,
    })
    async create(@Body() createDto: CreateDto): Promise<T> {
      return this.service.create(createDto);
    }

    @Public()
    @Get()
    @ApiOperation({
      summary: `List all ${resourceName.toLowerCase()}s with pagination`,
    })
    @ApiResponse({
      status: 200,
      description: `Return all ${resourceName.toLowerCase()}s.`,
    })
    async findAll(@Query() query: PaginationQueryDto) {
      return this.service.findAll(query);
    }

    @Get(':id')
    @ApiOperation({ summary: `Get a ${resourceName.toLowerCase()} by id` })
    @ApiResponse({
      status: 200,
      description: `Return the ${resourceName.toLowerCase()}.`,
    })
    @ApiResponse({ status: 404, description: `${resourceName} not found.` })
    async findOne(@Param('id') id: string): Promise<T> {
      return this.service.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: `Update a ${resourceName.toLowerCase()}` })
    @ApiResponse({
      status: 200,
      description: `The ${resourceName.toLowerCase()} has been successfully updated.`,
    })
    @ApiResponse({ status: 404, description: `${resourceName} not found.` })
    async update(
      @Param('id') id: string,
      @Body() updateDto: UpdateDto,
    ): Promise<T> {
      return this.service.update(id, updateDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: `Delete a ${resourceName.toLowerCase()}` })
    @ApiResponse({
      status: 204,
      description: `The ${resourceName.toLowerCase()} has been successfully deleted.`,
    })
    @ApiResponse({ status: 404, description: `${resourceName} not found.` })
    async remove(@Param('id') id: string): Promise<void> {
      return this.service.remove(id);
    }
  }

  return BaseController as unknown as Type<
    IBaseCrudController<T, CreateDto, UpdateDto>
  >;
}
