import { ApiProperty } from "@nestjs/swagger";

export class PedidoResumenDTO {
    @ApiProperty({example: '1', description: 'id del pedido'})
    pedidoId: string;

    @ApiProperty({example: '2025-09-31', description: 'fecha del pedido'})
    fecha: string;

    @ApiProperty({example: 10, description: 'cantidad de articulos en el carrito'})
    total: number;

    @ApiProperty({example: 'CREADO', description: 'estado del pedido'})
    estado: 'CREADO' | 'PAGADO' | 'CANCELADO' | 'ENTREGADO';
}