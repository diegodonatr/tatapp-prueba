import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsString, Length } from "class-validator";

export class CategoriaDto {

    @ApiProperty({ example: 'Nombre del item', maxLength: 255})
    @IsString({ message: 'El nombre debe ser texto'})
    @Length(5, 255, { message: 'La descripción debe tener entre 5 y 255 caracteres' })
    public nombre: string;

    @ApiProperty({ example: 'Indica si la categoría está activa o no'})
    @IsBoolean()
    public activa: boolean;
}