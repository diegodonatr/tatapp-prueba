import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsArray, ArrayNotEmpty } from 'class-validator';

export class EcommerceDto {
  @ApiProperty({
    example: 'Mi Tienda Online',
    description: 'Nombre del e-commerce',
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  nombre: string;

  @ApiProperty({
    example: 'Tienda especializada en productos de belleza y cuidado personal',
    description: 'Descripción del e-commerce',
  })
  @IsString({ message: 'La descripción debe ser un texto' })
  @IsNotEmpty({ message: 'La descripción no puede estar vacía' })
  descripcion: string;

  @ApiProperty({
    example: 'Retail',
    description: 'Tipo de e-commerce (ej: Retail, Servicios, Marketplace)',
  })
  @IsString({ message: 'El tipo debe ser un texto' })
  @IsNotEmpty({ message: 'El tipo no puede estar vacío' })
  tipo: string;

  @ApiProperty({
    example: ['Incrementar ventas', 'Expandir mercado'],
    description: 'Lista de objetivos principales del e-commerce',
    isArray: true,
  })
  @IsArray({ message: 'Los objetivos deben ser un arreglo de strings' })
  @ArrayNotEmpty({ message: 'Debe haber al menos un objetivo' })
  @IsString({ each: true, message: 'Cada objetivo debe ser un texto' })
  objetivos: string[];
}
