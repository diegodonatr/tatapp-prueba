import { Injectable, NotFoundException } from '@nestjs/common';
import { InformacionEquipoDTO } from './dto/equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';
import { AreasEquipo,} from './enum/areas-equipo.enum';
import { Integrante } from './entities/integrante.entity';
import { Equipo } from './entities/equipo.entity';
import { IntegrantesPorAreaYLiderDTO } from './dto/integrantes-area-lider.dto';
import { EcommerceDto } from './dto/ecommerce.dto';
import { IntegrantesPorAreaDTO } from './dto/integrantes-area.dto';


@Injectable()
export class EquipoService {
  // Inicializar variables importantes
  integrantes: Integrante[] = [];
  equipo: Equipo;
  lideres: Integrante[];

  constructor() {
    // Crear listado de Integrantes del grupo
    this.inicializarIntegrantes();
    // Crear listado de lideres
    this.inicializarLideres();
  }

  inicializarIntegrantes() {
    this.integrantes.push(
      new Integrante('19747126-3', 'Diego Andrés Madrid Martinez', AreasEquipo.UX_UI, false),
      new Integrante('15206737-2', 'Juan Luis Aguilera León', AreasEquipo.UX_UI, false),
      new Integrante('13929090-9', 'Cecilia María Melillán Furicoyán', AreasEquipo.UX_UI, true),
      new Integrante('27896261-K', 'Rosa Guadalupe Quintero Abreu', AreasEquipo.UX_UI, false),

      new Integrante('19846279-9', 'Fabian Esteban Herrera Villagra', AreasEquipo.FRONTEND, false),
      new Integrante('17317031-9', 'Cristian Alonso Olivares Herrera', AreasEquipo.FRONTEND, false),
      new Integrante('18064090-8', 'Michelle Carolina Navia Zuñiga', AreasEquipo.FRONTEND, true),

      new Integrante('18721293-6', 'Diego Hernán Donat Riquelme', AreasEquipo.BACKEND, true),
      new Integrante('17010245-2', 'Andrés Jara Espinoza', AreasEquipo.BACKEND, false),
      new Integrante('20146231-2', 'Valentina Constanza Villanueva Ortiz', AreasEquipo.BACKEND, false),
      new Integrante('13434211-0', 'Ermin José Volke Gaete', AreasEquipo.BACKEND, false),

      new Integrante('19468722-2', 'Camilo Gabriel Casanova Gallegos', AreasEquipo.MOBILE, true),
      new Integrante('16519431-4', 'Alejandro Leonardo Del Campo Orozco', AreasEquipo.MOBILE, false)
    )
  }

  inicializarLideres() {
    this.lideres = this.integrantes.filter(i => i.lider === true);
  }

  //0. Nombre modulo
  getNombreModulo() {
    const dummyEquipo = new Equipo(
      'Celula Dante',
      Object.values(AreasEquipo).filter(v => typeof v === 'string') as AreasEquipo[],
    this.integrantes,
    this.lideres,
      
      
    );
    return dummyEquipo;
  }
  //1. Información del equipo
  getInformacionEquipo(): InformacionEquipoDTO {
    const infoAreasIntegrantes = new IntegrantesPorAreaDTO();
    const infoEquipo = new InformacionEquipoDTO()

    for (const integrante of this.integrantes) {
      infoAreasIntegrantes[integrante.area].push(integrante);
    }

    infoEquipo.nombre = 'Célula Dante';
    infoEquipo.areas = Object.values(AreasEquipo) as AreasEquipo[];
    infoEquipo.integrantes = infoAreasIntegrantes;
    infoEquipo.lideres = this.lideres;

    return infoEquipo;
  }

  //2. Filtrar integrantes segun su area, indicando quien es el lider de dicha area
  getIntegrantesArea(area: AreasEquipo): IntegrantesPorAreaYLiderDTO {
    const integrantesConsultados = this.integrantes.filter((integrante) => integrante.area === area);
    if (integrantesConsultados.length === 0) {
      throw new NotFoundException(`No hay integrante para el área ${area}`);
    }

    const liderArea = integrantesConsultados.find((integrante) => integrante.lider == true);
    if (!liderArea) {
      throw new NotFoundException(`No hay hay lider definido para esta área`);
    }

    const integrantesPorAreaYLider = new IntegrantesPorAreaYLiderDTO();
    integrantesPorAreaYLider.integrantesArea = integrantesConsultados;
    integrantesPorAreaYLider.liderArea = liderArea;
    return integrantesPorAreaYLider;
  }

  //3. Conseguir todos los integrantes del equipo
  getTodosLosIntegrantes(): Integrante[] {
    return this.integrantes;
  }

  //4. De acuerdo con un rut, retornar el integrante al que corresponde
  GetFiltrarPorRut(rut: string): Integrante {
    const intg = this.integrantes.find(i => i.rut === rut)
    if (intg) {
      return intg
    } else {
      throw new NotFoundException(`No existe integrante con rut ${rut} en este grupo`)
    }
  }

  //5. Crear una lista de cada area con sus respectivos integrantes
  getIntegrantesPorArea() {
    const integrantesPorArea = {
      UX_UI: [] as Integrante[],
      FRONTEND: [] as Integrante[],
      BACKEND: [] as Integrante[],
      MOBILE: [] as Integrante[],
    };
    for (let i = 0; i < this.integrantes.length; i++) {
      const integrante = this.integrantes[i]

      if (integrante.area === AreasEquipo.UX_UI) {
        integrantesPorArea.UX_UI.push(integrante);
      } else if (integrante.area === AreasEquipo.FRONTEND) {
        integrantesPorArea.FRONTEND.push(integrante);
      } else if (integrante.area === AreasEquipo.BACKEND) {
        integrantesPorArea.BACKEND.push(integrante);
      } else if (integrante.area === AreasEquipo.MOBILE) {
        integrantesPorArea.MOBILE.push(integrante);
      }
    }
    return integrantesPorArea
  }

  //6. Informacion del E-Commerce (nombre, descripción, tipo y objetivos)
  getEcommerce(): EcommerceDto {
    return {
      nombre: 'Tatapp',
      descripcion: 'Plataforma E-commerce',
      tipo: 'B2C',
      objetivos: ['Crear una plataforma de e-commerce que permita a los usuarios comprar productos de manera fácil y rápida.']
    };
  }
}

