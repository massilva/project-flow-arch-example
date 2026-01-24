import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({
    example: 'My Awesome Project',
    description: 'Name of the project',
  })
  @IsString({ message: 'O nome deve ser uma string' })
  @IsNotEmpty({ message: 'O nome não pode ser vazio' })
  @MaxLength(100, { message: 'O nome deve ter no máximo 100 caracteres' })
  name: string;

  @ApiPropertyOptional({
    example: 'Development',
    description: 'Type of the project',
  })
  @IsString({ message: 'O tipo deve ser uma string' })
  @IsOptional()
  @MaxLength(50, { message: 'O tipo deve ter no máximo 50 caracteres' })
  type?: string;

  @ApiPropertyOptional({
    example: 'Active',
    description: 'Status of the project',
  })
  @IsString({ message: 'O status deve ser uma string' })
  @IsOptional()
  @MaxLength(50, { message: 'O status deve ter no máximo 50 caracteres' })
  status?: string;
}
