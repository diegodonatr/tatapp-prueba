import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, Length, Max, Min } from 'class-validator';

export type ItemTipo = 'producto' | 'servicio';

export class ProductoDto {

  @ApiProperty({ example: 1, description: 'ID autogenerado', required: false })
  @IsOptional() // Hacemos el ID opcional en la validación
  @IsInt()
  @Min(1)
  public id: number;

  @ApiProperty({ example: 'producto', description: 'Indicar si es producto o servicio', enum: ['producto', 'servicio']})
  @IsString({ message: 'El tipo debe ser un texto'})
  @IsIn(['producto', 'servicio'], { message: 'El tipo debe ser "producto" o "servicio"' })
  tipo: 'producto' | 'servicio';

  @ApiProperty({ example: 'Shampoo', description: 'Nombre del item', maxLength: 255})
  @IsString({ message: 'El nombre debe ser texto'})
  @Length(5, 50, { message: 'El nombre debe tener entre 5 y 50 caracteres' })
  nombre: string;

  @ApiProperty({ example: 'Shampoo de 1 L anticaspa', description: 'Descripción del producto', minLength: 5, maxLength: 255})
  @IsString({ message: 'La descripción debe ser texto'})
  @Length(5, 50, { message: 'La descripción debe tener entre 5 y 255 caracteres' })
  descripcion: string;

  @ApiProperty({ example: 1000, description: 'Precio del producto/servicio', minimum: 1})
  @Type(() => Number)
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @IsPositive({ message: 'El precio debe ser mayor que 0' })
  precio: number;

  @ApiProperty({ example: false, description: 'Indica si el producto está en oferta', type: Boolean})
  @Type(() => Boolean)
  @IsBoolean({ message: 'El valor de enOferta debe ser verdadero o falso' })
  enOferta: boolean;

  @ApiProperty({ example: 10, description: 'Indica cantidad de descuento del producto/servicio', minimum: 0, maximum: 100 })
  @IsInt({ message: 'El descuento debe ser un número entero' })
  @Min(0, { message: 'El descuento no puede ser menor que 0' })
  @Max(100, { message: 'El descuento no puede superar el 100%' })
  descuento: number;

  @ApiProperty({ example: 1, description: 'id de la categoría', minimum: 1 })
  @Type(() => Number)
  @IsInt({ message: 'El ID de la categoría debe ser un número entero' })
  @IsPositive({ message: 'El ID de la categoría debe ser mayor que 0' })
  idCategoria: number;

  @ApiProperty({ example: '544555', description: 'Ubicación del producto/servicio coordenada X UTM', minLength: 3, maxLength: 6 })
  @IsString({ message: 'La ubicación X debe ser una cadena de texto' })
  @Length(3, 10, { message: 'La ubicación X debe tener entre 3 y 10 caracteres' })
  ubicacionX: string;

  @ApiProperty({ example: '780666', description: 'Ubicación del producto/servicio coordenada Y UTM', minLength: 3, maxLength: 6})
  @IsString({ message: 'La ubicación Y debe ser una cadena de texto' })
  @Length(3, 10, { message: 'La ubicación Y debe tener entre 3 y 10 caracteres' })
  ubicacionY: string;

  @ApiProperty({ example: 'Excelente producto', description: 'Texto de la reseña', minLength: 5, maxLength: 255 })
  @IsString({ message: 'La reseña debe ser texto' })
  @Length(5, 255, { message: 'La reseña debe tener entre 5 y 255 caracteres' })
  reseniaTexto: string;

  @ApiProperty({ example: 5, description: 'Puntaje de la reseña', minimum: 1, maximum: 10 })
  @IsInt({ message: 'El puntaje debe ser un número entero' })
  @Min(1, { message: 'El puntaje mínimo es 1' })
  @Max(10, { message: 'El puntaje máximo es 10' })
  reseniaPuntaje: number;
}