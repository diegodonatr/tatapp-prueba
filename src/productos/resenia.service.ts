import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { Producto } from "./entities/producto.entity";
import { ReseniaDto } from "./dto/resenia.dto";

@Injectable()
export class ReseniaService {
  private listaResenias: ReseniaDto[] = [];

  constructor(){}

  inicializarResenias() {
    const resenia1 = new ReseniaDto();

    resenia1.autor = 'José Pérez';
    resenia1.fecha = new Date();
    resenia1.puntaje = 5;
    resenia1.texto = 'Excelente producto';

    this.listaResenias.push(resenia1);
  }

  /// RESENIA ///
  // filtrar por reseñas
  getResenia(id: string, puntaje: number): ReseniaDto {
    return this.listaResenias[0];
  }
}