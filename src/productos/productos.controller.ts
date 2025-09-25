import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe, ParseEnumPipe } from '@nestjs/common';
import { CatalogoService } from './catalogo.service';
import { PublicacionService } from './publicacion.service';
import { ReseniaService } from './resenia.service';
import { CategoriaService } from './categoria.service';
import { CategoriaDto } from './dto/categoria.dto';
import { ApiBadRequestResponse, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiResponse } from '@nestjs/swagger';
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

  @ApiOperation({summary: 'Productos y Servicios'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @Get()
  getNombreModulo() {
    return this.categoriaService.nombreModulo();
  }

  /// CATEGORÍAS
  // GET /productos/categorias
  @Get('categorias')
  @ApiOperation({summary: 'Mostrar las categorías de los productos'})
  @ApiOkResponse({ type: CategoriaDto, isArray: true, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getCategorias(): CategoriaDto[] {
    return this.categoriaService.getCategorias();
  }

  /// CATÁLOGO (listado/búsqueda)
  // GET /productos/catalogo?categoriaId=...
  @Get('catalogo/:categoriaId')
  @ApiOperation({summary: 'Filtrar productos por categoría'})
  @ApiParam({ name: 'categoriaId', type: String, description: 'id de la categoría'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id de la categoría no es válido'})
  getFiltroCategoria(@Param('categoriaId', ParseIntPipe) categoriaId?: string) {
    return this.catalogoService.getFiltroCategoria(categoriaId);
  }

  // GET /productos/catalogo/tipo?tipo=producto|servicio

  @Get('catalogo/tipo')
  @ApiOperation({summary: 'Filtrar productos por tipo: producto o servicio'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El tipo ingresado no es válido'})
  @ApiQuery({ name: 'tipo', type: String, required: false, description: 'categoria para filtrar' })
  getFiltroTipo(@Query('tipo', new ParseEnumPipe(['producto', 'servicio'])) tipo?: 'producto' | 'servicio') {
    return this.catalogoService.getFiltroTipo(tipo);
  }

  // GET /productos/catalogo/buscar?texto=...
  @Get('catalogo/buscar/:texto')
  @ApiOperation({summary: 'Buscar productos por texto'})
  @ApiParam({ name: 'categoriaId', type: String, description: 'id de la categoría'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'Texto no válido'})
  @ApiNotFoundResponse({description: 'No se encontraron productos según el texto ingresado'})
  getFiltroProducto(@Param('texto') texto?: string) {
    return this.catalogoService.getCatalogoTexto(texto);
  }

  /// DETALLE 
  // GET /productos/:id
  @Get(':id')
  @ApiOperation({summary: 'Obtener el detalle de un producto o servicio por su id'})
  @ApiOkResponse({ type: ProductoDto, isArray: false, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del producto no es válido'})
  @ApiNotFoundResponse({description: 'No se encontraron productos según el id ingresado'})
  @ApiParam({ name: 'id', type: String, description: 'id interno del producto o servicio' })
  getDetalle(@Param('id', ParseIntPipe) id: string): ProductoDto {
    return this.publicacionService.getFiltroId(id);
  }

  /// RESEÑAS
  // GET /productos/:id/resenas?puntajeMin=3
  @Get(':id/resenas')
  @ApiOperation({summary: 'Obtener las reseñas de un producto o servicio,'})
  @ApiOkResponse({ type: ReseniaDto, isArray: false, description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'id o puntaje inválidos'})
  @ApiParam({ name: 'id', type: String, description: 'id del producto para obtener su reseña' })
  @ApiQuery({ name: 'puntaje', type: Number, required: true, description: 'puntaje para filtrar reseña'})
  getResenia(@Param('id', ParseIntPipe) id: string, @Query('puntaje', ParseIntPipe) puntaje: number) {
    return this.reseniaService.getResenia(id, puntaje);
  }

  //Mapa
  @Get('mapa')
  @ApiOperation({summary: 'Obtener las categorías del mapa'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getCategoriasMapa() {
    return this.mapaService.getCategoriasMapa();
  }

  //Mapa por id
  @Get('mapa/:id')
  @ApiOperation({summary: 'Obtener una categoría del mapa por su id'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id ingresado no es válido'})
  @ApiNotFoundResponse({description: 'No existe una categoría para ese id'})
  @ApiParam({ name: 'id', type: String, description: 'id de la categoría' })
  getCategoriaId(@Param('id', ParseIntPipe) id: number) {
    return this.mapaService.getCategoriaIdMapa(id);
  }
}