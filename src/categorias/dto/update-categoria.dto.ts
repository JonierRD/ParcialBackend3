import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { CreateCategoriaDto } from './create-categoria.dto';

export class UpdateCategoriaDto extends PartialType(CreateCategoriaDto) {
  @ApiPropertyOptional({
    description: 'Estado de activación de la categoría',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
