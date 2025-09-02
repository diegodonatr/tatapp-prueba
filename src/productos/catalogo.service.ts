import { Injectable } from "@nestjs/common";
import { UsuariosService } from "src/usuarios/usuarios.service";
import { Producto } from "./entities/producto.entity";
import { CategoriaService } from "./categoria.service";

@Injectable()
export class CatalogoService {
  private productos: Producto[] = [];

  constructor(private readonly usuariosService: UsuariosService,
    private readonly categoriaService: CategoriaService
  ){}

  ///CATALOGO///
  //  filtra el catalogo por categoria
  getFiltroCategoria(categoriaId?: string) {
    return this.categoriaService.getCategoriaId("1");
  }
  //filtrar tipo
  getFiltroTipo(tipo?: `producto` | `servicio`) {
    return `Filtrar por Servicio o Producto ${tipo ?? '(vacío)'}`
  }
  getCatalogoTexto(texto?: string) {
    return `Buscar en catálogo por texto: ${texto ?? '(vacío)'}`
  }
}
