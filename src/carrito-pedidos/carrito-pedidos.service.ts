import { Injectable } from '@nestjs/common';
import { CreateCarritoPedidoDto } from './dto/carrito.resumen.dto ';
import { UpdateCarritoPedidoDto } from './dto/update-carrito-pedido.dto';
import { CarritoAgregarDTO } from './dto/agregar.carrito.dto';
import { CarritoActualizarCantidadDTO } from './dto/actualizar.carrito.dto';

@Injectable()
export class CarritoPedidosService {

  nombreModulo() {
    return 'Módulo: carrito-pedidos';
  }

  ///CARRITO///
  // Agregar producto/servicio
  agregar(dto: CarritoAgregarDTO) {
    return `Agregar al carrito → publicaciónId y cantidad`;
  }

  // Actualizar cantidad
  actualizarCantidad(publicacionId: string, dto: CarritoActualizarCantidadDTO) {
    return `Actualizar cantidad → publicaciónId y nuevaCantidad`;
  }

  // Eliminar producto o seervicio
  eliminar(publicacionId: string) {
    return `Eliminar del carrito → publicaciónId=${publicacionId}`;
  }

  // Limpiar carrito
  limpiar() {
    return 'Limpiar todo el carrito';
  }
}
