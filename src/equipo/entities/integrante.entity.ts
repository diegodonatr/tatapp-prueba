import { AreasEquipo, } from "../enum/areas-equipo.enum";

export class Integrante {
    constructor(
        public rut: string,
        public nombre: string,
        public area: AreasEquipo,
        public lider: boolean
    ){}
}