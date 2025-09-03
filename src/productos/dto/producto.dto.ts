import { ApiProperty } from "@nestjs/swagger";

export class ProductoDto {
        @ApiProperty({example: 'Peine', description: 'nombre del producto'})
        public nombre: string;

        @ApiProperty({example: 'articulo de belleza', description: 'describe el producto'})
        public descripcion: string;

        @ApiProperty({example: 5000, description: 'precio del producto'})
        public precio: number;

        @ApiProperty({example: 'Jumbo', description: 'proveedor del producto'})
        public proveedor: string;

        @ApiProperty({example: 'Artículos de aseo', description: 'indica la categoría del producto'})
        public categoria: string;

        @ApiProperty({example: true, description: 'indica si el producto esta en oferta'})
        public enOferta: boolean;
}