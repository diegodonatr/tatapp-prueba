import { Injectable } from '@nestjs/common';
import { CreateHomeDto } from './dto/create-home.dto';
import { UpdateHomeDto } from './dto/update-home.dto';
import { Categoria } from 'src/productos/entities/categoria.entity';
import { ProductosService } from 'src/productos/productos.service';
import { Producto } from 'src/productos/entities/producto.entity';

@Injectable()
export class HomeService {
  constructor(private readonly productosService: ProductosService){}
  
  mostrarCategorias(): Categoria[] {
    return this.productosService.getCategorias();
  }

  mostrarOfertas(): Producto[] {
    return this.productosService.getOfertas();
  }

  mostrarUltimosProductosComprados(idUsuario: string): Producto[]{
    return this.productosService.getUltimosProductosComprados(idUsuario);
  }
}
