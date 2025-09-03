import { ApiProperty } from "@nestjs/swagger";

export class OfertaDto {
    @ApiProperty({example: 'Peineta', description: 'Nombre del producto en oferta'})
    public nombre: string;

    @ApiProperty({example: 1000, description: 'Precio del producto en oferta'})
    public precio: number;

    @ApiProperty({example: '40%', description: 'porcentaje de descuento'})
    public rebaja: string;
}