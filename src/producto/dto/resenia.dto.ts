import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString, Length, Max, Min } from 'class-validator';

export class ReseniaDto {

  @ApiProperty({ example: 'Excelente producto', description: 'Texto de la reseña' })
  @IsString({ message: 'El nombre debe ser texto'})
  @Length(5, 255, { message: 'La reseña debe tener entre 5 y 255 caracteres' })
  texto: string;

  @ApiProperty({ example: 9, description: 'Calificación del producto o servicio (1 a 10)' })
  @IsInt({ message: 'La calificación debe ser un número entero' })
  @Min(1, { message: 'La calificación mínima es 1' })
  @Max(10, { message: 'La calificación máxima es 10' })
  calificacion: number;

  @ApiProperty({ example: { id: 1, nombre: 'Juan Pérez' }, description: 'Información del usuario que realiza la reseña' })
  usuario: { id: number; nombre: string };
}