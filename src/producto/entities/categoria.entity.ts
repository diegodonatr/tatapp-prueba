import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Producto } from "./producto.entity";
import { SubCategoria } from "./subcategoria.entity";

@Entity({ name: 'CATEGORIA'})
export class Categoria {

    @PrimaryGeneratedColumn()
    public id: number

    @Column({type: 'varchar', length: 100})
    public nombre: string

    @Column({type: 'tinyint'})
    public activo: boolean

    @OneToMany(() => Producto, producto => producto.idCategoria)
    productos: Producto[]

    @OneToMany(() => SubCategoria, subcategoria => subcategoria.categoria)
    subcategorias: SubCategoria[];
}