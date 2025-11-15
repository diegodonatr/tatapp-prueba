import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, Length, Max, Min } from 'class-validator';

export class ServicioDto {

    @ApiProperty({ example: 1, description: 'ID autogenerado', required: false })
    @IsOptional()
    @IsInt()
    @Min(1)
    public id: number;

    // Fijo a 'servicio' para esta entidad
    @ApiProperty({ example: 'servicio', description: 'Tipo de ítem', enum: ['servicio']})
    @IsString()
    @IsIn(['servicio'])
    tipo: 'servicio' = 'servicio';

    @ApiProperty({ example: 'Belleza y Cuidado', description: 'Nombre del servicio', maxLength: 100})
    @IsString({ message: 'El nombre debe ser texto'})
    @Length(5, 100, { message: 'El nombre debe tener entre 5 y 100 caracteres' })
    nombre: string;

    @ApiProperty({ example: 'Cuidado externo: Incluye productos y tratamientos', description: 'Descripción del servicio', minLength: 5, maxLength: 500})
    @IsString({ message: 'La descripción debe ser texto'})
    @Length(5, 500, { message: 'La descripción debe tener entre 5 y 500 caracteres' })
    descripcion: string;

    @ApiProperty({ example: 35000, description: 'Precio del servicio', minimum: 1})
    @Type(() => Number)
    @IsNumber({}, { message: 'El precio debe ser un número' })
    @IsPositive({ message: 'El precio debe ser mayor que 0' })
    precio: number;

    @ApiProperty({ example: 1, description: 'id de la categoría (e.g., Salud)', minimum: 1 })
    @Type(() => Number)
    @IsInt({ message: 'El ID de la categoría debe ser un número entero' })
    @IsPositive({ message: 'El ID de la categoría debe ser mayor que 0' })
    idCategoria: number;

    @ApiProperty({ example: 'Excelente atención', description: 'Texto de la reseña', minLength: 5, maxLength: 255 })
    @IsString({ message: 'La reseña debe ser texto' })
    @Length(5, 255, { message: 'La reseña debe tener entre 5 y 255 caracteres' })
    reseniaTexto: string;

    @ApiProperty({ example: 9, description: 'Puntaje de la reseña', minimum: 1, maximum: 10 })
    @IsInt({ message: 'El puntaje debe ser un número entero' })
    @Min(1, { message: 'El puntaje mínimo es 1' })
    @Max(10, { message: 'El puntaje máximo es 10' })
    reseniaPuntaje: number;
}