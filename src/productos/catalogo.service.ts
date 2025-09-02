import { Injectable } from "@nestjs/common";
import { UsuariosService } from "src/usuarios/usuarios.service";
import { Producto } from "./entities/producto.entity";

@Injectable()
export class CatalogoService {
  private productos: Producto[] = []; //Ermin: acá se deben crear datos dummy

  constructor(private readonly usuariosService: UsuariosService){}

  ///CATALOGO///
  //  filtra el catalogo por categoria
  getFiltroCategoria(categoriaId?: string) {
    return `Filtrar por categoria ${categoriaId ?? '(vacío)'}`
  }
  //filtrart tipo
  getFiltroTipo(tipo?: `producto` | `servicio`) {
    return `Filtrar por Servicio o Producto ${tipo ?? '(vacío)'}`
  }
  getCatalogoTexto(texto?: string) {
    return `Buscar en catálogo por texto: ${texto ?? '(vacío)'}`
  }
}
