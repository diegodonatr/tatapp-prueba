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
    let listaAgregar: CarritoAgregarDTO[] = [];
    const productoDummy1 = new CarritoAgregarDTO();
    const productoDummy2 = new CarritoAgregarDTO();

    productoDummy1.publicacionId = '1';
    productoDummy1.cantidad = 1;
    
    productoDummy2.publicacionId = '2';
    productoDummy2.cantidad = 10;

    listaAgregar.push(productoDummy1, productoDummy2);

    return listaAgregar;
  }

  // Actualizar cantidad
  actualizarCantidad(publicacionId: string, dto: CarritoActualizarCantidadDTO) {
    return `Actualizar cantidad → publicaciónId y nuevaCantidad`;
  }

  // Eliminar producto o servicio
  eliminar(publicacionId: string) {
    return `Eliminar del carrito → publicaciónId=${publicacionId}`;
  }

  // Limpiar carrito
  limpiar() {
    return 'Limpiar todo el carrito';
  }
}
