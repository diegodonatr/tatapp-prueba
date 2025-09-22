import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { CatalogoService } from './catalogo.service';
import { PublicacionService } from './publicacion.service';
import { ReseniaService } from './resenia.service';
import { CategoriaService } from './categoria.service';
import { CategoriaDto } from './dto/categoria.dto';
import { ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiResponse } from '@nestjs/swagger';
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
  @ApiResponse({status:400, description: 'Bad Request'})
  @ApiResponse({status:401, description: 'Unauthorized'})
  @ApiResponse({status:403, description: 'Forbidden.'})
  @ApiResponse({status:404, description: 'Not Found'})
  @ApiResponse({status:500, description: 'Internal Server Error'})

  @ApiOperation({summary: 'Productos y Servicios'})
  
  @Get()
  getNombreModulo() {
    return this.categoriaService.nombreModulo();
  }

  /// CATEGORÍAS
  // GET /productos/categorias
  @ApiResponse({status:400,description:'Bad Request'})
  @Get('categorias')
  @ApiOperation({summary: 'Mostrar las categorías de los productos'})
  @ApiOkResponse({ type: CategoriaDto, isArray: true })
  getCategorias(): CategoriaDto[] {
    return this.categoriaService.getCategorias();
  }

  /// CATÁLOGO (listado/búsqueda)
  // GET /productos/catalogo?categoriaId=...
  @Get('catalogo/:categoriaId')
  @ApiOperation({summary: 'Filtrar productos por categoría'})
  @ApiParam({ name: 'categoriaId', type: String, description: 'id de la categoría' })
  getFiltroCategoria(@Param('categoriaId') categoriaId?: string) {
    return this.catalogoService.getFiltroCategoria(categoriaId);
  }

  // GET /productos/catalogo/tipo?tipo=producto|servicio

  @Get('catalogo/tipo')
  @ApiOperation({summary: 'Filtrar productos por tipo: producto o servicio'})
  @ApiQuery({ name: 'tipo', type: String, required: false, description: 'categoria para filtrar' })
  getFiltroTipo(@Query('tipo') tipo?: 'producto' | 'servicio') {
    return this.catalogoService.getFiltroTipo(tipo);
  }

  // GET /productos/catalogo/buscar?texto=...
  @Get('catalogo/buscar/:texto')
  @ApiOperation({summary: 'Buscar productos por texto'})
  @ApiParam({ name: 'categoriaId', type: String, description: 'id de la categoría' })
  getFiltroProducto(@Param('texto') texto?: string) {
    return this.catalogoService.getCatalogoTexto(texto);
  }

  /// DETALLE 
  // GET /productos/:id
  @Get(':id')
  @ApiOperation({summary: 'Obtener el detalle de un producto o servicio por su id'})
  @ApiOkResponse({ type: ProductoDto, isArray: false })
  @ApiParam({ name: 'id', type: String, description: 'id interno del producto o servicio' })
  getDetalle(@Param('id') id: string): ProductoDto {
    return this.publicacionService.getFiltroId(id);
  }

  /// RESEÑAS
  // GET /productos/:id/resenas?puntajeMin=3
  @Get(':id/resenas')
  @ApiOperation({summary: 'Obtener las reseñas de un producto o servicio,'})
  @ApiOkResponse({ type: ReseniaDto, isArray: false })
  @ApiParam({ name: 'id', type: String, description: 'id del producto para obtener su reseña' })
  @ApiQuery({ name: 'puntaje', type: Number, required: true, description: 'puntaje para filtrar reseña' })
  getResenia(@Param('id') id: string, @Query('puntaje') puntaje: number) {
    return this.reseniaService.getResenia(id, puntaje);
  }

  //Mapa
  @Get('mapa')
  @ApiOperation({summary: 'Obtener las categorías del mapa'})
  getCategoriasMapa() {
    return this.mapaService.getCategoriasMapa();
  }

  //Mapa por id
  @Get('mapa/:id')
  @ApiOperation({summary: 'Obtener una categoría del mapa por su id'})
  @ApiParam({ name: 'id', type: String, description: 'id de la categoría' })
  getCategoriaId(@Param('id') id: string) {
    return this.mapaService.getCategoriaIdMapa(id);
  }
}
