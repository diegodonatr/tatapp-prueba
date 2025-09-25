import { Categoria } from "../entities/categoria.entity";
import { Proveedor } from "../entities/proveedor.entity";
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, Min, ValidateNested, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class DetalleProductoDto {
  @ApiProperty({ example: 1, description: 'Id único del producto (entero positivo)' })
  @IsInt({ message: 'El id debe ser un número entero' })
  @Min(1, { message: 'El id debe ser mayor que 0' })
  id: number;

  @ApiProperty({ example: 'Cafetera', description: 'Título del producto' })
  @IsString({ message: 'El título debe ser un texto' })
  @IsNotEmpty({ message: 'El título no puede estar vacío' })
  titulo: string;

  @ApiProperty({ example: 'Cafetera 12 tazas', description: 'Descripción del producto' })
  @IsString({ message: 'La descripción debe ser un texto' })
  @IsNotEmpty({ message: 'La descripción no puede estar vacía' })
  descripcion: string;

  @ApiProperty({ example: 29990, description: 'Precio del producto en pesos chilenos' })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(1, { message: 'El precio debe ser mayor que 0' })
  precio: number;

  @ApiProperty({ type: () => Proveedor, description: 'Proveedor del producto' })
  @ValidateNested()
  @Type(() => Proveedor)
  proveedor: Proveedor;

  @ApiProperty({ type: () => Categoria, description: 'Categoría del producto' })
  @ValidateNested()
  @Type(() => Categoria)
  categoriaId: Categoria;
}