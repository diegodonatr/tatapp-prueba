import { Injectable } from '@nestjs/common';
import { CreateHomeDto } from './dto/create-home.dto';
import { UpdateHomeDto } from './dto/update-home.dto';
import { Categoria } from 'src/productos/entities/categoria.entity';
import { Producto } from 'src/productos/entities/producto.entity';
import { CatalogoService } from 'src/productos/catalogo.service';
import { PublicacionService } from 'src/productos/publicacion.service';
import { ReseniaService } from 'src/productos/resenia.service';
import { CategoriaService } from 'src/productos/categoria.service';

@Injectable()
export class HomeService {
  constructor(
    private readonly categoriaService: CategoriaService,
    private readonly catalogoService: CatalogoService,
    private readonly publicacionService: PublicacionService,
    private readonly reseniaService: ReseniaService
  ) { }

  mostrarCategorias(): Categoria[] {
    return this.categoriaService.getCategorias();
  }

  mostrarOfertas(): Producto[] {
    return this.publicacionService.getOfertas();
  }

  mostrarUltimosProductosComprados(idUsuario: string): Producto[] {
    return this.publicacionService.getUltimosProductosComprados(idUsuario);
  }
}
