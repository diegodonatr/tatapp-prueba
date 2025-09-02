import { Module } from '@nestjs/common';
import { ProductosController } from './productos.controller';
import { CatalogoService } from './catalogo.service';
import { ReseniaService } from './resenia.service';
import { CategoriaService } from './categoria.service';
import { PublicacionService } from './publicacion.service';

@Module({
  controllers: [ProductosController],
  providers: [CatalogoService, ReseniaService, CategoriaService, PublicacionService],
  exports: [CategoriaService, CatalogoService, PublicacionService, ReseniaService]
})
export class ProductosModule {}
