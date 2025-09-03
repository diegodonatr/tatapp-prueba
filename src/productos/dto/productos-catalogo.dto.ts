import { ApiProperty } from "@nestjs/swagger";

export class ProductosCatalogoDto {
    @ApiProperty({example: 'Peineta', description: 'nombre del producto o servicio'})
    public nombreProducto: string;

    @ApiProperty({example: 1000, description: 'precio del producto o servicio'})
    public precio: number;

    @ApiProperty({example: '1', description: 'id de la categoría'})
    public categoria: string;

    @ApiProperty({example: 'servicio', description: 'servicio o producto'})
    public tipo: string;
}