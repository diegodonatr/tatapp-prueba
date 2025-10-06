import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { CarritoService } from './carrito.service';
import { CatalogoDto } from 'src/catalogo/dto/catalogo.dto';

@Controller('carrito')
export class CarritoController {
  constructor(private readonly carritoService: CarritoService) {}

  // Mostrar resumen del carrito
  @Get('resumen')
  mostrarResumenDelCarrito(): CatalogoDto[] {
    return this.carritoService.mostrarResumenDelCarrito();
  }

  // Agregar un item al carrito (dummy)
  @Post('agregar')
  agregarItemAlCarrito(@Body() item: CatalogoDto): void {
    this.carritoService.agregarItemAlCarrito(item);
  }

  // Sumar o quitar 1 unidad de un item
  @Post('sumar-o-quitar')
  sumarOQuitarProductoServicioCarrito(): string {
    return this.carritoService.sumarOQuitarProductoServicioCarrito();
  }

  // Eliminar un item del carrito por id
  @Delete('eliminar/:idItem')
  eliminarItemDelCarrito(@Param('idItem') idItem: string): string {
    return this.carritoService.eliminarItemDelCarrito(Number(idItem));
  }

  // Limpiar todo el carrito
  @Delete('limpiar')
  limpiarTodoElCarrito(): string {
    return this.carritoService.limpiarTodoElCarrito();
  }

  // Obtener historial de pedidos
  @Get('historial')
  getHistorialDePedidos() {
    return this.carritoService.getHistorialDePedidos();
  }
}