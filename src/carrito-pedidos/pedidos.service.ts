import { Injectable } from '@nestjs/common';

@Injectable()
export class PedidosService {
    
    ///PEDIDO///
    // Listar pedidos (historial)
    getPedidos() {
        return 'Listar historial de pedidos del usuario ';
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
