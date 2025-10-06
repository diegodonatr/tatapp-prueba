import { ApiProperty } from "@nestjs/swagger";
import { TipoUsuario } from "../enum/tipo-usuario.enum";
import { IsString, Length } from "class-validator";

export class UsuarioDto {

    @ApiProperty({description: 'Nombre del usuario', example: 'Diego'})
    @IsString({ message: 'El nombre debe ser texto'})
    @Length(0, 255, { message: 'El nombre debe tener entre menos de 255 caracteres' })
    nombre: string;

    @ApiProperty({description: 'Rut del usuario', example: '77777777-7'})
    @IsString({ message: 'El rut debe ser cadena de texto'})
    @Length(8, 10, { message: 'Debe ingresar rut sin puntos ni guiones, entre 8 y 10 caractéres' })
    rut: string;

    @ApiProperty({description: 'Teléfono del usuario', example: '987654321'})
    @IsString({ message: 'El teléfono debe ser cadena de texto'})
    @Length(9, 9, { message: 'Debe ingresar un teléfono de 9 caractéres' })
    telefono: string;

    @ApiProperty({description: 'Email del usuario', example: 'diego@donat.com'})
    @IsString({ message: 'El mail debe ser cadena de texto'})
    correo: string;

    @ApiProperty({description: 'Tipo de usuario', example: 'cliente'})
    tipo: TipoUsuario
}