import { Injectable } from '@nestjs/common';
import { CatalogoService } from 'src/catalogo/catalogo.service';
import { CatalogoDto } from 'src/catalogo/dto/catalogo.dto';

@Injectable()
export class CarritoService {
  private carrito: CatalogoDto[] = [];

  constructor(private readonly catalogoService: CatalogoService){
    const itemsCatalogo = this.catalogoService.cargarCatalogoDummy();
  };

  agregarItemAlCarrito(item: CatalogoDto): void {
    this.carrito.push(item)
  }

  mostrarResumenDelCarrito(): CatalogoDto[]{
    return this.carrito;
  }

  sumarOQuitarProductoServicioCarrito(categoriaId): string {
    return 'Suma 1 o quita 1 de un elemento del carrito';
  }

  eliminarItemDelCarrito(itemId: number): string {
    return `Se eliminará el producto con id ${itemId}`;
  }

  limpiarTodoElCarrito(): string {
    return 'Se limpiará todo el carrito'
  }

  getHistorialDePedidos(iteusuarioIdmId): string {
    return 'Se retorna un historial de pedidos'
  }

}