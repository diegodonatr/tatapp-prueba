import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'USUARIO' })
export class Usuario {

    @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

    @Column({ name: 'nombre', type: 'varchar', length: 20, nullable: false })
    nombre: string;

    @Column({ name: 'rut', type: 'varchar', length: 12, nullable: true })
    rut?: string;

    @Column({ name: 'telefono', type: 'varchar', length: 9, nullable: true })
    telefono?: string;

    @Column({ name: 'correo', type: 'varchar', length: 100, nullable: false })
    correo: string;

    @Column({ name: 'tipo', type: 'varchar', length:10, nullable: true })
    tipo?: string;
}

