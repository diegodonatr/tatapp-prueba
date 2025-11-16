import { Controller, Get, Post, Body, Param, ParseIntPipe, Delete, Put } from '@nestjs/common';
import { ServicioService } from './servicio.service';
import { ApiBadRequestResponse, ApiBody, ApiCreatedResponse, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { ServicioDto } from './servicio.dto';
import { UpdateServicioDto } from './update-servicio.dto';
import { CategoriaDto } from 'src/producto/dto/categoria.dto';

@ApiTags('Servicio')
@Controller('servicio')
export class ServicioController {
    constructor(private readonly servicioService: ServicioService) {}

    @Get('categorias')
    @ApiOperation({summary: 'Obtener todas las categorías disponibles para servicios'})
    @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: CategoriaDto})
    @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
    getAllCategoriasServicio(): CategoriaDto[] {
        return this.servicioService.getAllCategoriasServicio();
    }

    @Get(':id')
    @ApiOperation({summary: 'Obtener el detalle de un Servicio'})
    @ApiParam({ name: 'id', type: 'number', description: 'ID del servicio'})
    @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: ServicioDto})
    @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
    @ApiBadRequestResponse({description: 'El ID del servicio no es válido'})
    @ApiNotFoundResponse({description: 'Servicio con ID no encontrado'})
    getServicioById(@Param('id', ParseIntPipe) id: number): ServicioDto {
        return this.servicioService.getServicioById(id);
    }

    @Get()
    @ApiOperation({summary: 'Obtener todos los Servicios del catálogo'})
    @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: ServicioDto})
    @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
    getAllServicios(): ServicioDto[] {
        return this.servicioService.getAllServicios();
    }

    @Post()
    @ApiOperation({summary: 'Crear un nuevo Servicio'})
    @ApiBody({ type: ServicioDto, description: 'Objeto ServicioDto para crear un nuevo servicio'})
    @ApiCreatedResponse({description: 'Servicio creado satisfactoriamente', type: ServicioDto})
    @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
    @ApiBadRequestResponse({description: 'Los datos de ServicioDto no son válidos'})
    @ApiNotFoundResponse({description: 'La categoría especificada no existe'})
    crearServicio(@Body() servicioNuevo: ServicioDto): ServicioDto {
        return this.servicioService.crearServicio(servicioNuevo);
    }

    @Put(':id') 
    @ApiOperation({summary: 'Modificar un servicio existente'})
    @ApiParam({ name: 'id', type: 'number', description: 'ID del servicio a modificar'})
    @ApiBody({ type: UpdateServicioDto, description: 'Datos a actualizar del servicio (parciales)'})
    @ApiOkResponse({description: 'Servicio modificado satisfactoriamente', type: ServicioDto})
    @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
    @ApiBadRequestResponse({description: 'Los datos de actualización no son válidos'})
    @ApiNotFoundResponse({description: 'Servicio con ID no encontrado o Categoría destino no existe'})
    modificarServicio(
        @Param('id', ParseIntPipe) id: number, 
        @Body() updateData: UpdateServicioDto
    ): ServicioDto {
        return this.servicioService.modificarServicio(id, updateData);
    }
    
    @Delete(':id')
    @ApiOperation({summary: 'Eliminar un servicio por ID'})
    @ApiParam({ name: 'id', type: 'number', description: 'ID del servicio a eliminar'})
    @ApiOkResponse({description: 'Servicio eliminado satisfactoriamente', type: Object})
    @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
    @ApiBadRequestResponse({description: 'El ID del servicio no es válido'})
    @ApiNotFoundResponse({description: 'Servicio con ID no encontrado para eliminar'})
    eliminarServicio(@Param('id', ParseIntPipe) id: number): { mensaje: string } {
        return this.servicioService.eliminarServicio(id);
    }
}
