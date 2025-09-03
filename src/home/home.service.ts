import { Injectable } from '@nestjs/common';
import { CreateHomeDto } from './dto/create-home.dto';
import { UpdateHomeDto } from './dto/update-home.dto';
import { Categoria } from 'src/productos/entities/categoria.entity';
import { Producto } from 'src/productos/entities/producto.entity';
import { CatalogoService } from 'src/productos/catalogo.service';
import { PublicacionService } from 'src/productos/publicacion.service';
import { ReseniaService } from 'src/productos/resenia.service';
import { CategoriaService } from 'src/productos/categoria.service';
import { PreguntasYRespuestasDto } from './dto/pyr.dto';

@Injectable()
export class HomeService {
  private preguntasYRespuestas: PreguntasYRespuestasDto[] = [];
  constructor(
    private readonly categoriaService: CategoriaService,
    private readonly catalogoService: CatalogoService,
    private readonly publicacionService: PublicacionService,
    private readonly reseniaService: ReseniaService,
  ) {
    this.inicializarPreguntasFrecuentes();
  }

  inicializarPreguntasFrecuentes() {
    const preguntaFrecuente1 = new PreguntasYRespuestasDto();
    const preguntaFrecuente2 = new PreguntasYRespuestasDto();
    const preguntaFrecuente3 = new PreguntasYRespuestasDto();

    preguntaFrecuente1.pregunta = '¿Hacen envíos a todo Chile?', 'R: Sí, realizamos envíos a todo el país';
    preguntaFrecuente1.respuesta = 'R: Sí, realizamos envíos a todo el país';

    preguntaFrecuente2.pregunta = '¿Puedo devolver un producto?';
    preguntaFrecuente2.respuesta = 'R: Sí, aceptamos devoluciones dentro de los 30 días';

    preguntaFrecuente3.pregunta = '¿Tienen tienda física?'
    preguntaFrecuente3.respuesta = 'R: No, somos solo tienda online'

    this.preguntasYRespuestas.push(preguntaFrecuente1, preguntaFrecuente2, preguntaFrecuente3);
  }

  mostrarCategorias() {
    return this.categoriaService.getCategorias();
  }

  mostrarOfertas() {
    return this.publicacionService.getOfertas();
  }

  mostrarUltimosProductosComprados() {
    return this.publicacionService.getUltimosProductosComprados();
  }

  mostrasPreguntasFrecuentas(): PreguntasYRespuestasDto[] {
    return this.preguntasYRespuestas;
  }
}
