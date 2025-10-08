import { Injectable } from '@nestjs/common';
import { UsuarioDto } from './dto/usuario.dto';
import { TipoUsuario } from './enum/tipo-usuario.enum';

@Injectable()
export class UsuarioService {

    private usuarios: UsuarioDto[] = [];

    constructor(){
        this.cargarUsuariosDummy();
    }

    getAllUsuarios(): UsuarioDto[] {
        return this.usuarios;
    }

    getUsuarioById(usuarioId: number): UsuarioDto {
        return this.usuarios[0];
    }

    cargarUsuariosDummy() {
        const dummyUsuarioDto1 = new UsuarioDto();
        dummyUsuarioDto1.nombre = 'Diego';
        dummyUsuarioDto1.rut = '77777777-7';
        dummyUsuarioDto1.telefono = '987654321'
        dummyUsuarioDto1.correo = 'diego@donat.com'
        dummyUsuarioDto1.tipo = TipoUsuario.CLIENTE;

        const dummyUsuarioDto2 = new UsuarioDto();
        dummyUsuarioDto2.nombre = 'Ermin';
        dummyUsuarioDto2.rut = '77777777-7';
        dummyUsuarioDto2.telefono = '987654321'
        dummyUsuarioDto2.correo = 'ermin@volke.com'
        dummyUsuarioDto2.tipo = TipoUsuario.ADMIN;

        const dummyUsuarioDto3 = new UsuarioDto();
        dummyUsuarioDto3.nombre = 'Valentina';
        dummyUsuarioDto3.rut = '77777777-7';
        dummyUsuarioDto3.telefono = '987654321'
        dummyUsuarioDto3.correo = 'vale@villanueva.com'
        dummyUsuarioDto3.tipo = TipoUsuario.PROVEEDOR;

        this.usuarios.push(dummyUsuarioDto1, dummyUsuarioDto2, dummyUsuarioDto3);
    }

    crearNuevoUsuario(nuevoUsuario: UsuarioDto): UsuarioDto {
        this.usuarios.push(nuevoUsuario);
        return nuevoUsuario;
    }
}