import { Categoria } from "./categoria.entity";
import { Resenia } from "./resenia.entity";

export type ItemTipo = 'producto' | 'servicio';
export class Catalogo {
    constructor(
        public id: number,
        public tipo: ItemTipo,
        public nombre: string,
        public descripcion: string,
        public precio: number,
        public enOferta: boolean,
        public descuento: number,
        public categoria: Categoria,
        public ubicacionX: string,
        public ubicacionY: string,
        public resenia: Resenia,
    ){};
}