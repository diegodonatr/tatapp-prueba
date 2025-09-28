import { Controller, Get, Post, Body, Patch, Param, Delete, ParseEnumPipe } from '@nestjs/common';
import { EquipoService } from './equipo.service';
import { AreasEquipo, } from './enum/areas-equipo.enum';
import { Integrante } from './entities/integrante.entity';
import { InformacionEquipoDTO } from './dto/equipo.dto';
import { EcommerceDto } from './dto/ecommerce.dto';
import { ApiBadRequestResponse, ApiInternalServerErrorResponse, ApiOkResponse, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IntegrantesPorAreaYLiderDTO } from './dto/integrantes-area-lider.dto';

@Controller('equipo')
export class EquipoController {
  constructor(private readonly equipoService: EquipoService) { }

  @Get()
  @ApiOperation({summary: 'Nombre del módulo'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getNombreModulo() {
    return this.equipoService.getNombreModulo();
  }

  //Informacion equipo
  @Get('informacion')
  @ApiOperation({summary: 'Obtener la información del equipo'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getInfoEquipo(): InformacionEquipoDTO {
    return this.equipoService.getInformacionEquipo()
  }

  //Filtrar integrantes segun su area, indicando quien es el lider de dicha area
  @Get('integrantes/area/:area')
  @ApiOperation({summary: 'Conseguir los integrantes de un área específica, indicando quién es el líder'})
  @ApiOkResponse({type: IntegrantesPorAreaYLiderDTO, isArray: true, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El parámetro area no es válido'})
  getIntegrantesArea(@Param('area', new ParseEnumPipe(AreasEquipo)) area: AreasEquipo) {
    return this.equipoService.getIntegrantesArea(area as AreasEquipo);
  }

  //Conseguir todos los integrantes del equipo, indicando si es lider o no
  @Get('integrantes')
  @ApiOperation({summary: 'Conseguir todos los integrantes del equipo, indicando si es líder o no'})
  @ApiOkResponse({type: Integrante, isArray: true, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getTodosLosIntegrantes(): Integrante[] {
    return this.equipoService.getTodosLosIntegrantes();
  }

  //De acuerdo con un rut, retornar el integrante al que corresponde
  @Get('integrantes/:rut')
  @ApiOperation({summary: 'De acuerdo con un RUT, retornar el integrante al que corresponde'})
  @ApiOkResponse({type: Integrante, isArray: true, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El parámetro rut no es válido'})
  getFiltrarPorRut(@Param("rut") rut: string): Integrante {
    return this.equipoService.GetFiltrarPorRut(rut);
  }

  //Lista de cada area con su respectivo integrante
  @Get('integrante-por-area')
  @ApiOperation({summary: 'Lista de cada área con su respectivo integrante'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'}) 
  getListaArea() {
    return this.equipoService.getIntegrantesPorArea();
  }

  //Informacion del E-Commerce /nombre, descrpción, tipo y objetivos)
  @Get('ecommerce')
  @ApiOperation({summary: 'Obtener la información del E-Commerce: nombre, descripción, tipo y objetivos'})
  @ApiOkResponse({type: EcommerceDto, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getEcommerce(): EcommerceDto {
    return this.equipoService.getEcommerce();
  }
}