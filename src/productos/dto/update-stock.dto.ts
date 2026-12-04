import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class UpdateStockDto {
  @ApiProperty({
    description: 'Nueva cantidad disponible en inventario',
    example: 25,
    minimum: 0,
  })
  @IsInt()
  @Min(0)
  stock: number;
}
