import { ApiProperty } from "@nestjs/swagger";

export class CarritoAgregarDTO {
    @ApiProperty({example: '1', description: 'Identificador de la publicación'})
    publicacionId: string;

    @ApiProperty({example: 1, description: 'Cantidad de elementos en el carrito'})
    cantidad: number;
};