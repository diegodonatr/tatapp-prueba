import { Controller, Get, Post, Delete, Param, Body, ParseIntPipe } from '@nestjs/common';
import { CarritoService } from './carrito.service';
import { ProductoDto } from 'src/producto/dto/producto.dto';
import { ApiOperation, ApiBody, ApiOkResponse, ApiInternalServerErrorResponse, ApiBadRequestResponse, ApiParam, ApiCreatedResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { CarritoDto } from './dto/carrito.dto';
import { CheckoutDto } from './dto/checkout.dto';
import { PedidoDto } from './dto/pedido.dto';

@Controller('carrito')
export class CarritoController {
  constructor(private readonly carritoService: CarritoService) {}

  
  @Get('resumen')
  @ApiOperation({summary: 'Mostrar el resumen del carrito'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', type: CarritoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  mostrarResumenDelCarrito(): CarritoDto {
    return this.carritoService.mostrarResumenDelCarrito();
  }

  
  @Post('agregar')
  @ApiOperation({summary: 'Agregar item al carrito'})
  @ApiBody({ type: ProductoDto, description: 'Objeto ProductoDto a ingresar al carrito'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', type: CarritoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'Los datos ingresados no son válidos'})
  agregarItemAlCarrito(@Body() item: ProductoDto): CarritoDto {
    return this.carritoService.agregarItemAlCarrito(item);
  }

  @Post('agregar/:itemId') 
  @ApiOperation({summary: 'Agregar item al carrito por su ID de catálogo'})
  @ApiParam({ name: 'itemId', type: Number, description: 'ID del item (producto o servicio) disponible en el catálogo'})
  @ApiOkResponse({description: 'Item agregado satisfactoriamente', type: CarritoDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El ID del item no es válido'})
  @ApiNotFoundResponse({description: 'El item no existe en el catálogo'})
  agregarItemAlCarritoPorId(@Param('itemId', ParseIntPipe) itemId: number): CarritoDto {
      return this.carritoService.agregarItemAlCarritoPorId(itemId);
  }

  
  @Delete('eliminar/:itemId')
  @ApiOperation({summary: 'Eliminar un item del carrito'})
  @ApiParam({ name: 'itemId', type: Number, description: 'id del item a eliminar'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del item no es válido'})
  @ApiNotFoundResponse({description: 'El item no se encontró en el carrito'})
  eliminarItemDelCarrito(@Param('itemId', ParseIntPipe) itemId: number): string {
    return this.carritoService.eliminarItemDelCarrito(Number(itemId));
  }

  
  @Delete('limpiar')
  @ApiOperation({summary: 'Limpiar todo el carrito'})
  @ApiOkResponse({description: 'Respuesta satisfactoria'})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  limpiarTodoElCarrito(): string {
    return this.carritoService.limpiarTodoElCarrito();
  }
  @Post('checkout')
  @ApiOperation({ summary: 'Finalizar la compra y crear un pedido' })
  @ApiBody({ type: CheckoutDto, description: 'Datos de dirección y pago para el checkout' })
  @ApiCreatedResponse({ description: 'Pedido creado exitosamente', type: PedidoDto }) // <-- Usar 201 Created
  @ApiBadRequestResponse({ description: 'El carrito está vacío o los datos no son válidos' })
  @ApiInternalServerErrorResponse({ description: 'Error inesperado del servidor' })
  finalizarCompra(@Body() checkoutDto: CheckoutDto): PedidoDto {
    return this.carritoService.finalizarCompra(checkoutDto);
  }

  // Obtener historial de pedidos
  @Get('historial/:usuarioId')
  @ApiOperation({summary: 'Obtener historial de pedidos de un usuario'})
  @ApiParam({ name: 'usuarioId', type: Number, description: 'id del usuario para obtener pedidos'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', type: PedidoDto, isArray: true })
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del usuario no es válido'})
  @ApiNotFoundResponse({description: 'Usuario o historial no encontrado'})
  getHistorialDePedidos(@Param('usuarioId', ParseIntPipe) usuarioId: number): PedidoDto[] {
    return this.carritoService.getHistorialDePedidos(usuarioId);
  }
}