import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { UsuarioDto } from './dto/usuario.dto';
import { TipoUsuario } from './enum/tipo-usuario.enum';

@Injectable()
export class UsuarioService {

    private usuarios: UsuarioDto[] = [];
    private nextUsuarioId = 1;

     constructor() {
    this.cargarUsuariosDummy();
  }

  private cargarUsuariosDummy() {
    const u1: UsuarioDto = {
      id: this.nextUsuarioId++,
      nombre: 'Diego',
      rut: '12345678-9',
      telefono: '912345678',
      correo: 'diego@donat.com',
      tipo: TipoUsuario.CLIENTE,
    };
    const u2: UsuarioDto = {
      id: this.nextUsuarioId++,
      nombre: 'Ermin',
      rut: '22222222-2',
      telefono: '912345679',
      correo: 'ermin@ejemplo.com',
      tipo: TipoUsuario.ADMIN,
    };
    const u3: UsuarioDto = {
      id: this.nextUsuarioId++,
      nombre: 'Valentina',
      rut: '77777777-7',
      telefono: '987654321',
      correo: 'val@villanueva.com',
      tipo: TipoUsuario.PROVEEDOR,
    };
    this.usuarios.push(u1, u2, u3);
  }

  getAllUsuarios(): UsuarioDto[] {
    return this.usuarios;
  }

  getUsuarioById(id: number): UsuarioDto {
    const found = this.usuarios.find(u => u.id === id);
    if (!found) throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    return found;
  }

  filtrarUsuarioPorTipo(tipo: TipoUsuario): UsuarioDto[] {
    return this.usuarios.filter(u => u.tipo === tipo);
  }

  crearNuevoUsuario(nuevoUsuario: UsuarioDto): UsuarioDto {
    if (this.usuarios.some(u => u.correo === nuevoUsuario.correo)) {
      throw new BadRequestException('El correo ya está en uso');
    }
    nuevoUsuario.id = this.nextUsuarioId++;
    this.usuarios.push(nuevoUsuario);
    return nuevoUsuario;
  }

  actualizarUsuario(id: number, cambios: Partial<UsuarioDto>): UsuarioDto {
    const usuario = this.getUsuarioById(id);
    Object.assign(usuario, cambios);
    return usuario;
  }

  eliminarUsuario(id: number) {
    const idx = this.usuarios.findIndex(u => u.id === id);
    if (idx === -1) throw new NotFoundException('Usuario no encontrado');
    this.usuarios.splice(idx, 1);
    return { deleted: true };
  }

  existsByEmail(correo: string): boolean {
    return this.usuarios.some(u => u.correo === correo);
  }
}
