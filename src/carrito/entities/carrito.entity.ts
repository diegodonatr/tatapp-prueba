import { Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { CarritoProducto } from "./carrito-producto.entity";
import { Usuario } from "src/usuario/entities/usuario.entity";

@Entity()
export class Carrito {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Usuario, usuario => usuario.carritos, { eager: true })
  usuario: Usuario;

  @OneToMany(() => CarritoProducto, cp => cp.carrito, { cascade: true })
  productos: CarritoProducto[];
}