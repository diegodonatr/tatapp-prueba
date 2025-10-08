import { Injectable } from '@nestjs/common';
import { CatalogoService } from 'src/catalogo/catalogo.service';
import { CatalogoDto } from 'src/catalogo/dto/catalogo.dto';
import { CarritoDto } from './dto/carrito.dto';

@Injectable()
export class CarritoService {
  private carrito = new CarritoDto();

  constructor(private readonly catalogoService: CatalogoService){
    this.carrito.itemsCarrito = this.catalogoService.cargarCatalogoDummy();
  };

  agregarItemAlCarrito(item: CatalogoDto): CarritoDto {
    return this.carrito;
  }

  mostrarResumenDelCarrito(): CarritoDto{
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