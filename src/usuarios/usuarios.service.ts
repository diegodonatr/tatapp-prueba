import { BadRequestException, Injectable } from '@nestjs/common';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuariosService {
    usuarios: Usuario[] = []; //Ermin, acá hay que crear datos dummy

    getUsuarios(id: string){
        const dummyUsuario: Usuario = {
            id: 1,
            nombre: 'Juan Pérez',
            mail: 'juan@ejemplo.com',
            productosComprados: ['Shampoo', 'Jabón'],
        };
        return dummyUsuario;
        
        //const usuarioEncontrado: Usuario | undefined = this.usuarios.find((usuario) => usuario.id === +id);
        //if (!usuarioEncontrado){
            //throw new BadRequestException('Usuario no encontado');
        //}
        //return this.usuarios.find((usuario) => usuario.id === +id);
    }
}
