import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNumber, IsPositive, IsString, Length, Max, Min } from 'class-validator';

export type ItemTipo = 'producto' | 'servicio';

export class CatalogoDto {

  @ApiProperty({ example: 'Indicar si es producto o servicio'})
  @IsString({ message: 'El tipo debe ser un texto'})
  @Length(8, 8, { message: 'Debe tener solo 8 caractéres' })
  tipo: 'producto' | 'servicio';

  @ApiProperty({ example: 'Nombre del item', maxLength: 255})
  @IsString({ message: 'El nombre debe ser texto'})
  @Length(5, 255, { message: 'La descripción debe tener entre 5 y 255 caracteres' })
  nombre: string;

  @ApiProperty({ example: 'Descripción del producto', minLength: 5, maxLength: 255})
  @IsString({ message: 'La descripción debe ser texto'})
  @Length(5, 255, { message: 'La descripción debe tener entre 5 y 255 caracteres' })
  descripcion: string;

  @ApiProperty({ example: 1000, minimum: 1})
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @IsPositive({ message: 'El precio debe ser mayor que 0' })
  precio: number;

  @ApiProperty({ example: false})
  @IsBoolean()
  enOferta: boolean;

  @ApiProperty({ example: 10, minimum: 0, maximum: 100 })
  @IsInt({ message: 'El descuento debe ser un número entero' })
  @Min(0, { message: 'El descuento no puede ser menor que 0' })
  @Max(100, { message: 'El descuento no puede superar el 100%' })
  descuento: number;

  @ApiProperty({ example: 1, minimum: 1 })
  @IsInt({ message: 'El ID de la categoría debe ser un número entero' })
  @IsPositive({ message: 'El ID de la categoría debe ser mayor que 0' })
  idCategoria: number;

  @ApiProperty({ example: '544555', minLength: 3, maxLength: 6 })
  @IsString({ message: 'La ubicación X debe ser una cadena de texto' })
  @Length(3, 6, { message: 'La ubicación X debe tener entre 3 y 6 caracteres' })
  ubicacionX: string;

  @ApiProperty({ example: '780666', minLength: 3, maxLength: 6})
  @IsString({ message: 'La ubicación Y debe ser una cadena de texto' })
  @Length(3, 6, { message: 'La ubicación Y debe tener entre 3 y 6 caracteres' })
  ubicacionY: string;

  @ApiProperty({ example: 'Excelente producto', minLength: 5, maxLength: 255 })
  @IsString({ message: 'La reseña debe ser texto' })
  @Length(5, 255, { message: 'La reseña debe tener entre 5 y 255 caracteres' })
  reseniaTexto: string;

  @ApiProperty({ example: 5, minimum: 1, maximum: 10 })
  @IsInt({ message: 'El puntaje debe ser un número entero' })
  @Min(1, { message: 'El puntaje mínimo es 1' })
  @Max(10, { message: 'El puntaje máximo es 10' })
  reseniaPuntaje: number;
}