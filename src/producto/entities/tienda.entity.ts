import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Tienda {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: true })
  nombre: string;

  @Column({ length: 100, nullable: true })
  direccion: string;

  @Column({ type: 'tinyint', default: true })
  activo: boolean;
}