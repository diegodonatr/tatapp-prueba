import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, Min, Max, IsDateString } from 'class-validator';

export class ReseniaDto {
  @ApiProperty({
    example: 'Juan Pérez',
    description: 'Nombre del autor de la reseña',
  })
  @IsString({ message: 'El autor debe ser un texto' })
  @IsNotEmpty({ message: 'El autor no puede estar vacío' })
  autor: string;

  @ApiProperty({
    example: 5,
    description: 'Puntaje otorgado al producto',
    minimum: 1,
    maximum: 5,
  })
  @IsNumber({}, { message: 'El puntaje debe ser un número' })
  @Min(1, { message: 'El puntaje mínimo es 1' })
  @Max(5, { message: 'El puntaje máximo es 5' })
  puntaje: number;

  @ApiProperty({
    example: 'Excelente producto',
    description: 'Texto de la reseña escrita por el usuario',
  })
  @IsString({ message: 'El texto debe ser un texto' })
  @IsNotEmpty({ message: 'El texto no puede estar vacío' })
  texto: string;

  @ApiProperty({
    example: '2025-08-20T10:30',
    description: 'Fecha en la que se realizó la reseña (formato ISO 8601)',
  })
  @IsDateString({}, { message: 'La fecha debe tener un formato válido (ISO 8601)' })
  fecha: Date;
}
