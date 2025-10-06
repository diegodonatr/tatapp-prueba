import { ApiProperty } from "@nestjs/swagger";
import { CatalogoDto } from "src/catalogo/dto/catalogo.dto";

export class CarritoDto {
    @ApiProperty({description: 'Elementos Catálogo del carrito'})
    itemsCarrito: CatalogoDto[];
}