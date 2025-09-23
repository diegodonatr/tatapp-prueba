import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty, IsNumber, Min, IsIn } from "class-validator";

export class ProductosCatalogoDto {
  @ApiProperty({
    example: 'Peineta',
    description: 'Nombre del producto o servicio',
  })
  @IsString({ message: 'El nombreProducto debe ser un texto' })
  @IsNotEmpty({ message: 'El nombreProducto no puede estar vacío' })
  public nombreProducto: string;

  @ApiProperty({
    example: 1000,
    description: 'Precio del producto o servicio',
    minimum: 0,
  })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  public precio: number;

  @ApiProperty({
    example: '1',
    description: 'Id de la categoría',
  })
  @IsString({ message: 'La categoría debe ser un texto' })
  @IsNotEmpty({ message: 'La categoría no puede estar vacía' })
  public categoria: string;

  @ApiProperty({
    example: 'servicio',
    description: 'Indica si es un servicio o un producto',
    enum: ['producto', 'servicio'],
  })
  @IsString({ message: 'El tipo debe ser un texto' })
  @IsIn(['producto', 'servicio'], {
    message: 'El tipo debe ser "producto" o "servicio"',
  })
  public tipo: string;
}
