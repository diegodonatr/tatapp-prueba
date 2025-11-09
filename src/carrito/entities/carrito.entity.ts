import { Producto } from "src/producto/entities/producto.entity";

export class Carrito {
  constructor(
    public idUsuario: string,
    public itemsCarrito: Producto[]) {}
}