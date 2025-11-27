import { Module } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { ProductoController } from './producto.controller';
import { ProductoValidationPipe } from './pipes/producto-validation/producto-validation.pipe';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { Categoria } from './entities/categoria.entity';
import { SubCategoria } from './entities/subcategoria.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Producto, Categoria, SubCategoria])
  ],
  controllers: [ProductoController],
  providers: [ProductoService, ProductoValidationPipe],
  exports: [ProductoService]
})
export class ProductoModule {}
