import { Module } from '@nestjs/common';
import { CarritoService } from './carrito.service';
import { CarritoController } from './carrito.controller';
import { CatalogoModule } from 'src/catalogo/catalogo.module';

@Module({
  imports: [CatalogoModule],
  controllers: [CarritoController],
  providers: [CarritoService],
})
export class CarritoModule {}
