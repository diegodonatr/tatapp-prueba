import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HomeService } from './home.service';
import { Categoria } from 'src/productos/entities/categoria.entity';
import { Producto } from 'src/productos/entities/producto.entity';
import { PreguntasYRespuestas } from './entities/preguntas-respuestas';

@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @Get()
  mostrarCategorias() {
    return this.homeService.mostrarCategorias();
  }

  @Get()
  mostrarOfertas() {
    return this.homeService.mostrarOfertas();
  }

  @Get()
  mostrarUltimosProductosComprados(idUsuario: string){
    return this.homeService.mostrarUltimosProductosComprados(idUsuario);
  }

  @Get()
  mostrarPreguntasFrecuentes(): PreguntasYRespuestas[] {
    return this.homeService.mostrasPreguntasFrecuentas();
  }
}
