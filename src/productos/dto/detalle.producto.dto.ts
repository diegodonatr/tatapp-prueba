import { Categoria } from "../entities/categoria.entity";
import { Proveedor } from "../entities/proveedor.entity";
import { ApiProperty } from '@nestjs/swagger';

export class DetalleProductoDto {
    @ApiProperty({ example: 'p-001' }) id: string;
    @ApiProperty({ example: 'Cafetera' }) titulo: string;
    @ApiProperty({ example: 'Cafetera 12 tazas' }) descripcion: string;
    @ApiProperty({ example: 29990 }) precio: number;
    @ApiProperty({ type: () => Proveedor }) proveedor: Proveedor;
    @ApiProperty({ type: () => Categoria }) categoriaId: Categoria;
}