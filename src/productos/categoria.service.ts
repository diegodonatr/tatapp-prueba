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
  getCategorias(): Categoria[] {
    const categorias: Categoria[] = [];
    for (const producto of this.productos){
      if (!categorias.includes(producto.categoria)){
        categorias.push(producto.categoria)
      }
    }
    return categorias;
  }

  ///CATALOGO///
  //  filtra el catalogo por categoria
  getFiltroCategoria(categoriaId?: string) {
    return `Filtrar por categoria `
  }
  //filtrart tipo
  getFiltroTipo(tipo?: `producto` | `servicio`) {
    return `Filtrar por Servicio o Producto `
  }
  getCatalogoTexto(texto?: string) {
    return `Buscar en catálogo por texto: ${texto ?? '(vacío)'}`
  }

  ///PUBLICACION///
  // filtrar por id 
  getFiltroId(id: string) {
    return `Filtrar por id de producto o servicio para obtener su detalle `
  }

  /// RESENIA ///
  // filtrar por reseñas
  getResenia(id: string, puntaje: number) {
    return `Filtrar por puntaje o publicacion con reseña`
  }

  getOfertas(): Producto[] {
    const productosEnOferta: Producto[] = [];
    for (const producto of this.productos) {
      if (producto.enOferta) {
        productosEnOferta.push(producto)
      }
    }

    return productosEnOferta;
  }

  getUltimosProductosComprados(idUsuario: string): Producto[] {
    const usuarioComprador: Usuario | undefined = this.usuariosService.getUsuarioById(idUsuario);
    if (!usuarioComprador){
      throw new InternalServerErrorException('Error en el Backend');
    }
    return usuarioComprador.productosComprados;
  }
}









