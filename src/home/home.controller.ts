import { Controller, Get } from '@nestjs/common';
import { HomeService } from './home.service';
import { PreguntasYRespuestasDto } from './dto/pyr.dto';
import { ApiOkResponse, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CategoriaDto } from 'src/productos/dto/categoria.dto';
import { OfertaDto } from 'src/productos/dto/oferta.dto';
import { UltimosProductosCompradosDto } from 'src/productos/dto/productos-comprados.dto';


@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}
  
  @ApiResponse({status:400, description: 'Bad Request'})
  @ApiResponse({status:401, description: 'Unauthorized'})
  @ApiResponse({status:403, description: 'Forbidden.'})
  @ApiResponse({status:404, description: 'Not Found'})
  @ApiResponse({status:500, description: 'Internal Server Error'})
  @ApiOperation({summary: 'Mostrar Categorías'})
  @Get('categorias')
  @ApiOkResponse({type: CategoriaDto, isArray: true})
  mostrarCategorias(): CategoriaDto[] {
    return this.homeService.mostrarCategorias();
  }

  @Get('ofertas')
  @ApiOperation({summary: 'Mostrar las ofertas de los productos'})
  @ApiOkResponse({type: OfertaDto, isArray: true})
  mostrarOfertas(): OfertaDto[] {
    return this.homeService.mostrarOfertas();
  }

  @Get('ultimos-productos')
  @ApiOperation({summary: 'Mostrar los últimos productos comprados'})
  @ApiOkResponse({type: UltimosProductosCompradosDto, isArray: true})
  mostrarUltimosProductosComprados(): UltimosProductosCompradosDto[]{
    return this.homeService.mostrarUltimosProductosComprados();
  }

  @Get('pyr')
  @ApiOperation({summary: 'Mostrar las preguntas frecuentes'})
  @ApiOkResponse({type: PreguntasYRespuestasDto, isArray: true})
  mostrarPreguntasFrecuentes(): PreguntasYRespuestasDto[] {
    return this.homeService.mostrasPreguntasFrecuentas();
  }
}
