import { Producto } from "src/productos/entities/producto.entity";

export class Usuario {
    constructor(
        public id: number,
        public nombre: string,
        public mail: string,
        public productosComprados: Producto[]
    ){};
}