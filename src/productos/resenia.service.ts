import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { Producto } from "./entities/producto.entity";
import { UsuariosService } from "src/usuarios/usuarios.service";
import { Usuario } from "src/usuarios/entities/usuario.entity";

@Injectable()
export class ReseniaService {
  private productos: Producto[] = []; //Ermin: acá se deben crear datos dummy

  constructor(private readonly usuariosService: UsuariosService){}

  /// RESENIA ///
  // filtrar por reseñas
  getResenia(id: string, puntaje: number) {
    return `Filtrar por puntaje o publicacion con reseña`
  }

}