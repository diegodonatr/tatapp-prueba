import { Module } from '@nestjs/common';
import { ProductosController } from './productos.controller';
import { CatalogoService } from './catalogo.service';
import { ReseniaService } from './resenia.service';
import { CategoriaService } from './categoria.service';
import { PublicacionService } from './publicacion.service';
import { MapaService } from './mapa.service';

@Module({
  controllers: [ProductosController],
  providers: [CatalogoService, ReseniaService, CategoriaService, PublicacionService,MapaService],
  exports: [CategoriaService, CatalogoService, PublicacionService, ReseniaService, MapaService]
})
export class ProductosModule {}
