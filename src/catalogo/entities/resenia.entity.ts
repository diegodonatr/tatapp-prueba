import { Usuario } from "src/usuario/entities/usuario.entity";

export class Resenia {
    constructor(
        public id: number,
        public texto: string,
        public calificacion: number,
        public usuario: Usuario,
    ){};
}