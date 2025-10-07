import { ApiProperty } from "@nestjs/swagger";
import { IsArray } from "class-validator";
import { CatalogoDto } from "src/catalogo/dto/catalogo.dto";

export class CarritoDto {
    @ApiProperty({description: 'Elementos Catálogo del carrito'})
    @IsArray()
    itemsCarrito: CatalogoDto[];
}