import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HomeService } from './home.service';
import { Categoria } from 'src/productos/entities/categoria.entity';
import { Producto } from 'src/productos/entities/producto.entity';

@Controller('home')
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @Get()
  mostrarCategorias(): Categoria[] {
    return this.homeService.mostrarCategorias();
  }

  @Get()
  mostrarOfertas(): Producto[] {
    return this.homeService.mostrarOfertas();
  }

  @Get()
  mostrarUltimosProductosComprados(idUsuario: string): Producto[]{
    return this.homeService.mostrarUltimosProductosComprados(idUsuario);
  }
}
