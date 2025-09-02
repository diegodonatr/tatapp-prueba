import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { Producto } from "./entities/producto.entity";
import { UsuariosService } from "src/usuarios/usuarios.service";
import { Usuario } from "src/usuarios/entities/usuario.entity";

@Injectable()
export class PublicacionService {
    private productos: Producto[] = [];

    constructor(private readonly usuariosService: UsuariosService) { }

    ///PUBLICACION///
    // filtrar por id 
    getFiltroId(id: string) {
        return `Filtrar por id de producto o servicio para obtener su detalle `
    }

    getOfertas() {
        return [{nombre: 'Shampoo', precio: 10000, rebaja: '30%'},
                {nombre: 'Acondicionador', precio: 9000, rebaja: '40%'},
                {nombre: 'Tapsin', precio: 990, rebaja: '15%'}
        ];
    }

    getUltimosProductosComprados(){
        return [{nombre: 'Paracetamol', precio: 2000, fechaCompra: new Date()},
                {nombre: 'Cortauñas', precio: 2500, fechaCompra: new Date()},
                {nombre: 'Algodón', precio: 990, fechaCompra: new Date()}
        ];;
    }
}