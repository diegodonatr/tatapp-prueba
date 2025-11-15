import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ServicioService } from './servicio.service';
import { ApiBadRequestResponse, ApiBody, ApiCreatedResponse, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { ServicioDto } from './servicio.dto';

@ApiTags('Servicio')
@Controller('servicio')
export class ServicioController {
    constructor(private readonly servicioService: ServicioService) {}

    @Get()
    @ApiOperation({summary: 'Obtener todos los Servicios del catálogo'})
    @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: ServicioDto})
    @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
    getAllServicios(): ServicioDto[] {
        return this.servicioService.getAllServicios();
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
}