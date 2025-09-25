import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString, Min } from "class-validator";

export class CarritoAgregarDTO {

    @ApiProperty({
        example: 1,
        description: 'Identificador de la publicación',
    })
    @IsInt({ message: 'El publicacionId debe ser un número entero' })
    @Min(1, { message: 'El publicacionId debe ser mayor a 0' })
    @IsNotEmpty({ message: 'El publicacionId no puede estar vacío' })
    publicacionId: number;

    @ApiProperty({
        example: 1,
        description: 'Cantidad de elementos en el carrito',
        minimum: 1,
    })
    @IsInt({ message: 'La cantidad debe ser un número entero' })
    @Min(1, { message: 'La cantidad mínima es 1' })
    cantidad: number;
};
