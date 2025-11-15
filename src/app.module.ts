import { MiddlewareConsumer, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EquipoModule } from './equipo/equipo.module';
import { TataMiddleware } from './tata-middleware/tata.middleware';
import { ConfigModule } from '@nestjs/config';
import { ProductoModule } from './producto/producto.module';
import { UsuarioModule } from './usuario/usuario.module';
import { CarritoModule } from './carrito/carrito.module';
import { ServicioModule } from './servicio/servicio.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.example']
    }),
    EquipoModule, ProductoModule, UsuarioModule, CarritoModule, ServicioModule],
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
