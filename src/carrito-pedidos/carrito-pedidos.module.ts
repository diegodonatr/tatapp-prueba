import { Module } from '@nestjs/common';
import { CarritoPedidosService } from './carrito-pedidos.service';
import { CarritoPedidosController } from './carrito-pedidos.controller';
import { PedidosService } from './pedidos.service';
import { CheckoutService } from './checkout.service';

@Module({
  controllers: [CarritoPedidosController],
  providers: [CarritoPedidosService, PedidosService, CheckoutService],
  exports: [CarritoPedidosService, PedidosService, CheckoutService]
})
export class CarritoPedidosModule {}
