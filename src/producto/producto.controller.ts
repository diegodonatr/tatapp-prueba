import { Controller, Get, Post, Body, Param, ParseIntPipe, Query, Put, UsePipes } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { 
  ApiBadRequestResponse, 
  ApiBody, 
  ApiInternalServerErrorResponse, 
  ApiNotFoundResponse, 
  ApiOkResponse, 
  ApiOperation, 
  ApiParam, 
  ApiQuery, 
  ApiTags 
} from '@nestjs/swagger';
import { ProductoDto } from './dto/producto.dto';
import { CategoriaDto } from './dto/categoria.dto';
import { UpdateItemProductoDto } from './dto/update.producto.dto'
import { ProductoValidationPipe } from './pipes/producto-validation/producto-validation.pipe';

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
  @ApiParam({ name: 'categoriaId', type: 'number', description: 'id de la categoria para filtrar'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id de la categoría no es válido'})
  @ApiNotFoundResponse({description: 'Categoría no encontrada o sin productos'})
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
  @ApiOperation({summary: 'Obtener el detalle de un producto'})
  @ApiParam({ name: 'idItem', type: 'number', description: 'id del producto'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del producto no es válido'})
  @ApiNotFoundResponse({description: 'Producto o servicio con ID no encontrado'})
  @UsePipes(ProductoValidationPipe)   //  validación de existencia del ID
  getDetalleItem(@Param('idItem', ParseIntPipe) idItem: number): ProductoDto {
    return this.productoService.getDetalleItem(idItem)
  }

  @Post('item')
  @ApiOperation({summary: 'Agregar item al catálogo'})
  @ApiBody({ type: ProductoDto, description: 'Objeto Producto a ingresar al producto'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del producto no es válido'})
  @ApiNotFoundResponse({description: 'La categoría especificada no existe'})
  @UsePipes(ProductoValidationPipe)   //  validación de nombre duplicado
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
  @ApiOperation({summary: 'Actualizar un item (producto o servicio) existente'})
  @ApiParam({ name: 'itemId', type: Number, description: 'id del item a actualizar'})
  @ApiBody({ type: UpdateItemProductoDto, description: 'Datos parciales del item a actualizar'})
  @ApiOkResponse({description: 'Item actualizado satisfactoriamente', isArray: false, type: ProductoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'Los datos ingresados no son válidos'})
  @ApiNotFoundResponse({description: 'Producto o servicio con ID no encontrado / Categoría destino no existe'})
  @UsePipes(ProductoValidationPipe)   //  valida ID + nombre duplicado si viene
  updateProduct(@Param('itemId', ParseIntPipe) itemId: number, @Body() updateItemProductoDto: UpdateItemProductoDto): ProductoDto {
    return this.productoService.editarItemProducto(itemId, updateItemProductoDto)
  }
}