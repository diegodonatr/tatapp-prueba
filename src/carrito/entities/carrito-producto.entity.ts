import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Carrito } from "./carrito.entity";
import { Producto } from "src/producto/entities/producto.entity";

@Entity()
export class CarritoProducto {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Carrito, carrito => carrito.productos, { onDelete: 'CASCADE' })
  carrito: Carrito;

  @ManyToOne(() => Producto, producto => producto.carritoProductos, { eager: true })
  producto: Producto;

  @Column({ type: 'int', default: 1 })
  cantidad: number;

  @Column({type: 'int'})
  precioUnitario: number;
}