import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HomeService } from './home.service';
import { Categoria } from 'src/productos/entities/categoria.entity';
import { Producto } from 'src/productos/entities/producto.entity';
import { PreguntasYRespuestasDto } from './dto/pyr.dto';
import { ApiOkResponse } from '@nestjs/swagger';
import { CategoriaDto } from 'src/productos/dto/categoria.dto';
import { OfertaDto } from 'src/productos/dto/oferta.dto';
import { UltimosProductosCompradosDto } from 'src/productos/dto/productos-comprados.dto';


@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @Get('categorias')
  @ApiOkResponse({type: CategoriaDto, isArray: true})
  mostrarCategorias(): CategoriaDto[] {
    return this.homeService.mostrarCategorias();
  }

  @Get('ofertas')
  @ApiOkResponse({type: OfertaDto, isArray: true})
  mostrarOfertas(): OfertaDto[] {
    return this.homeService.mostrarOfertas();
  }

  @Get('ultimos-productos')
  @ApiOkResponse({type: UltimosProductosCompradosDto, isArray: true})
  mostrarUltimosProductosComprados(): UltimosProductosCompradosDto[]{
    return this.homeService.mostrarUltimosProductosComprados();
  }

  @Get('pyr')
  @ApiOkResponse({type: PreguntasYRespuestasDto, isArray: true})
  mostrarPreguntasFrecuentes(): PreguntasYRespuestasDto[] {
    return this.homeService.mostrasPreguntasFrecuentas();
  }
}
