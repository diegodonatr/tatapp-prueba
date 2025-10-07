import { ApiProperty } from "@nestjs/swagger";
import { TipoUsuario } from "../enum/tipo-usuario.enum";
import { IsEmail, IsEnum, IsString, Length } from "class-validator";

export class UsuarioDto {

    @ApiProperty({description: 'Nombre del usuario', example: 'Diego', minLength: 5, maxLength: 255})
    @IsString({ message: 'El nombre debe ser texto'})
    @Length(5, 255, { message: 'El nombre debe tener entre 5 y 255 caracteres' })
    nombre: string;

    @ApiProperty({description: 'Rut del usuario', example: '77777777-7', minLength: 8, maxLength: 10})
    @IsString({ message: 'El rut debe ser cadena de texto'})
    @Length(8, 10, { message: 'Debe ingresar rut sin puntos ni guiones, entre 8 y 10 caractéres' })
    rut: string;

    @ApiProperty({description: 'Teléfono del usuario', example: '987654321', minLength: 9, maxLength: 9})
    @IsString({ message: 'El teléfono debe ser cadena de texto'})
    @Length(9, 9, { message: 'Debe ingresar un teléfono de 9 caractéres' })
    telefono: string;

    @ApiProperty({description: 'Email del usuario', example: 'diego@donat.com', maxLength: 255})
    @IsEmail({}, { message: 'El correo debe tener un formato válido' })
    @Length(5, 255, { message: 'El correo debe tener entre 5 y 255 caracteres' })
    correo: string;

    @ApiProperty({description: 'Tipo de usuario', example: 'cliente', enum: TipoUsuario})
    @IsEnum(TipoUsuario, { message: 'El tipo de usuario debe ser uno de los valores permitidos' })
    tipo: TipoUsuario
}