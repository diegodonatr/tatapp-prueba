import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, IsArray, ValidateNested, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UbicacionDTO {
  @ApiProperty({ example: 'u-001', description: 'Id de la ubicación' })
  @IsString({ message: 'El id debe ser un texto' })
  @IsNotEmpty({ message: 'El id no puede estar vacío' })
  id: string;

  @ApiProperty({ example: 'Sucursal Centro', description: 'Nombre de la ubicación' })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  nombre: string;

  @ApiProperty({ example: -33.4489, description: 'Latitud de la ubicación' })
  @IsNumber({}, { message: 'La latitud debe ser un número' })
  lat: number;

  @ApiProperty({ example: -70.6693, description: 'Longitud de la ubicación' })
  @IsNumber({}, { message: 'La longitud debe ser un número' })
  lng: number;
}

export class MapaDTO {

  @ApiProperty({
    example: 1,
    description: 'Id único del mapa (entero positivo)',
  })
  @IsInt({ message: 'El id debe ser un número entero' })
  @Min(1, { message: 'El id debe ser mayor que 0' })
  id: number;

  @ApiProperty({ example: 'Mapa Sucursales', description: 'Nombre del mapa' })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  nombre: string;

  @ApiProperty({ example: 'Mapa con todas las sucursales en Chile', description: 'Descripción del mapa' })
  @IsString({ message: 'La descripción debe ser un texto' })
  @IsNotEmpty({ message: 'La descripción no puede estar vacía' })
  descripcion: string;

  @ApiProperty({
    type: () => [UbicacionDTO],
    description: 'Listado de ubicaciones asociadas al mapa',
  })
  @IsArray({ message: 'Ubicaciones debe ser un arreglo' })
  @ValidateNested({ each: true })
  @Type(() => UbicacionDTO)
  ubicaciones: UbicacionDTO[];
}
