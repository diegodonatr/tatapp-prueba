import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsBoolean, IsInt, IsOptional, IsString, Length, Min } from "class-validator";

export class CategoriaDto {

    @ApiProperty({ example: 1, description: 'ID autogenerado', required: false })
    @IsOptional() // Hacemos el ID opcional en la validación
    @IsInt()
    @Min(1)
    public id: number;


    @ApiProperty({ example: 'Belleza', description: 'Categoría Belleza', maxLength: 255})
    @IsString({ message: 'El nombre debe ser texto'})
    @Length(5, 255, { message: 'La descripción debe tener entre 5 y 255 caracteres' })
    public nombre: string;

    @ApiProperty({ example: true, description: 'Indica si la categoría está activa o no', type: Boolean})
    @Type(() => Boolean)
    @IsBoolean({ message: 'El valor de activa debe ser verdadero o falso' })
    public activa: boolean;
}