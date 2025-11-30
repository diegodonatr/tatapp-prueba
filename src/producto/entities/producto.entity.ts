import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "./categoria.entity";
import { SubCategoria } from "./subcategoria.entity";
import { CarritoProducto } from "src/carrito/entities/carrito-producto.entity";

@Entity({ name: 'PRODUCTO'})
export class Producto {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'varchar'})
    codigo: string;

    @Column({type: 'int'})
    tiendaId: number;
    
    @Column({type: 'varchar', length: 20}) // Esto está en definición
    tipo: string;

    @Column({type: 'varchar', length: 50})
    nombre: string;

    @Column({type: 'varchar', length: 50})
    descripcion: string;

    @Column({type: 'int'})
    precio: number;

    @Column({type: 'int'})
    precioDescuento: number;

    @Column({type: 'tinyint', default: 1, name: 'en_oferta'})
    enOferta: boolean;

    @Column({type: 'int'})
    descuento: number;

    @Column({ name: 'id_subcategoria', type: 'int'})
    subcategoriaId: number;

    @Column({type: 'int', name: 'id_resenia'})
    reseniaId: number;

    @Column({type: 'tinyint', default: 1})
    activo: boolean;

    @Column({type: 'longtext', nullable: true})
    imagen: string;

    @OneToMany(() => CarritoProducto, cp => cp.producto)
    carritoProductos: CarritoProducto[];
}