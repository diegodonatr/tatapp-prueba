import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { CatalogoService } from './catalogo.service';
import { PublicacionService } from './publicacion.service';
import { ReseniaService } from './resenia.service';
import { CategoriaService } from './categoria.service';
import { CategoriaDto } from './dto/categoria.dto';
import { ApiOkResponse, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ProductoDto } from './dto/producto.dto';
import { ReseniaDto } from './dto/resenia.dto';
import { MapaService } from './mapa.service';

@Controller('productos')
export class ProductosController {
  constructor(
    private readonly categoriaService: CategoriaService,
    private readonly catalogoService: CatalogoService,
    private readonly publicacionService: PublicacionService,
    private readonly reseniaService: ReseniaService,
   private readonly mapaService: MapaService
  ) { }

  @ApiOperation({summary: 'Este modulo realiza las siguientes funciones en el porductos: mostrar categorias, catalogo, tipo (produto/servicio), buscar, detalles, reseñas y ubicacion en mapa de productos/servicios'})
  
  @Get()
  getNombreModulo() {
    return this.categoriaService.nombreModulo();
  }

  /// CATEGORÍAS
  // GET /productos/categorias
  @Get('categorias')
  @ApiOkResponse({ type: CategoriaDto, isArray: true })
  getCategorias(): CategoriaDto[] {
    return this.categoriaService.getCategorias();
  }

  /// CATÁLOGO (listado/búsqueda)
  // GET /productos/catalogo?categoriaId=...
  @Get('catalogo/:categoriaId')
  @ApiQuery({ name: 'categoriaId', type: String, required: false, description: 'id de la categoría' })
  getFiltroCategoria(@Query('categoriaId') categoriaId?: string) {
    return this.catalogoService.getFiltroCategoria(categoriaId);
  }

  // GET /productos/catalogo/tipo?tipo=producto|servicio
  @Get('catalogo/tipo')
  @ApiQuery({ name: 'tipo', type: String, required: false, description: 'categoria para filtrar' })
  getFiltroTipo(@Query('tipo') tipo?: 'producto' | 'servicio') {
    return this.catalogoService.getFiltroTipo(tipo);
  }

  // GET /productos/catalogo/buscar?texto=...
  @Get('catalogo/buscar/:texto')
  @ApiQuery({ name: 'categoriaId', type: String, required: false, description: 'id de la categoría' })
  getFiltroProducto(@Query('texto') texto?: string) {
    return this.catalogoService.getCatalogoTexto(texto);
  }

  /// DETALLE 
  // GET /productos/:id
  @Get(':id')
  @ApiOkResponse({ type: ProductoDto, isArray: false })
  @ApiParam({ name: 'id', type: String, description: 'id interno del producto o servicio' })
  getDetalle(@Param('id') id: string): ProductoDto {
    return this.publicacionService.getFiltroId(id);
  }

  /// RESEÑAS
  // GET /productos/:id/resenas?puntajeMin=3
  @Get(':id/resenas')
  @ApiOkResponse({ type: ReseniaDto, isArray: false })
  @ApiParam({ name: 'id', type: String, description: 'id del producto para obtener su reseña' })
  @ApiQuery({ name: 'puntaje', type: Number, required: true, description: 'puntaje para filtrar reseña' })
  getResenia(@Param('id') id: string, @Query('puntaje') puntaje: number) {
    return this.reseniaService.getResenia(id, puntaje);
  }

  //Mapa
  @Get(`mapa`)
  getCategoriasMapa() {
    return this.mapaService.getCategoriasMapa();
  }

  @Get('mapa/:id')
  getCategoriaId(@Param('id') id: string) {
    return this.mapaService.getCategoriaIdMapa(id);
  }
}
