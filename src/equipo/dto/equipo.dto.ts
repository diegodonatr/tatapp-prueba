import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { Integrante } from '../entities/integrante.entity';
import { areasEquipo } from '../enum/areas-equipo.enum';
import { IntegrantesPorAreaDTO } from './integrantes-area.dto';

export class InformacionEquipoDTO {
  @ApiProperty({
    example: 'Equipo Backend',
    description: 'Nombre del equipo',
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  nombre: string;

  @ApiProperty({
    example: [areasEquipo.BACKEND, areasEquipo.FRONTEND],
    description: 'Áreas que componen el equipo',
    enum: areasEquipo,
    isArray: true,
  })
  @IsArray({ message: 'Las áreas deben ser un arreglo de valores válidos' })
  areas: areasEquipo[];

  @ApiProperty({
    type: IntegrantesPorAreaDTO,
    description: 'Listado de integrantes agrupados por área',
  })
  @ValidateNested()
  @Type(() => IntegrantesPorAreaDTO)
  integrantes: IntegrantesPorAreaDTO;

  @ApiProperty({
    type: () => [Integrante],
    description: 'Listado de líderes del equipo',
  })
  @ValidateNested({ each: true })
  @Type(() => Integrante)
  lideres: Integrante[];
}
