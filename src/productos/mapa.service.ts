import { Injectable } from '@nestjs/common';
import { MapaDTO } from './dto/mapa.dto';



@Injectable()
export class MapaService {
  private listaCategorias: MapaDTO[] = [];

  constructor() {
    this.inicializarDummysCategoriasMapa();
  }

  nombreModulo() {
    return 'Módulo: Mapa';
  }

  private inicializarDummysCategoriasMapa() {
    const categoria1 = new MapaDTO();
    categoria1.id = '1';
    categoria1.nombre = 'Belleza';
    categoria1.descripcion = 'Centro de podogoia';
    categoria1.ubicaciones = [
      { id: 's1', nombre: 'Pies felices', lat: -33.4489, lng: -70.6693 },
      { id: 's2', nombre: 'Camina tranquila', lat: -33.4570, lng: -70.6620 },
    ];

    const categoria2 = new MapaDTO();
    categoria2.id = '2';
    categoria2.nombre = 'Servicios';
    categoria2.descripcion = 'Servicios básicos cerca de ti';
    categoria2.ubicaciones = [
      { id: 's1', nombre: 'Farmacia Central', lat: -33.4500, lng: -70.6650 },
      { id: 's2', nombre: 'Banco Nacional', lat: -33.4522, lng: -70.6678 },
    ];

    this.listaCategorias.push(categoria1, categoria2);
  }

  ///CATEGORIAS///
  // Mostrar todas las categorías
  getCategoriasMapa() {
    return this.listaCategorias;
  }

  // Seleccionar algo en el mapa para visualizarlo
  getCategoriaIdMapa(id: string) {
    return this.listaCategorias.find(c => c.id === id);
  }
}