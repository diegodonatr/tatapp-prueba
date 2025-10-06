import { Catalogo } from "src/catalogo/entities/catalogo.entity";

export class Carrito {
  constructor(
    public idUsuario: number,
    public itemsCarrito: Catalogo[]) {}
}