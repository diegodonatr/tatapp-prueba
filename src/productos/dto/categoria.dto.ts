import { ApiProperty } from "@nestjs/swagger"

export class CategoriaDto {
    @ApiProperty({example: '1', description: 'id de la categoria'})
    id: string

    @ApiProperty({example: 'Aseo Personal', description: 'nombre de la categoría'})
    nombre: string

    @ApiProperty({example: 'https://www.fotos.com/foto1', description: 'url del icono del producto'})
    iconoUrl: string

    @ApiProperty({example: 1, description: 'sirve para ordenar los productos'})
    orden: number
}