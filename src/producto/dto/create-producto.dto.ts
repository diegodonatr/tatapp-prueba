import { ApiProperty } from '@nestjs/swagger';
import { 
  IsString, 
  IsNotEmpty, 
  MaxLength, 
  IsOptional, 
  Length, 
  IsNumber,
  Min
} from 'class-validator';

export class CreateProductoDto {

  /**
   * Validación para: VARCHAR(100)
   * - @ApiProperty: Documenta el campo en Swagger.
   * - @IsString: Asegura que el valor sea un string.
   * - @IsNotEmpty: Asegura que no sea un string vacío.
   * - @MaxLength: Valida la longitud máxima.
   */
 @ApiProperty({ example: 'Coca Cola 1.5L', minLength: 3, maxLength: 255 })
  @IsString()
  @Length(3, 255)
  nombre: string;

  /**
   * Validación para: VARCHAR(500), opcional
   * - @IsOptional: Permite que el campo sea nulo o undefined.
   */
  @ApiProperty({description: 'Descripción detallada del producto', maxLength: 500, required: false, // Indica a Swagger que no es obligatorio
    })
  @IsString()
  @IsOptional() // Permite que este campo falte
  @MaxLength(500, {
    message: 'La descripción no puede exceder los 500 caracteres',
  })
  descripcion?: string;

  /**
   * Validación para: CHAR(8) (longitud exacta)
   * - @Length: Valida una longitud mínima y máxima.
   * Al poner (8, 8), forzamos una longitud exacta.
   */
  @ApiProperty({
    description: 'Código SKU único del producto',
    minLength: 8, // Documenta la longitud exacta
    maxLength: 8,
    example: 'SKU12345',
  })
  @IsString()
  @IsNotEmpty()
  @Length(8, 8, {
    message: 'El SKU debe tener exactamente 8 caracteres',
  })
  sku: string;

  @ApiProperty({ example: 1500 })
  @IsNumber()
  @Min(1)
  precio: number;

  @ApiProperty({ example: 100 })
  @IsNumber()
  @Min(0)
  stock: number;
}