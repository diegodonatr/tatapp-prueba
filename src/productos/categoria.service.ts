import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Categoria } from './entities/categoria.entity';
import { Producto } from './entities/producto.entity';
import { CategoriaDto } from './dto/categoria.dto';

@Injectable()
export class CategoriaService {
  private listaCategorias: CategoriaDto[] =[];
  
  constructor(){
    this.inicializarDummysCategorias();
  }

  nombreModulo() {
    return 'Módulo: Productos';
  }

  inicializarDummysCategorias() {
    const categoria1 = new CategoriaDto();
    const categoria2 = new CategoriaDto();

    categoria1.id = '1';
    categoria1.nombre = 'Salud y Belleza';
    categoria1.iconoUrl = 'www.lider.cl';
    categoria1.orden = 1;

    categoria2.id = '2';
    categoria2.nombre = 'Hogar y Muebles';
    categoria2.iconoUrl = 'www.jumbo.cl';
    categoria2.orden = 2;

    this.listaCategorias.push(categoria1, categoria2);
  }

  ///CATEGORIAS///
  //Mostrar todas las categorias
  getCategorias() {
    return this.listaCategorias;
  }

  getCategoriaId(id: string) {
    return this.listaCategorias[1];
  }
}









