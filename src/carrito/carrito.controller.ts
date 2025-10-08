import { Controller, Get, Post, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { CarritoService } from './carrito.service';
import { CatalogoDto } from 'src/catalogo/dto/catalogo.dto';
import { ApiOperation, ApiBody, ApiOkResponse, ApiInternalServerErrorResponse, ApiBadRequestResponse, ApiParam } from '@nestjs/swagger';
import { CarritoDto } from './dto/carrito.dto';

@Controller('carrito')
export class CarritoController {
  constructor(private readonly carritoService: CarritoService) {}

  // Mostrar resumen del carrito
  @Get('resumen')
  @ApiOperation({summary: 'Mostrar el resumen del carrito'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', type: CatalogoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  mostrarResumenDelCarrito(): CatalogoDto[] {
    return this.carritoService.mostrarResumenDelCarrito();
  }

  // Agregar un item al carrito (dummy)
  @Post('agregar')
  @ApiOperation({summary: 'Agregar item al carrito'})
  @ApiBody({ type: CatalogoDto, description: 'Objeto CatalogoDto a ingresar al carrito'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', type: CatalogoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'Los datos ingresados no son válidos'})
  agregarItemAlCarrito(@Body() item: CatalogoDto): CatalogoDto {
    return this.carritoService.agregarItemAlCarrito(item);
  }

  // Sumar o quitar 1 unidad de un item
  @Post('sumar-o-quitar/:itemId')
  @ApiOperation({summary: 'Agregar o quitar una unidad de un item del carrito'})
  @ApiParam({ name: 'itemId', type: Number, description: 'id del item a modificar'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del item no es válido'})
  sumarOQuitarProductoServicioCarrito(@Param('itemId', ParseIntPipe) itemId: number): string {
    return this.carritoService.sumarOQuitarProductoServicioCarrito(itemId);
  }

  // Eliminar un item del carrito por id
  @Delete('eliminar/:itemId')
  @ApiOperation({summary: 'Eliminar un item del carrito'})
  @ApiParam({ name: 'itemId', type: Number, description: 'id del item a eliminar'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del item no es válido'})
  eliminarItemDelCarrito(@Param('itemId', ParseIntPipe) itemId: number): string {
    return this.carritoService.eliminarItemDelCarrito(Number(itemId));
  }

  // Limpiar todo el carrito
  @Delete('limpiar')
  @ApiOperation({summary: 'Limpiar todo el carrito'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  limpiarTodoElCarrito(): string {
    return this.carritoService.limpiarTodoElCarrito();
  }

  // Obtener historial de pedidos
  @Get('historial/:usuarioId')
  @ApiOperation({summary: 'Obtener historial de pedidos de un usuario'})
  @ApiParam({ name: 'usuarioId', type: Number, description: 'id del usuario para obtener pedidos'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del usuario no es válido'})
  getHistorialDePedidos(@Param('usuarioId', ParseIntPipe) usuarioId: number) {
    return this.carritoService.getHistorialDePedidos(usuarioId);
  }
}