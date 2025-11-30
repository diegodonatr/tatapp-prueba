import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from 'typeorm';
import { Carrito } from 'src/carrito/entities/carrito.entity';
import { TipoUsuario } from '../enum/tipo-usuario.enum';

@Entity()
export class Usuario {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @CreateDateColumn({ type: 'timestamp' })
  creado: Date;

  @Column({ length: 100, unique: true })
  email: string;

  @Column({ length: 15, nullable: true, unique: true })
  rut: string;

  @Column({ length: 100, nullable: true })
  direccion: string;

  @Column({ type: 'enum', enum: TipoUsuario, default: TipoUsuario.CLIENTE, nullable: false })
  tipo: TipoUsuario

  @Column({ length: 50, nullable: true })
  telefono: string;

  @Column({ type: 'text', nullable: false })
  password: string; // esto se debe encriptar!!! ojo

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @OneToMany(() => Carrito, carrito => carrito.usuario)
  carritos: Carrito[];
}