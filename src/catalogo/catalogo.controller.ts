import { Controller, Get, Post, Body, Param, ParseIntPipe, Query, Put } from '@nestjs/common';
import { CatalogoService } from './catalogo.service';
import { ApiBadRequestResponse, ApiBody, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { CatalogoDto } from './dto/catalogo.dto';
import { CategoriaDto } from './dto/categoria.dto';
import { UpdateItemCatalogoDto } from './dto/update.catalogo.dto';

@Controller('catalogo')
export class CatalogoController {
  constructor(private readonly catalogoService: CatalogoService) {}

  @Get()
  @ApiOperation({summary: 'Obtener todos los item del catálogo'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: CatalogoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getTodoElCatalogo(): CatalogoDto[] {
    return this.catalogoService.getTodoElCatalogo();
  }

  
  @Get('categoria/:categoriaId')
  @ApiOperation({summary: 'Filtrar catálogo por categoría'})
  @ApiParam({ name: 'categoriaId', type: 'number', description: 'id de la categoría'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: CatalogoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id de la categoría no es válido'})
  filtrarCatalogoByCategoriaId(@Param('categoriaId', ParseIntPipe) categoriaId: number): CatalogoDto[] {
    return this.catalogoService.filtrarCatalogoByCategoriaId(categoriaId);
  }


  @Get('filtrar-por-texto')
  @ApiOperation({summary: 'Filtrar el catálogo según un texto'})
  @ApiQuery({ name: 'texto', type: 'string', description: 'Texto por el cual filtrar el catálogo'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: CatalogoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'Texto no válido'})
  @ApiNotFoundResponse({description: 'No se encontraron productos según el texto ingresado'})
  filtrarCatalogoByTexto(@Query('texto') texto: string): CatalogoDto[] {
    return this.catalogoService.filtrarCatalogoByTexto(texto);
  }


  @Get('item/:idItem')
  @ApiOperation({summary: 'Obtener el detalle de un producto o servicio'})
  @ApiParam({ name: 'idItem', type: 'number', description: 'id del producto o servicio'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: CatalogoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del producto no es válido'})
  getDetalleItem(@Param('idItem', ParseIntPipe) idItem: number): (CatalogoDto | undefined) {
    return this.catalogoService.getDetalleItem(idItem)
  }


  @Post('item')
  @ApiOperation({summary: 'Agregar item al catálogo'})
  @ApiBody({ type: CatalogoDto, description: 'Objeto Catálogo a ingresar al catálogo'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: CatalogoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del producto no es válido'})
  agregarProducto(@Body() nuevoItem: CatalogoDto): CatalogoDto {
    return this.catalogoService.agregarItemAlCatalogo(nuevoItem);
  }


  @Get('categorias')
  @ApiOperation({summary: 'Obtener todas las categorías disponibles'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: CategoriaDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getAllCategorias(): CategoriaDto[] {
    return this.catalogoService.getAllCategorias();
  }


  @Get('ofertas')
  @ApiOperation({summary: 'Obtener todas las ofertas disponibles'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: CatalogoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getOfertas(): CatalogoDto[] {
    return this.catalogoService.getOfertas();
  }


  @Put(':itemId')
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: CatalogoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del producto/servicio no es válido'})
  updateProduct(@Param('itemId', ParseIntPipe) itemId: number, @Body() UpdateItemCatalogoDto: UpdateItemCatalogoDto) {
  return this.catalogoService.editarItemCatalogo(itemId, UpdateItemCatalogoDto)
}
}