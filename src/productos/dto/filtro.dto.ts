import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, Min, IsIn } from 'class-validator';

export class FiltroCatalogoDto {
  @ApiProperty({
    example: 'p-001',
    description: 'Id único del producto o servicio',
  })
  @IsString({ message: 'El id debe ser un texto' })
  @IsNotEmpty({ message: 'El id no puede estar vacío' })
  id: string;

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
    example: 'c-001',
    description: 'Id de la categoría asociada',
  })
  @IsString({ message: 'El categoriaId debe ser un texto' })
  @IsNotEmpty({ message: 'El categoriaId no puede estar vacío' })
  categoriaId: string;

  @ApiProperty({
    example: 'Acme S.A.',
    description: 'Nombre del proveedor',
  })
  @IsString({ message: 'El proveedor debe ser un texto' })
  @IsNotEmpty({ message: 'El proveedor no puede estar vacío' })
  proveedor: string;
}