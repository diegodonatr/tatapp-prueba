import { ApiProperty } from "@nestjs/swagger";
import { IsDateString, IsInt, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateCarritoPedidoDto {
    @ApiProperty({
        example: 'carrito_123',
        description: 'Identificador único del carrito',
    })
    @IsString({ message: 'El carritoId debe ser un texto' })
    @IsNotEmpty({ message: 'El carritoId no puede estar vacío' })
    carritoId: string;

    @ApiProperty({
        example: 3,
        description: 'Cantidad total de items en el pedido',
        minimum: 1,
    })
    @IsInt({ message: 'El totalItems debe ser un número entero' })
    @Min(1, { message: 'El pedido debe contener al menos 1 ítem' })
    totalItems: number;

    @ApiProperty({
        example: 5000,
        description: 'Subtotal del pedido sin descuentos',
        minimum: 0,
    })
    @IsNumber({}, { message: 'El subtotal debe ser un número' })
    @Min(0, { message: 'El subtotal no puede ser negativo' })
    subtotal: number;

    @ApiProperty({
        example: 500,
        description: 'Monto de los descuentos aplicados',
        minimum: 0,
    })
    @IsNumber({}, { message: 'El descuento debe ser un número' })
    @Min(0, { message: 'El descuento no puede ser negativo' })
    descuentos: number;

    @ApiProperty({
        example: 4500,
        description: 'Total final del pedido',
        minimum: 0,
    })
    @IsNumber({}, { message: 'El total debe ser un número' })
    @Min(0, { message: 'El total no puede ser negativo' })
    total: number;

    @ApiProperty({
        example: '2025-09-22T23:59:59.000Z',
        description: 'Fecha de última actualización en formato ISO',
    })
    @IsDateString({}, { message: 'La fecha debe estar en formato ISO (YYYY-MM-DDTHH:mm:ss.sssZ)' })
    actualizadoEn: string;
}
