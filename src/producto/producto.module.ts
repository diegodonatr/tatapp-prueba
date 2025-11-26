import { Module } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { ProductoController } from './producto.controller';
import { ProductoValidationPipe } from './pipes/producto-validation/producto-validation.pipe';

@Module({
  controllers: [ProductoController],
  providers: [ProductoService, ProductoValidationPipe],
  exports: [ProductoService]
})
export class ProductoModule {}
