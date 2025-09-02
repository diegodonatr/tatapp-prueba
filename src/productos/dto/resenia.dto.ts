import { ApiProperty } from '@nestjs/swagger';

export class ReseniaDto {
    @ApiProperty({ example: 'Juan Pérez' }) autor: string;
    @ApiProperty({ example: 5, minimum: 1, maximum: 5 }) puntaje: number;
    @ApiProperty({ example: 'Excelente producto' }) texto: string;
    @ApiProperty({ example: '2025-08-20T10:30' }) fecha: Date;
}