import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Producto } from "./producto.entity";

@Entity({ name: 'RESENIA'})
export class Resenia{
    @PrimaryGeneratedColumn()
    idResenia: number;

    @Column({type: 'varchar', length: 500})
    comentario: string;

    @Column({type: 'int'})
    calificacion: number;

    // @OneToMany(() => Producto, producto => producto.idResenia)
    // productos: Producto[];
}