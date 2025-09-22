import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CarritoPedidosService } from './carrito-pedidos.service';
import { CreateCarritoPedidoDto } from './dto/carrito.resumen.dto';
import { UpdateCarritoPedidoDto } from './dto/update-carrito-pedido.dto';
import { CarritoAgregarDTO } from './dto/agregar.carrito.dto';
import { CarritoActualizarCantidadDTO } from './dto/actualizar.carrito.dto';
import { PedidosService } from './pedidos.service';
import { CheckoutService } from './checkout.service';
import { ApiBody, ApiOkResponse, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { HistorialPedidoDto } from './dto/historial-pedido.dto';
import { PedidoResumenDTO } from './dto/pedido.resumen.dto';

@Controller('carrito-pedidos')
export class CarritoPedidosController {
  constructor(
    private readonly carritoPedidosService: CarritoPedidosService,
    private readonly pedidoService: PedidosService,
    private readonly checkoutService: CheckoutService
  ) { }
  @ApiResponse({status:400, description: 'Bad Request'})
  @ApiResponse({status:401, description: 'Unauthorized'})
  @ApiResponse({status:403, description: 'Forbidden.'})
  @ApiResponse({status:404, description: 'Not Found'})
  @ApiResponse({status:500, description: 'Internal Server Error'})

  @ApiOperation({summary: 'Carrito y Pedidos'})
  @Get()
  getNombre() {
    return this.carritoPedidosService.nombreModulo();
  }
  ///CARRITO///
   // :Agregar publicación/servicio
  @Post('items')
  @ApiOperation({summary: 'Agregar publicación/servicio al carrito'})
  @ApiBody({type: CarritoAgregarDTO})
  agregar(@Body() dto: CarritoAgregarDTO) {
    return this.carritoPedidosService.agregar(dto);
  }

  // Actualizar cantidad
  @Patch('items/:publicacionId')
  @ApiOperation({summary: 'Actualizar la cantidad de un producto/servicio en el carrito'})
  @ApiParam({ name: 'publicacionId', type: String, description: 'id de la publicación' })
  actualizarCantidad(
    @Param('publicacionId') publicacionId: string,
    @Body() dto: CarritoActualizarCantidadDTO,
  ) {
    return this.carritoPedidosService.actualizarCantidad(publicacionId, dto);
  }

  // Eliminar ítem
  @Delete('items/:publicacionId')
  @ApiOperation({summary: 'Eliminar un producto/servicio del carrito'})
  @ApiParam({ name: 'publicacionId', type: String, description: 'id de la publicación' })
  eliminar(@Param('publicacionId') publicacionId: string) {
    return this.carritoPedidosService.eliminar(publicacionId);
  }

  // Vaciar carrito
  @Delete()
  @ApiOperation({summary: 'Vaciar el carrito'})
  @ApiOkResponse({type: CreateCarritoPedidoDto})
  limpiar() {
    return this.carritoPedidosService.limpiar();
  }

  ///PEDIDO///
  // HU5: Historial
  @Get('historial')
  @ApiOperation({summary: 'Ver el historial de pedidos realizados'})  
  @ApiOkResponse({type: HistorialPedidoDto})
  getPedidos() {
    return this.pedidoService.getPedidos();
  }

  // HU5: Detalle
  @Get('historial/:pedidoId')
  @ApiOperation({summary: 'Ver el detalle de un pedido pasado'})
  @ApiParam({name: 'pedidoId', type: String, description: 'id interno del pedido'})
  @ApiOkResponse({type: HistorialPedidoDto})
  getPedidoDetalle(@Param('pedidoId') pedidoId: string): HistorialPedidoDto {
    return this.pedidoService.getPedidoDetalle(pedidoId);
  }

  // HU5: Repetir pedido
  @Post('historial/:pedidoId/reordenar')
  @ApiOperation({summary: 'Repetir un pedido pasado'})
  reordenar(@Param('pedidoId') pedidoId: string) {
    return this.pedidoService.reordenar(pedidoId);
  }

  //CHECKOUT
 //  Mostrar carrito
  @Get('resumen')
  @ApiOperation({summary: 'Mostrar el checkout del carrito'})
  @ApiOkResponse({type: PedidoResumenDTO})
  getResumenCarrito(): PedidoResumenDTO {
    return this.checkoutService.getResumenCarrito();
  }
}
