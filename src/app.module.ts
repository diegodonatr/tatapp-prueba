import { MiddlewareConsumer, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EquipoModule } from './equipo/equipo.module';
import { ProductosModule } from './productos/productos.module';
import { CarritoPedidosModule } from './carrito-pedidos/carrito-pedidos.module';
import { HomeModule } from './home/home.module';
import { TataMiddleware } from './tata-middleware/tata.middleware';

@Module({
  imports: [EquipoModule, ProductosModule, CarritoPedidosModule, HomeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  configure(consumer:MiddlewareConsumer){
    consumer
    .apply(TataMiddleware)
    .forRoutes('*');
  }
}
