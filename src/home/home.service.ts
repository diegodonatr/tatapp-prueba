import { Injectable } from '@nestjs/common';
import { CreateHomeDto } from './dto/create-home.dto';
import { UpdateHomeDto } from './dto/update-home.dto';
import { Categoria } from 'src/productos/entities/categoria.entity';
import { Producto } from 'src/productos/entities/producto.entity';
import { CatalogoService } from 'src/productos/catalogo.service';
import { PublicacionService } from 'src/productos/publicacion.service';
import { ReseniaService } from 'src/productos/resenia.service';
import { CategoriaService } from 'src/productos/categoria.service';
import { PreguntasYRespuestas } from './entities/preguntas-respuestas';

@Injectable()
export class HomeService {
  preguntasYRespuestas: PreguntasYRespuestas[] = []; //dummys
  constructor(
    private readonly categoriaService: CategoriaService,
    private readonly catalogoService: CatalogoService,
    private readonly publicacionService: PublicacionService,
    private readonly reseniaService: ReseniaService,
    //inicializarPreguntasFrecuentes
  ) {}

  inicializarPreguntasFrecuentes() {
    const dummyPreguntasFrecuentes = [
      new PreguntasYRespuestas('¿Cuál es el horario de atención?', 'R: Lunes a Viernes de 9:00 a 18:00'),
      new PreguntasYRespuestas('¿Hacen envíos a todo Chile?', 'R: Sí, realizamos envíos a todo el país'),
      new PreguntasYRespuestas('¿Puedo devolver un producto?', 'R: Sí, aceptamos devoluciones dentro de los 30 días'),
      new PreguntasYRespuestas('¿Tienen tienda física?', 'R: No, somos solo tienda online'),
    ];
    this.preguntasYRespuestas.push(...dummyPreguntasFrecuentes);
    return this.preguntasYRespuestas;
  }

  mostrarCategorias() {
    return this.categoriaService.getCategorias();
  }

  mostrarOfertas() {
    return this.publicacionService.getOfertas();
  }

  mostrarUltimosProductosComprados(idUsuario: string) {
    return this.publicacionService.getUltimosProductosComprados(idUsuario);
  }

  mostrasPreguntasFrecuentas(): PreguntasYRespuestas[] {
    return this.preguntasYRespuestas;
  }
}
