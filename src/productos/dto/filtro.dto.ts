import { Categoria } from "../entities/categoria.entity";
import { ApiProperty } from '@nestjs/swagger';

export class FiltroCatalogoDto {
    @ApiProperty({ example: 'p-001' }) id: string;
    @ApiProperty({ example: 'Cafetera' }) titulo: string;
    @ApiProperty({ enum: ['producto','servicio'] }) tipo: 'producto'|'servicio';
    @ApiProperty({ example: 29990 }) precio: number;
    @ApiProperty({ type: () => Categoria }) categoriaId: Categoria;
    @ApiProperty({ example: 'Acme S.A.' }) proveedor: string;
}