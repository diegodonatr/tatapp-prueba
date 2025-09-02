import { Injectable } from '@nestjs/common';
import { HistorialPedidoDto } from './dto/historial-pedido.dto';

@Injectable()
export class PedidosService {
    
    ///PEDIDO///
    // Listar pedidos (historial)
    getPedidos(): HistorialPedidoDto[] {
        let listaHistorialPedidos: HistorialPedidoDto[] = [];

        const historialDePedidos1 = new HistorialPedidoDto();
        const historialDePedidos2 = new HistorialPedidoDto();

        historialDePedidos1.idPedido = '1';
        historialDePedidos1.nombreProducto = 'Acondicionador'
        historialDePedidos1.precio = 5000;

        historialDePedidos2.idPedido = '2';
        historialDePedidos2.nombreProducto = 'Cortauñas'
        historialDePedidos2.precio = 4990;

        listaHistorialPedidos.push(historialDePedidos1, historialDePedidos2);

        return listaHistorialPedidos;
    }

    // Detalle de un pedido
    getPedidoDetalle(pedidoId: string) {
        return `Mostrar detalle del pedido → pedidoId=${pedidoId}`;
    }

    //Repetir pedido (reordenar)
    reordenar(pedidoId: string) {
        return `Reordenar a partir del pedido → pedidoId=${pedidoId} (clonar al carrito)`;
    }

}
