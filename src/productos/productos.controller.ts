import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { CatalogoService } from './catalogo.service';
import { PublicacionService } from './publicacion.service';
import { ReseniaService } from './resenia.service';
import { CategoriaService } from './categoria.service';
import { CategoriaDto } from './dto/categoria.dto';
import { ApiParam, ApiQuery } from '@nestjs/swagger';

@Controller('productos')
export class ProductosController {
  constructor(
    private readonly categoriaService: CategoriaService,
    private readonly catalogoService: CatalogoService,
    private readonly publicacionService: PublicacionService,
    private readonly reseniaService: ReseniaService

  ) { }

  @Get()
  getNombreModulo() {
    return this.categoriaService.nombreModulo();
  }

  /// CATEGORÍAS
  // GET /productos/categorias
  @Get('categorias')
  getCategorias(): CategoriaDto[] {
    return this.categoriaService.getCategorias();
  }

  /// CATÁLOGO (listado/búsqueda)
  // GET /productos/catalogo?categoriaId=...
  @Get('catalogo/:categoriaId')
  @ApiQuery({name: 'origen', type: String, required: false, description: 'id de la categoría'})
  getFiltroCategoria(@Query('categoriaId') categoriaId?: string) {
    return this.catalogoService.getFiltroCategoria(categoriaId);
  }

  // GET /productos/catalogo/tipo?tipo=producto|servicio
  @Get('catalogo/tipo')
  getFiltroTipo(@Query('tipo') tipo?: 'producto' | 'servicio') {
    return this.catalogoService.getFiltroTipo(tipo);
  }

  // GET /productos/catalogo/buscar?texto=...
  @Get('catalogo/buscar/:texto')
  getFiltroProducto(@Query('texto') texto?: string) {
    return this.catalogoService.getCatalogoTexto(texto);
  }

  /// DETALLE 
  // GET /productos/:id
  @Get(':id')
  getDetalle(@Param('id') id: string) {
    return this.publicacionService.getFiltroId(id);
  }

  /// RESEÑAS
  // GET /productos/:id/resenas?puntajeMin=3
  @Get(':id/resenas')
  getResenia(@Param('id') id: string, @Query('puntaje') puntaje: number) {
    return this.reseniaService.getResenia(id, puntaje);
  }

}


