import { Module } from '@nestjs/common';
import { CarritoPedidosService } from './carrito-pedidos.service';
import { CarritoPedidosController } from './carrito-pedidos.controller';
import { PedidosService } from './pedidos.service';

@Module({
  controllers: [CarritoPedidosController],
  providers: [CarritoPedidosService, PedidosService],
  exports: [CarritoPedidosService, PedidosService]
})
export class CarritoPedidosModule {}
