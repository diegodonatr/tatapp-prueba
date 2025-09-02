import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CarritoPedidosService } from './carrito-pedidos.service';
import { CreateCarritoPedidoDto } from './dto/carrito.resumen.dto ';
import { UpdateCarritoPedidoDto } from './dto/update-carrito-pedido.dto';
import { CarritoAgregarDTO } from './dto/agregar.carrito.dto';
import { CarritoActualizarCantidadDTO } from './dto/actualizar.carrito.dto';
import { PedidosService } from './pedidos.service';
import { CheckoutService } from './checkout.service';
import { ApiBody, ApiOkResponse, ApiParam } from '@nestjs/swagger';
import { HistorialPedidoDto } from './dto/historial-pedido.dto';

@Controller('carrito-pedidos')
export class CarritoPedidosController {
  constructor(
    private readonly carritoPedidosService: CarritoPedidosService,
    private readonly pedidoService: PedidosService,
    private readonly checkoutService: CheckoutService
  ) { }

  @Get()
  getnombre() {
    return this.carritoPedidosService.nombreModulo();
  }
  ///CARRITO///
   // :Agregar publicación/servicio
  @Post('items')
  @ApiBody({type: CarritoAgregarDTO})
  agregar(@Body() dto: CarritoAgregarDTO) {
    return this.carritoPedidosService.agregar(dto);
  }

  // Actualizar cantidad
  @Patch('items/:publicacionId')
  actualizarCantidad(
    @Param('publicacionId') publicacionId: string,
    @Body() dto: CarritoActualizarCantidadDTO,
  ) {
    return this.carritoPedidosService.actualizarCantidad(publicacionId, dto);
  }

  // Eliminar ítem
  @Delete('items/:publicacionId')
  eliminar(@Param('publicacionId') publicacionId: string) {
    return this.carritoPedidosService.eliminar(publicacionId);
  }

  // Vaciar carrito
  @Delete()
  limpiar() {
    return this.carritoPedidosService.limpiar();
  }

  ///PEDIDO///
  // HU5: Historial
  @Get('historial')
  @ApiOkResponse({type: HistorialPedidoDto})
  getPedidos() {
    return this.pedidoService.getPedidos();
  }

  // HU5: Detalle
  @Get('historial/:pedidoId')
  getPedidoDetalle(@Param('pedidoId') pedidoId: string) {
    return this.pedidoService.getPedidoDetalle(pedidoId);
  }

  // HU5: Repetir pedido
  @Post('historial/:pedidoId/reordenar')
  reordenar(@Param('pedidoId') pedidoId: string) {
    return this.pedidoService.reordenar(pedidoId);
  }

  //CHECKOUT
 //  Mostrar carrito
  @Get('resumen')
  getResumenCarrito() {
    return this.checkoutService.getResumenCarrito();
  }
}
