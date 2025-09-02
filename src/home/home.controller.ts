import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HomeService } from './home.service';
import { Categoria } from 'src/productos/entities/categoria.entity';
import { Producto } from 'src/productos/entities/producto.entity';
import { PreguntasYRespuestasDto } from './dto/pyr.dto';
import { ApiOkResponse } from '@nestjs/swagger';


@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @Get('categorias')
  mostrarCategorias() {
    return this.homeService.mostrarCategorias();
  }

  @Get('ofertas')
  mostrarOfertas() {
    return this.homeService.mostrarOfertas();
  }

  @Get('ultimos-productos')
  mostrarUltimosProductosComprados(){
    return this.homeService.mostrarUltimosProductosComprados();
  }

  @Get('pyr')
  @ApiOkResponse({type: PreguntasYRespuestasDto, isArray: true})
  mostrarPreguntasFrecuentes(): PreguntasYRespuestasDto[] {
    return this.homeService.mostrasPreguntasFrecuentas();
  }
}
