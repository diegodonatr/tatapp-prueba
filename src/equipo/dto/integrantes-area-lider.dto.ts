import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ArrayNotEmpty, ValidateNested, IsNotEmptyObject } from 'class-validator';
import { Type } from 'class-transformer';
import { Integrante } from '../entities/integrante.entity';

export class IntegrantesPorAreaYLiderDTO {
  @ApiProperty({
    type: () => [Integrante],
    description: 'Listado de integrantes que pertenecen al área',
    example: [
      { id: '1', nombre: 'Valentina Villanueva', rol: 'Backend' },
      { id: '2', nombre: 'Diego Doonat', rol: 'Backend' },
    ],
  })
  @IsArray({ message: 'Los integrantesArea deben ser un arreglo' })
  @ArrayNotEmpty({ message: 'El área debe tener al menos un integrante' })
  @ValidateNested({ each: true })
  @Type(() => Integrante)
  public integrantesArea: Integrante[];

  @ApiProperty({
    type: () => Integrante,
    description: 'Líder asignado al área',
    example: { id: '2', nombre: 'Carlos López', rol: 'Backend' },
  })
  @IsNotEmptyObject({}, { message: 'El liderArea no puede estar vacío' })
  @ValidateNested()
  @Type(() => Integrante)
  public liderArea: Integrante;
}