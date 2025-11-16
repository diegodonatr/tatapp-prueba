import { ApiProperty } from "@nestjs/swagger";
import { IsArray } from "class-validator";
import { ProductoDto } from "src/producto/dto/producto.dto";

export class CarritoDto {
    @ApiProperty({description: 'Elementos Producto del carrito', type: [ProductoDto]})
    @IsArray()
    itemsCarrito: ProductoDto[]=[];
}