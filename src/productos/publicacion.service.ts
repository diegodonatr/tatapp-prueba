import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { OfertaDto } from "./dto/oferta.dto";
import { UltimosProductosCompradosDto } from "./dto/productos-comprados.dto";
import { Producto } from "./entities/producto.entity";
import { ProductoDto } from "./dto/producto.dto";

@Injectable()
export class PublicacionService {
    private listaProductos: ProductoDto[] = [];
    private listaOfertas: OfertaDto[] = [];
    private listaProductosComprados: UltimosProductosCompradosDto[] = [];

    constructor() { 
        this.inicializarOfertas();
        this.inicializarProductosComprados();
        this.inicializarProductos();
    }

    inicializarProductos() {
        const elemento1 = new ProductoDto();

        elemento1.nombre = 'Shampoo';
        elemento1.descripcion = 'Artículo de aseo personal';
        elemento1.enOferta = true;
        elemento1.precio = 5900;
        elemento1.proveedor = 'Lider'
        elemento1.categoria = 'Aseo personal'

        this.listaProductos.push(elemento1);
    }

    inicializarOfertas() {
        const oferta1 = new OfertaDto();
        const oferta2 = new OfertaDto();
        const oferta3 = new OfertaDto();

        oferta1.nombre = 'Shampoo';
        oferta1.precio = 10000;
        oferta1. rebaja = '30%'

        oferta2.nombre = 'Acondicionador';
        oferta2.precio = 9000;
        oferta2. rebaja = '40%'

        oferta3.nombre = 'Tapsin';
        oferta3.precio = 990;
        oferta3. rebaja = '15%'

        this.listaOfertas.push(oferta1, oferta2, oferta3);
    }

    inicializarProductosComprados() {
        const producto1 = new UltimosProductosCompradosDto();
        const producto2 = new UltimosProductosCompradosDto();

        producto1.nombre = 'Paracetamol';
        producto1.precio = 2000;
        producto1.fechaCompra = new Date();

        producto2.nombre = 'Cortauñas';
        producto2.precio = 2500;
        producto2.fechaCompra = new Date();

        this.listaProductosComprados.push(producto1, producto2);

        return this.listaProductosComprados;
    }

    ///PUBLICACION///
    // filtrar por id 
    getFiltroId(id: string){
        return this.listaProductos[0];
    }

    getOfertas() {
        return this.listaOfertas;
    }

    getUltimosProductosComprados(): UltimosProductosCompradosDto[] {
        return this.listaProductosComprados;
    }
}