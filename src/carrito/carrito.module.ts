import { Module } from '@nestjs/common';
import { CarritoService } from './carrito.service';
import { CarritoController } from './carrito.controller';
import { ProductoModule } from 'src/producto/producto.module';

@Module({
  imports: [ProductoModule],
  controllers: [CarritoController],
  providers: [CarritoService],
})
export class CarritoModule {}
