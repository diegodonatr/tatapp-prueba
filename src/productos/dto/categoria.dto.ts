import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty, IsUrl, IsInt, Min } from "class-validator";

export class CategoriaDto {
  @ApiProperty({
    example: 1,
    description: 'Id de la categoría (entero positivo)',
  })
  @IsInt({ message: 'El id debe ser un número entero' })
  @Min(1, { message: 'El id debe ser mayor a 0' })
  id: number;


  @ApiProperty({
    example: 'Aseo Personal',
    description: 'Nombre de la categoría',
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  nombre: string;

  @ApiProperty({
    example: 'https://www.fotos.com/foto1',
    description: 'URL del icono de la categoría',
  })
  @IsUrl({}, { message: 'El iconoUrl debe ser una URL válida' })
  @IsNotEmpty({ message: 'El iconoUrl no puede estar vacío' })
  iconoUrl: string;

  @ApiProperty({
    example: 1,
    description: 'Número que sirve para ordenar los productos',
    minimum: 1,
  })
  @IsInt({ message: 'El orden debe ser un número entero' })
  @Min(1, { message: 'El orden debe ser mayor o igual a 1' })
  orden: number;
}
