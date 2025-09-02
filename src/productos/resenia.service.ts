import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { Producto } from "./entities/producto.entity";

@Injectable()
export class ReseniaService {
  private productos: Producto[] = []; //Ermin: acá se deben crear datos dummy

  constructor(){}

  /// RESENIA ///
  // filtrar por reseñas
  getResenia(id: string, puntaje: number) {
    return `Filtrar por puntaje o publicacion con reseña`
  }

}