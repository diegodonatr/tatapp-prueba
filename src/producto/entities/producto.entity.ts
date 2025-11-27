import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "./categoria.entity";
import { SubCategoria } from "./subcategoria.entity";

@Entity({ name: 'PRODUCTO'})
export class Producto {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column({type: 'varchar', length: 20})
    tipo: string;

    @Column({type: 'varchar', length: 50})
    nombre: string;

    @Column({type: 'varchar', length: 50})
    descripcion: string;

    @Column({type: 'int'})
    precio: number;

    @Column({type: 'tinyint', default: 1, name: 'en_oferta'})
    enOferta: boolean;

    @Column({type: 'int'})
    descuento: number;

    @Column({ name: 'id_categoria', type: 'int'})
    idCategoria: number;

    @Column({type: 'varchar', length: 20})
    ubicacionX: string;

    @Column({type: 'varchar', length: 20})
    ubicacionY: string;

    // @ManyToOne(() => Resenia, resenia => resenia.productos, { eager: false })
    // @JoinColumn({ name: 'id_resenia'})
    @Column({type: 'varchar', length: 255, name: 'resenia_texto'})
    reseniaTexto: string;

    @Column({type: 'int', name: 'resenia_puntaje'})
    reseniaPuntaje: number;

    @ManyToOne(() => Categoria, categoria => categoria.productos)
    @JoinColumn({ name: 'id_categoria'})
    categoria: Categoria;

    @OneToMany(() => SubCategoria, subcategoria => subcategoria.producto)
    subcategorias: SubCategoria[];  
}