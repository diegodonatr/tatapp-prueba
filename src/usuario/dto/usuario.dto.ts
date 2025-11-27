import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsInt, IsOptional, IsPositive, IsString, Length } from "class-validator";

export class UsuarioDto {

    @ApiProperty({ example: 1, description: 'ID del usuario', required: false })
    @IsOptional()
    @IsInt({ message: 'El ID debe ser un número entero' })
    @IsPositive({ message: 'El ID debe ser positivo' })
    id?: number;

    @ApiProperty({ description: 'Nombre del usuario', example: 'Diego Morales' })
    @IsString({ message: 'El nombre debe ser texto' })
    @Length(2, 100, { message: 'El nombre debe tener entre 2 y 100 caracteres' })
    nombre: string;

    @ApiProperty({ description: 'Rut del usuario', example: '12345678-9', required: false })
    @IsOptional()
    @IsString({ message: 'El rut debe ser texto' })
    @Length(5, 15, { message: 'El rut debe tener entre 5 y 15 caracteres' })
    rut?: string;

    @ApiProperty({ description: 'Teléfono del usuario', example: '+56912345678', required: false })
    @IsOptional()
    @IsString({ message: 'El teléfono debe ser texto' })
    @Length(5, 50, { message: 'El teléfono debe tener entre 5 y 50 caracteres' })
    telefono?: string;

    @ApiProperty({ description: 'Correo del usuario', example: 'usuario@ejemplo.com' })
    @IsEmail({}, { message: 'El correo debe tener formato válido' })
    @Length(5, 100, { message: 'El correo debe tener entre 5 y 100 caracteres' })
    correo: string;

    @ApiProperty({ description: 'Tipo de usuario', example: 'ADMIN', required: false })
    @IsOptional()
    @IsString({ message: 'El tipo debe ser texto' })
    @Length(3, 50, { message: 'El tipo debe tener entre 3 y 50 caracteres' })
    tipo?: string;
}
