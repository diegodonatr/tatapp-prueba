import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty, IsNumber, Min, Matches, Max } from "class-validator";

export class OfertaDto {
  @ApiProperty({
    example: 'Peineta',
    description: 'Nombre del producto en oferta',
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  public nombre: string;

  @ApiProperty({
    example: 1000,
    description: 'Precio del producto en oferta',
    minimum: 1,
  })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(1, { message: 'El precio debe ser mayor que 0' })
  public precio: number;

  @ApiProperty({ example: 40, description: 'Porcentaje de descuento (0 a 100)' })
  @IsNumber({}, { message: 'La rebaja debe ser un texto' })
  @Min(0, { message: 'La rebaja no puede ser menor que 0' })
  @Max(100, { message: 'La rebaja no puede ser mayor que 100' })
  public rebaja: string;
}
