import { Controller, Get, InternalServerErrorException } from '@nestjs/common';
import { HomeService } from './home.service';
import { PreguntasYRespuestasDto } from './dto/pyr.dto';
import { ApiInternalServerErrorResponse, ApiOkResponse, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CategoriaDto } from 'src/productos/dto/categoria.dto';
import { OfertaDto } from 'src/productos/dto/oferta.dto';
import { UltimosProductosCompradosDto } from 'src/productos/dto/productos-comprados.dto';


@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}
  

  @Get('categorias')
  @ApiOperation({summary: 'Mostrar Categorías'})
  @ApiOkResponse({type: CategoriaDto, isArray: true, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  mostrarCategorias(): CategoriaDto[] {
    return this.homeService.mostrarCategorias();
  }

  @Get('ofertas')
  @ApiOperation({summary: 'Mostrar las ofertas de los productos'})
  @ApiOkResponse({type: OfertaDto, isArray: true, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  mostrarOfertas(): OfertaDto[] {
    return this.homeService.mostrarOfertas();
  }

  @Get('ultimos-productos')
  @ApiOperation({summary: 'Mostrar los últimos productos comprados'})
  @ApiOkResponse({type: UltimosProductosCompradosDto, isArray: true, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  mostrarUltimosProductosComprados(): UltimosProductosCompradosDto[]{
    return this.homeService.mostrarUltimosProductosComprados();
  }

  @Get('pyr')
  @ApiOperation({summary: 'Mostrar las preguntas frecuentes'})
  @ApiOkResponse({type: PreguntasYRespuestasDto, isArray: true, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  mostrarPreguntasFrecuentes(): PreguntasYRespuestasDto[] {
    return this.homeService.mostrasPreguntasFrecuentas();
  }
}