import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Categoria } from './entities/categoria.entity';
import { Producto } from './entities/producto.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { UsuariosService } from 'src/usuarios/usuarios.service';

@Injectable()
export class CategoriaService {
  private productos: Producto[] = []; //Ermin: acá se deben crear datos dummy

  constructor(private readonly usuariosService: UsuariosService){}

  nombreModulo() {
    return 'Módulo: Productos';
  }

  ///CATEGORIAS///
  //Mostrar todas las categorias
  getCategorias() {
    const dummyCategorias: Categoria[] = [
      new Categoria('1','Salud y Belleza','www.lider.cl',1234,true),
      new Categoria('2','Hogar y Muebles','www.jumbo.cl',6789,false),
    ];
    return dummyCategorias;
    // const categorias: Categoria[] = [];
    // for (const producto of this.productos){
    //   if (!categorias.includes(producto.categoria)){
    //     categorias.push(producto.categoria)
    //   }
    // }
    // return categorias;
  }
  getCategoriaId(id: string): Categoria | undefined {
    return this.getCategorias().find(categoria => categoria.id === id);
  }
}









