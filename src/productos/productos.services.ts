import { Injectable } from "@nestjs/common";
import { CatalogoService } from "./catalogo.service";
import { Producto } from "./entities/producto.entity";

@Injectable()
export class ProductosService {
  productos: Producto[] = [];

  getProductos() {
    const dummyProductos: Producto[] = [
      new Producto(
        1,
        'Shampoo',
        'Anticaspa',
        5000,
        'Lider',
        'Categoria 1',
        true
      ),
      new Producto(
        2,
        'Jabon',
        'Hidratante',
        2000,
        'Jumbo',
        'Categoria 2',
        false
      ),
    ];

    return dummyProductos;
  }
}


