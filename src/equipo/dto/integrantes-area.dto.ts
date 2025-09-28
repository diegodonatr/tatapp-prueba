import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { Integrante } from '../entities/integrante.entity';
import { AreasEquipo, } from '../enum/areas-equipo.enum';

export class IntegrantesPorAreaDTO {
  @ApiProperty({
    type: () => [Integrante],
    description: 'Integrantes del área UX/UI',
    example: [{ id: '1', nombre: 'Cecilia Melillan', rol: 'Diseñadora UX/UI' }],
  })
  @IsArray({ message: 'UX_UI debe ser un arreglo' })
  @ValidateNested({ each: true })
  @Type(() => Integrante)
  public [AreasEquipo.UX_UI]: Integrante[] = [];

  @ApiProperty({
    type: () => [Integrante],
    description: 'Integrantes del área Frontend',
    example: [{ id: '2', nombre: 'Michelle Navia', rol: 'Desarrollador Frontend' }],
  })
  @IsArray({ message: 'FRONTEND debe ser un arreglo' })
  @ValidateNested({ each: true })
  @Type(() => Integrante)
  public [AreasEquipo.FRONTEND]: Integrante[] = [];

  @ApiProperty({
    type: () => [Integrante],
    description: 'Integrantes del área Mobile',
    example: [{ id: '3', nombre: 'Camilo Casanova', rol: 'Desarrolladoro Mobile' }],
  })
  @IsArray({ message: 'MOBILE debe ser un arreglo' })
  @ValidateNested({ each: true })
  @Type(() => Integrante)
  public [AreasEquipo.MOBILE]: Integrante[] = [];

  @ApiProperty({
    type: () => [Integrante],
    description: 'Integrantes del área Backend',
    example: [{ id: '4', nombre: 'Ermin Volke', rol: 'Desarrollador Backend' }],
  })
  @IsArray({ message: 'BACKEND debe ser un arreglo' })
  @ValidateNested({ each: true })
  @Type(() => Integrante)
  public [AreasEquipo.BACKEND]: Integrante[] = [];
}
