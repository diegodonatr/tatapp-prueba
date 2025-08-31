import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EquipoModule } from './equipo/equipo.module';
import { ProductosModule } from './productos/productos.module';
import { CarritoPedidosModule } from './carrito-pedidos/carrito-pedidos.module';
import { HomeModule } from './home/home.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { PedidosService } from './pedidos/pedidos.service';

@Module({
  imports: [EquipoModule, ProductosModule, CarritoPedidosModule, HomeModule, UsuariosModule],
  controllers: [AppController],
  providers: [AppService, PedidosService],
})
export class AppModule {}
