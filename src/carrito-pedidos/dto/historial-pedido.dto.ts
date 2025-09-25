import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, Min, IsInt } from 'class-validator';

export class HistorialPedidoDto {
  @ApiProperty({
    example: 1,
    description: 'Id único del pedido',
  })
  @IsInt({ message: 'El idPedido debe ser un número entero' })
  @Min(1, { message: 'El idPedido debe ser mayor que 0' })
  public idPedido: number;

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
