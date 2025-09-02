import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HomeService } from './home.service';
import { Categoria } from 'src/productos/entities/categoria.entity';
import { Producto } from 'src/productos/entities/producto.entity';
import { PreguntasYRespuestas } from './entities/preguntas-respuestas';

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
  mostrarPreguntasFrecuentes(): PreguntasYRespuestas[] {
    return this.homeService.mostrasPreguntasFrecuentas();
  }
}
