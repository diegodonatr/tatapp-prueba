import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty, IsNumber, Min, IsDateString, IsIn, IsInt } from "class-validator";

export class PedidoResumenDTO {
  @ApiProperty({
    example: 1,
    description: 'Id único del pedido',
  })
  @IsInt({ message: 'El pedidoId debe ser un número entero' })
  @Min(1, { message: 'El pedidoId debe ser mayor que 0' })
  pedidoId: number;

  @ApiProperty({
    example: '2025-09-30',
    description: 'Fecha del pedido en formato ISO',
  })
  @IsDateString({}, { message: 'La fecha debe tener un formato válido (YYYY-MM-DD)' })
  fecha: string;

  @ApiProperty({
    example: 10,
    description: 'Cantidad de artículos en el carrito',
    minimum: 1,
  })
  @IsNumber({}, { message: 'El total debe ser un número' })
  @Min(1, { message: 'El total debe ser al menos 1' })
  total: number;

  @ApiProperty({
    example: 'CREADO',
    description: 'Estado del pedido',
    enum: ['CREADO', 'PAGADO', 'CANCELADO', 'ENTREGADO'],
  })
  @IsString({ message: 'El estado debe ser un texto' })
  @IsIn(['CREADO', 'PAGADO', 'CANCELADO', 'ENTREGADO'], {
    message: 'El estado debe ser CREADO, PAGADO, CANCELADO o ENTREGADO',
  })
  estado: 'CREADO' | 'PAGADO' | 'CANCELADO' | 'ENTREGADO';
}