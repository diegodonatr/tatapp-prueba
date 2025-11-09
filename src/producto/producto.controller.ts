import { Controller, Get, Post, Body, Param, ParseIntPipe, Query, Put } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { ApiBadRequestResponse, ApiBody, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ProductoDto } from './dto/producto.dto';
import { CategoriaDto } from './dto/categoria.dto';
import { UpdateItemProductoDto } from './dto/update.producto.dto';
@ApiTags('Producto')
@Controller('producto')
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  @Get()
  @ApiOperation({summary: 'Obtener todos los Productos'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getTodoElProducto(): ProductoDto[] {
    return this.productoService.getTodoElProducto();
  }

  
  @Get('categoria/:categoriaId')
  @ApiOperation({summary: 'Filtrar producto por categoría'})
  @ApiParam({ name: 'productoId', type: 'number', description: 'id del producto'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id de la categoría no es válido'})
  filtrarProductoByCategoriaId(@Param('categoriaId', ParseIntPipe) categoriaId: number): ProductoDto[] {
    return this.productoService.filtrarProductoByCategoriaId(categoriaId);
  }


  @Get('filtrar-por-texto')
  @ApiOperation({summary: 'Filtrar el producto según un texto'})
  @ApiQuery({ name: 'texto', type: 'string', description: 'Texto por el cual filtrar el producto'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'Texto no válido'})
  @ApiNotFoundResponse({description: 'No se encontraron productos según el texto ingresado'})
  filtrarProductoByTexto(@Query('texto') texto: string): ProductoDto[] {
    return this.productoService.filtrarProductoByTexto(texto);
  }


  @Get('item/:idItem')
  @ApiOperation({summary: 'Obtener el detalle de un producto o servicio'})
  @ApiParam({ name: 'idItem', type: 'number', description: 'id del producto o servicio'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del producto no es válido'})
  getDetalleItem(@Param('idItem', ParseIntPipe) idItem: number): (ProductoDto | undefined) {
    return this.productoService.getDetalleItem(idItem)
  }


  @Post('item')
  @ApiOperation({summary: 'Agregar item al catálogo'})
  @ApiBody({ type: ProductoDto, description: 'Objeto Producto a ingresar al producto'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del producto no es válido'})
  agregarProducto(@Body() nuevoItem: ProductoDto): ProductoDto {
    return this.productoService.agregarItemAlProducto(nuevoItem);
  }


  @Get('categorias')
  @ApiOperation({summary: 'Obtener todas las categorías disponibles'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: CategoriaDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getAllCategorias(): CategoriaDto[] {
    return this.productoService.getAllCategorias();
  }


  @Get('ofertas')
  @ApiOperation({summary: 'Obtener todas las ofertas disponibles'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getOfertas(): ProductoDto[] {
    return this.productoService.getOfertas();
  }


  @Put(':itemId')
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del producto/servicio no es válido'})
  updateProduct(@Param('itemId', ParseIntPipe) itemId: number, @Body() UpdateItemProductoDto: UpdateItemProductoDto) {
  return this.productoService.editarItemProducto(itemId, UpdateItemProductoDto)
}
}