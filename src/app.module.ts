import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EquipoModule } from './equipo/equipo.module';
import { ProductosModule } from './productos/productos.module';
import { CarritoPedidosModule } from './carrito-pedidos/carrito-pedidos.module';
import { HomeModule } from './home/home.module';

@Module({
  imports: [EquipoModule, ProductosModule, CarritoPedidosModule, HomeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
