import { ApiProperty } from "@nestjs/swagger";

export class HistorialPedidoDto {
    @ApiProperty({example: '1', description: 'id del pedido'})
    public idPedido: string;

    @ApiProperty({example: 'Shampoo', description: 'Nombre del producto'})
    public nombreProducto: string;

    @ApiProperty({example: 10000, description: 'Precio del producto'})
    public precio: number;
}