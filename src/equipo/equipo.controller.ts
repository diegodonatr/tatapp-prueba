import { Controller, Get, Post, Body, Patch, Param, Delete, ParseEnumPipe } from '@nestjs/common';
import { EquipoService } from './equipo.service';
import { areasEquipo } from './enum/areas-equipo.enum';
import { Integrante } from './entities/integrante.entity';
import { InformacionEquipoDTO } from './dto/equipo.dto';
import { EcommerceDto } from './dto/ecommerce.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('equipo')
export class EquipoController {
  constructor(private readonly equipoService: EquipoService) { }

  @ApiResponse({status:400, description: 'Bad Request'})
  @ApiResponse({status:401, description: 'Unauthorized'})
  @ApiResponse({status:403, description: 'Forbidden.'})
  @ApiResponse({status:404, description: 'Not Found'})
  @ApiResponse({status:500, description: 'Internal Server Error'})

  @Get()
  @ApiOperation({summary: 'Nombre del módulo'})
  getNombreModulo() {
    return this.equipoService.getNombreModulo();
  }

  //Informacion equipo
  @Get('informacion')
  @ApiOperation({summary: 'Obtener la información del equipo'})
  getInfoEquipo(): InformacionEquipoDTO {
    return this.equipoService.getInformacionEquipo()
  }

  //Filtrar integrantes segun su area, indicando quien es el lider de dicha area
  @Get('integrantes/area/:area')
  @ApiOperation({summary: 'Conseguir los integrantes de un área específica, indicando quién es el líder'})  
  getIntegrantesArea(@Param('area', new ParseEnumPipe(areasEquipo)) area: areasEquipo) {
    return this.equipoService.getIntegrantesArea(area as areasEquipo);
  }
  //Conseguir todos los integrantes del equipo, indicando si es lider o no
  @Get('integrantes')
  @ApiOperation({summary: 'Conseguir todos los integrantes del equipo, indicando si es líder o no'})
  getTodosLosIntegrantes(): Integrante[] {
    return this.equipoService.getTodosLosIntegrantes();
  }
  //De acuerdo con un rut, retornar el integrante al que corresponde
  @Get('integrantes/:rut')
  @ApiOperation({summary: 'De acuerdo con un RUT, retornar el integrante al que corresponde'})
  getFiltrarPorRut(@Param("rut") rut: string): Integrante {
    return this.equipoService.GetFiltrarPorRut(rut);
  }

  //Lista de cada area con su respectivo integrante
  @Get('integrante-por-area')
  @ApiOperation({summary: 'Lista de cada área con su respectivo integrante'}) 
  getListaArea() {
    return this.equipoService.getIntegrantesPorArea();
  }

  //Informacion del E-Commerce /nombre, descrpción, tipo y objetivos)
  @Get('ecommerce')
  @ApiOperation({summary: 'Obtener la información del E-Commerce: nombre, descripción, tipo y objetivos'})
  getEcommerce(): EcommerceDto {
    return this.equipoService.getEcommerce();
  }
}