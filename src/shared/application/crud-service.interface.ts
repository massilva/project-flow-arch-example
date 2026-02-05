import { PaginationQueryDto } from '../presentation/dto/pagination-query.dto';

export interface CrudService<T, CreateDto, UpdateDto> {
  create(createDto: CreateDto): Promise<T>;
  findAll(
    query?: PaginationQueryDto,
  ): Promise<T[] | { data: T[]; total: number }>;
  findOne(id: string): Promise<T>;
  update(id: string, updateDto: UpdateDto): Promise<T>;
  remove(id: string): Promise<void>;
}
