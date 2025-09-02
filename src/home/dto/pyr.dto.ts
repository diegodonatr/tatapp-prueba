import { ApiProperty } from "@nestjs/swagger";

export class PreguntasYRespuestasDto {
    @ApiProperty({example: '¿Cuál es el horario de atención', description: 'Pregunta frecuente'})
    public pregunta: string;

    @ApiProperty({example: 'De 8:00 a 18:00', description: 'Respuesta a la pregunta frecuente'})
    public respuesta: string;
}