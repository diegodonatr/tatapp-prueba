import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, Min, IsIn, IsInt } from 'class-validator';

export class FiltroCatalogoDto {
  @ApiProperty({
    example: 1,
    description: 'Id único del producto o servicio (entero positivo)',
  })
  @IsInt({ message: 'El id debe ser un número entero' })
  @Min(1, { message: 'El id debe ser mayor que 0' })
  id: number;

  @ApiProperty({
    example: 'Cafetera',
    description: 'Título del producto o servicio',
  })
  @IsString({ message: 'El título debe ser un texto' })
  @IsNotEmpty({ message: 'El título no puede estar vacío' })
  titulo: string;

  @ApiProperty({
    enum: ['producto', 'servicio'],
    description: 'Tipo del elemento en el catálogo',
  })
  @IsString({ message: 'El tipo debe ser un texto' })
  @IsIn(['producto', 'servicio'], {
    message: 'El tipo debe ser "producto" o "servicio"',
  })
  tipo: 'producto' | 'servicio';

  @ApiProperty({
    example: 29990,
    description: 'Precio en pesos chilenos',
    minimum: 0,
  })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  precio: number;

   @ApiProperty({
    example: 1,
    description: 'Id numérico de la categoría asociada',
  })
  @IsInt({ message: 'El categoriaId debe ser un número entero' })
  @Min(1, { message: 'El categoriaId debe ser mayor que 0' })
  categoriaId: number;

  @ApiProperty({
    example: 'Acme S.A.',
    description: 'Nombre del proveedor',
  })
  @IsString({ message: 'El proveedor debe ser un texto' })
  @IsNotEmpty({ message: 'El proveedor no puede estar vacío' })
  proveedor: string;
}