import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty, IsNumber, Min, IsBoolean } from "class-validator";

export class ProductoDto {
  @ApiProperty({
    example: 'Peine',
    description: 'Nombre del producto',
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  public nombre: string;

  @ApiProperty({
    example: 'Artículo de belleza',
    description: 'Descripción del producto',
  })
  @IsString({ message: 'La descripción debe ser un texto' })
  @IsNotEmpty({ message: 'La descripción no puede estar vacía' })
  public descripcion: string;

  @ApiProperty({
    example: 5000,
    description: 'Precio del producto',
    minimum: 1,
  })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(1, { message: 'El precio debe ser mayor que 0' })
  public precio: number;

  @ApiProperty({
    example: 'Jumbo',
    description: 'Proveedor del producto',
  })
  @IsString({ message: 'El proveedor debe ser un texto' })
  @IsNotEmpty({ message: 'El proveedor no puede estar vacío' })
  public proveedor: string;

  @ApiProperty({
    example: 'Artículos de aseo',
    description: 'Categoría del producto',
  })
  @IsString({ message: 'La categoría debe ser un texto' })
  @IsNotEmpty({ message: 'La categoría no puede estar vacía' })
  public categoria: string;

  @ApiProperty({
    example: true,
    description: 'Indica si el producto está en oferta',
  })
  @IsBoolean({ message: 'enOferta debe ser un valor booleano (true o false)' })
  public enOferta: boolean;
}
