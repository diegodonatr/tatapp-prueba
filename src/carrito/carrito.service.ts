import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ProductoService } from 'src/producto/producto.service';
import { ProductoDto } from 'src/producto/dto/producto.dto';
import { CarritoDto } from './dto/carrito.dto';
import { PedidoDto } from './dto/pedido.dto';
import { CheckoutDto } from './dto/checkout.dto';

@Injectable()
export class CarritoService {
  private carrito = new CarritoDto();
  private pedidos : PedidoDto[] = [];
  private nextPedidoId = 1 ;

  constructor(private readonly productoService: ProductoService){
   // this.carrito.itemsCarrito = this.productoService.cargarProductoDummy();
  };
  agregarItemAlCarrito(item: ProductoDto): CarritoDto {
        this.carrito.itemsCarrito.push(item);
        return this.carrito;
  }

  agregarItemAlCarritoPorId(itemId: number): CarritoDto {
        // Usa ProductoService para obtener el ProductoDto del catálogo
        let item: ProductoDto;
        try {
            item = this.productoService.getDetalleItem(itemId);
        } catch (error) {
            // Si el producto no existe en el catálogo, lanza un error 404
            if (error instanceof NotFoundException) {
                throw new NotFoundException(`Producto con ID ${itemId} no encontrado en el catálogo.`);
            }
            throw error;
        }

        // Agrega el item encontrado al carrito
        this.carrito.itemsCarrito.push(item);
        return this.carrito;
  }

  mostrarResumenDelCarrito(): CarritoDto{
    return this.carrito;
  }

  eliminarItemDelCarrito(itemId: number): string {
    const index = this.carrito.itemsCarrito.findIndex(p => p.id === itemId);
    if (index > -1) {
      this.carrito.itemsCarrito.splice(index, 1);
    return `Se eliminará el producto con id ${itemId}`;
  }
    throw new NotFoundException(`Producto con id ${itemId} no encontrado en el carrito.`);
}

  limpiarTodoElCarrito(): string {
    this.carrito.itemsCarrito = [];
    return 'Se limpiará todo el carrito'
  }

  finalizarCompra(checkoutDto: CheckoutDto): PedidoDto {
    if (!this.carrito.itemsCarrito || this.carrito.itemsCarrito.length === 0) {
      throw new BadRequestException('El carrito está vacío, no se puede finalizar la compra');
    }

    const total = this.carrito.itemsCarrito.reduce(
      (sum, item) => sum + item.precio, 
      0,
    );
    const nuevoPedido = new PedidoDto();
    nuevoPedido.id = this.nextPedidoId++;
    nuevoPedido.usuarioId = checkoutDto.usuarioId;
    nuevoPedido.items = [...this.carrito.itemsCarrito]; 
    nuevoPedido.total = total;
    nuevoPedido.direccion = checkoutDto.direccion;
    nuevoPedido.metodoPago = checkoutDto.metodoPago;
    nuevoPedido.estado = 'procesando'; 
    nuevoPedido.fecha = new Date().toISOString();
    this.pedidos.push(nuevoPedido);
    this.carrito.itemsCarrito = [];
    return nuevoPedido;
  }

  getHistorialDePedidos(usuarioId: number): PedidoDto[] { 
    const historial = this.pedidos.filter(p => p.usuarioId === usuarioId);
    return historial;
  }


}