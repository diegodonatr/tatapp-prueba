import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsDateString, IsInt, IsNumber, IsPositive, IsString } from "class-validator";
import { ProductoDto } from "src/producto/dto/producto.dto";
import { MetodoPagoTipo } from "./checkout.dto";

export class PedidoDto {

    @ApiProperty({ example: 1, description: 'ID autogenerado del pedido' })
    @IsInt()
    @IsPositive()
    public id: number;

    @ApiProperty({ example: 1, description: 'ID del usuario' })
    @IsInt()
    @IsPositive()
    public usuarioId: number;

    @ApiProperty({ description: 'Items incluidos en el pedido', type: [ProductoDto] })
    @IsArray()
    public items: ProductoDto[];

    @ApiProperty({ example: 25990, description: 'Total de la compra' })
    @IsNumber()
    @IsPositive()
    public total: number;

    @ApiProperty({ example: 'Av. Siempre Viva 123', description: 'Dirección de despacho' })
    @IsString()
    public direccion: string;

    @ApiProperty({ example: 'credito', description: 'Método de pago' })
    @IsString()
    public metodoPago: MetodoPagoTipo;

    @ApiProperty({ example: 'procesando', description: 'Estado del pedido' })
    @IsString()
    public estado: string; 

    @ApiProperty({ description: 'Fecha del pedido', example: '2025-11-08T18:00:00.000Z' })
    @IsDateString()
    public fecha: string;
}