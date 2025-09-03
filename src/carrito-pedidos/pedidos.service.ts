import { Injectable } from '@nestjs/common';
import { HistorialPedidoDto } from './dto/historial-pedido.dto';

@Injectable()
export class PedidosService {
    private listaHistorialPedidos: HistorialPedidoDto[] = []

    constructor(){
        this.inicializarPedidos();
    }

    inicializarPedidos() {
        const historialDePedidos1 = new HistorialPedidoDto();
        const historialDePedidos2 = new HistorialPedidoDto();

        historialDePedidos1.idPedido = '1';
        historialDePedidos1.nombreProducto = 'Acondicionador'
        historialDePedidos1.precio = 5000;

        historialDePedidos2.idPedido = '2';
        historialDePedidos2.nombreProducto = 'Cortauñas'
        historialDePedidos2.precio = 4990;

        this.listaHistorialPedidos.push(historialDePedidos1, historialDePedidos2);
    }

    ///PEDIDO///
    // Listar pedidos (historial)
    getPedidos(): HistorialPedidoDto[] {
        return this.listaHistorialPedidos;
    }

    // Detalle de un pedido
    getPedidoDetalle(pedidoId: string): HistorialPedidoDto {
        return this.listaHistorialPedidos[1];
    }

    //Repetir pedido (reordenar)
    reordenar(pedidoId: string) {
        return `Reordenar a partir del pedido → pedidoId=${pedidoId} (clonar al carrito)`;
    }

}
