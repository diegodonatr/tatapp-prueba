import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty, IsNumber, Min, IsDateString } from "class-validator";

export class UltimosProductosCompradosDto {
  @ApiProperty({
    example: 'Paracetamol',
    description: 'Nombre del producto',
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  public nombre: string;

  @ApiProperty({
    example: 1000,
    description: 'Precio del producto',
    minimum: 1,
  })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(1, { message: 'El precio debe ser mayor que 0' })
  public precio: number;

  @ApiProperty({
    example: '2025-09-30',
    description: 'Fecha de la compra en formato ISO (YYYY-MM-DD)',
  })
  @IsDateString({}, { message: 'La fechaCompra debe tener un formato de fecha válido (ISO 8601)' })
  public fechaCompra: Date;
}
