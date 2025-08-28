import { Categoria } from "./categoria.entity";
import { Proveedor } from "./proveedor.entity";

export class Producto{
    constructor(
        public id: string,
        public titulo: string,
        public descripcion: string,
        public precio: number,
        public proveedor: Proveedor,
        public categoria: Categoria,
        public enOferta: boolean
    ){}
}