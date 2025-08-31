import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { Producto } from "./entities/producto.entity";
import { UsuariosService } from "src/usuarios/usuarios.service";
import { Usuario } from "src/usuarios/entities/usuario.entity";

@Injectable()
export class PublicacionService {
    private productos: Producto[] = []; //Ermin: acá se deben crear datos dummy

    constructor(private readonly usuariosService: UsuariosService) { }

    ///PUBLICACION///
    // filtrar por id 
    getFiltroId(id: string) {
        return `Filtrar por id de producto o servicio para obtener su detalle `
    }

    getOfertas(): Producto[] {
        const productosEnOferta: Producto[] = [];
        for (const producto of this.productos) {
            if (producto.enOferta) {
                productosEnOferta.push(producto)
            }
        }

        return productosEnOferta;
    }

    getUltimosProductosComprados(idUsuario: string): Producto[] {
        const usuarioComprador: Usuario | undefined = this.usuariosService.getUsuarioById(idUsuario);
        if (!usuarioComprador) {
            throw new InternalServerErrorException('Error en el Backend');
        }
        return usuarioComprador.productosComprados;
    }

}