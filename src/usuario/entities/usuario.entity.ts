import { TipoUsuario } from "../enum/tipo-usuario.enum";

export class Usuario {
    constructor(
        public id: number,
        public nombre: string,
        public rut: string,
        public telefono: string,
        public correo: string,
        public tipo: TipoUsuario
    ){};
}