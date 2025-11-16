import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsNumber, IsOptional, IsPositive, IsString, Length, Max, Min } from 'class-validator';

export class UpdateServicioDto {

    @IsOptional()
    @ApiProperty({ example: 'Consulta Médica General', description: 'Nombre del servicio', maxLength: 100, required: false})
    @IsString({ message: 'El nombre debe ser texto'})
    @Length(5, 100, { message: 'El nombre debe tener entre 5 y 100 caracteres' })
    nombre?: string;

    @IsOptional()
    @ApiProperty({ example: 'Atención primaria, 30 min.', description: 'Descripción del servicio', minLength: 5, maxLength: 500, required: false})
    @IsString({ message: 'La descripción debe ser texto'})
    @Length(5, 500, { message: 'La descripción debe tener entre 5 y 500 caracteres' })
    descripcion?: string;

    @IsOptional()
    @ApiProperty({ example: 40000, description: 'Precio del servicio', minimum: 1, required: false})
    @Type(() => Number)
    @IsNumber({}, { message: 'El precio debe ser un número' })
    @IsPositive({ message: 'El precio debe ser mayor que 0' })
    precio?: number;

    @IsOptional()
    @ApiProperty({ example: 2, description: 'id de la categoría (e.g., Belleza)', minimum: 1, required: false })
    @Type(() => Number)
    @IsInt({ message: 'El ID de la categoría debe ser un número entero' })
    @IsPositive({ message: 'El ID de la categoría debe ser mayor que 0' })
    idCategoria?: number;

    @IsOptional()
    @ApiProperty({ example: 'Excelente atención (actualizada)', description: 'Texto de la reseña', minLength: 5, maxLength: 255, required: false })
    @IsString({ message: 'La reseña debe ser texto' })
    @Length(5, 255, { message: 'La reseña debe tener entre 5 y 255 caracteres' })
    reseniaTexto?: string;

    @IsOptional()
    @ApiProperty({ example: 8, description: 'Puntaje de la reseña', minimum: 1, maximum: 10, required: false })
    @IsInt({ message: 'El puntaje debe ser un número entero' })
    @Min(1, { message: 'El puntaje mínimo es 1' })
    @Max(10, { message: 'El puntaje máximo es 10' })
    reseniaPuntaje?: number;
}