import { Injectable } from "@nestjs/common";
import { CategoriaService } from "./categoria.service";
import { ProductosCatalogoDto } from "./dto/productos-catalogo.dto";

@Injectable()
export class CatalogoService {
  listaProductosEnCatalogo: ProductosCatalogoDto[] = [];
  constructor(private readonly categoriaService: CategoriaService){
    this.inicializarCatalogo();
  }

  inicializarCatalogo() {
    const elemento1 = new ProductosCatalogoDto();
    const elemento2 = new ProductosCatalogoDto();

    elemento1.nombreProducto = 'Bloqueador';
    elemento1.precio = 5000;
    elemento1.categoria = '1'
    elemento1.tipo = 'producto'

    elemento2.nombreProducto = 'Masaje capilar';
    elemento2.precio = 30990;
    elemento2.categoria = '2'
    elemento2.tipo = 'servicio'

    this.listaProductosEnCatalogo.push(elemento1, elemento2);
  }

  ///CATALOGO///
  //  filtra el catalogo por categoria
  getFiltroCategoria(categoriaId?: string): ProductosCatalogoDto {
    return this.listaProductosEnCatalogo[1];
  }
  //filtrar tipo
  getFiltroTipo(tipo?: `producto` | `servicio`): ProductosCatalogoDto {
    return this.listaProductosEnCatalogo[1];
  }
  getCatalogoTexto(texto?: string): ProductosCatalogoDto[] {
    return this.listaProductosEnCatalogo;
  }
}
