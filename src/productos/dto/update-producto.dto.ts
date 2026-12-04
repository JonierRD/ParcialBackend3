import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { CreateProductoDto } from './create-producto.dto';

export class UpdateProductoDto extends PartialType(CreateProductoDto) {
  @ApiPropertyOptional({
    description: 'Estado de activación del producto',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
