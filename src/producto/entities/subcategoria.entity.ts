import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Categoria } from "./categoria.entity";
import { Producto } from "./producto.entity";


@Entity({ name: 'SUBCATEGORIA' })
export class SubCategoria {

  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column({ name: 'id_categoria', type: 'int', nullable: false })
  idCategoria: number;

  @ManyToOne(() => Categoria, categoria => categoria.subcategorias)
  @JoinColumn({ name: 'id_categoria' })
  categoria: Categoria;

  @Column({ name: 'id_producto', type: 'int', nullable: false })
  idProducto: number;

  @ManyToOne(() => Producto, producto => producto.id)
  @JoinColumn({ name: 'id_producto' })
  producto: Producto;

  @Column({ type: 'varchar', length: 100, nullable: false })
  nombre: string;

  @Column({ type: 'longtext', nullable: true })
  imagen: string;

  @Column({ type: 'tinyint', default: 1 })
  activo: boolean;
}