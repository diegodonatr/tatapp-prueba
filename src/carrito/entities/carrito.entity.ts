import { Producto } from "src/producto/entities/producto.entity";

export class Carrito {
  constructor(
    public idUsuario: number,
    public itemsCarrito: Producto[]) {}
}