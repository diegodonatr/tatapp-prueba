import { ApiProperty } from '@nestjs/swagger';

export class ReseniaDto {

  @ApiProperty({ example: 'Excelente producto', description: 'Texto de la reseña' })
  texto: string;

  @ApiProperty({ example: 9, description: 'Calificación del producto o servicio (1 a 10)' })
  calificacion: number;

  @ApiProperty({ example: { id: 1, nombre: 'Juan Pérez' }, description: 'Información del usuario que realiza la reseña' })
  usuario: { id: number; nombre: string };
}