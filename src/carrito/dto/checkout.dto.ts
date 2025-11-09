import { ApiProperty } from "@nestjs/swagger";
import { IsIn, IsInt, IsPositive, IsString, Length } from "class-validator";


export type MetodoPagoTipo = 'credito' | 'debito' | 'transferencia';

export class CheckoutDto {

    @ApiProperty({ example: 1, description: 'ID del usuario que realiza la compra' })
    @IsInt({ message: 'El ID de usuario debe ser un número entero' })
    @IsPositive({ message: 'El ID de usuario debe ser positivo' })
    public usuarioId: number;

    @ApiProperty({ example: 'Av. Siempre Viva 123, Springfield', description: 'Dirección de despacho' })
    @IsString()
    @Length(10, 255, { message: 'La dirección debe tener entre 10 y 255 caracteres' })
    public direccion: string;

    @ApiProperty({ example: 'credito', description: 'Método de pago', enum: ['credito', 'debito', 'transferencia']})
    @IsString()
    @IsIn(['credito', 'debito', 'transferencia'], { message: 'El método de pago debe ser "credito", "debito" o "transferencia"' })
    public metodoPago: MetodoPagoTipo;
}