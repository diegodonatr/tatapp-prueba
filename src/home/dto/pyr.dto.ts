import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class PreguntasYRespuestasDto {
  @ApiProperty({
    example: '¿Cuál es el horario de atención?',
    description: 'Pregunta frecuente',
  })
  @IsString({ message: 'La pregunta debe ser un texto' })
  @IsNotEmpty({ message: 'La pregunta no puede estar vacía' })
  public pregunta: string;

  @ApiProperty({
    example: 'De 8:00 a 18:00',
    description: 'Respuesta a la pregunta frecuente',
  })
  @IsString({ message: 'La respuesta debe ser un texto' })
  @IsNotEmpty({ message: 'La respuesta no puede estar vacía' })
  public respuesta: string;
}