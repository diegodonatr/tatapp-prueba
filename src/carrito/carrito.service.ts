import { Injectable } from '@nestjs/common';
import { CatalogoService } from 'src/catalogo/catalogo.service';
import { CatalogoDto } from 'src/catalogo/dto/catalogo.dto';

@Injectable()
export class CarritoService {
  private carrito: CatalogoDto[] = [];

  constructor(private readonly catalogoService: CatalogoService){
    this.carrito = this.catalogoService.cargarCatalogoDummy();
  };

  agregarItemAlCarrito(item: CatalogoDto): CatalogoDto {
    this.carrito.push(item);
    return item;
  }

  mostrarResumenDelCarrito(): CatalogoDto[]{
    return this.carrito;
  }

  sumarOQuitarProductoServicioCarrito(itemId: number): string {
    return 'Suma 1 o quita 1 de un elemento del carrito';
  }

  eliminarItemDelCarrito(itemId: number): string {
    return `Se eliminará el producto con id ${itemId}`;
  }

  limpiarTodoElCarrito(): string {
    return 'Se limpiará todo el carrito'
  }

  getHistorialDePedidos(usuarioId: number): string {
    return 'Se retorna un historial de pedidos'
  }

}