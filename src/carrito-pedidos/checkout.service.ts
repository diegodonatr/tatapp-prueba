import { Injectable } from "@nestjs/common";

@Injectable()
export class CheckoutService {

getResumenCarrito () {
    return "Resumen de carrito de compras antes de pagar"
}

}