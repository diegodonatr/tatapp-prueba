import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class HistorialPedidoDto {
  @ApiProperty({
    example: '1',
    description: 'Id único del pedido',
  })
  @IsString({ message: 'El idPedido debe ser un texto' })
  @IsNotEmpty({ message: 'El idPedido no puede estar vacío' })
  public idPedido: string;

  @ApiProperty({
    example: 'Shampoo',
    description: 'Nombre del producto',
  })
  @IsString({ message: 'El nombreProducto debe ser un texto' })
  @IsNotEmpty({ message: 'El nombreProducto no puede estar vacío' })
  public nombreProducto: string;

  @ApiProperty({
    example: 10000,
    description: 'Precio del producto',
    minimum: 0,
  })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  public precio: number;
}
