import { ApiProperty } from "@nestjs/swagger";
import { IsInt, Min } from "class-validator";

export class CarritoActualizarCantidadDTO {
    @ApiProperty({
        description: 'Cantidad de productos en el carrito',
        example: 2,
        minimum: 1,
    })
    @IsInt({ message: 'La cantidad debe ser un número entero' })
    @Min(1, { message: 'La cantidad mínima es 1' })
    cantidad: number;
};