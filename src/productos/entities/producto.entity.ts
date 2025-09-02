import { Categoria } from "./categoria.entity";
import { Proveedor } from "./proveedor.entity";

export class Producto{
    constructor(
        public id: number,
        public titulo: string,
        public descripcion: string,
        public precio: number,
        public proveedor: string,
        public categoria: string,
        public enOferta: boolean
    ){}
}