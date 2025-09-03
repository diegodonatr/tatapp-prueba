import { Injectable } from "@nestjs/common";
import { PedidoResumenDTO } from "./dto/pedido.resumen.dto";

@Injectable()
export class CheckoutService {

getResumenCarrito () {
    const resumenCarrito = new PedidoResumenDTO();

    resumenCarrito.pedidoId = '1';
    resumenCarrito.total = 15;
    resumenCarrito.fecha = '2025-09-02';
    resumenCarrito.estado = 'CREADO';

    return resumenCarrito;
}
}