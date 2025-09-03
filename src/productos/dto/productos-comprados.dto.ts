import { ApiProperty } from "@nestjs/swagger";

export class UltimosProductosCompradosDto {
    @ApiProperty({example: 'Paracetamol', description: 'nombre del producto'})
    public nombre: string;

    @ApiProperty({example: 1000, description: 'precio del producto'})
    public precio: number;

    @ApiProperty({example: '2025-09-31', description: 'fecha de la compra del producto'})
    public fechaCompra: Date;
}