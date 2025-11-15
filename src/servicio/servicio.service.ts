import { Injectable, NotFoundException } from '@nestjs/common';
import { ServicioDto } from './servicio.dto';
import { CategoriaDto } from 'src/producto/dto/categoria.dto'; // Usamos el DTO de categoría existente

@Injectable()
export class ServicioService {
    private servicios: ServicioDto[] = [];
    private nextServicioId = 1;
    // Asumimos que las categorías se cargan de otro servicio,
    // pero para el dummy usaremos un arreglo simple
    private categorias: CategoriaDto[] = [
        { id: 1, nombre: 'Salud', activa: true } as CategoriaDto,
        { id: 2, nombre: 'Belleza', activa: true } as CategoriaDto,
    ];

    constructor() {
        this.cargarServiciosDummy();
    }

    cargarServiciosDummy(): ServicioDto[] {
        this.servicios = [];
        this.nextServicioId = 2;

        const dummyServicio1: ServicioDto = {
            id: this.nextServicioId++,
            tipo: 'servicio',
            nombre: 'Viajes',
            descripcion: 'Ayuda en la compra de pasajes',
            precio: 50000,
            idCategoria: 1, 
            reseniaTexto: 'Muy útil y claro en la explicación.',
            reseniaPuntaje: 9,
        };

        const dummyServicio2: ServicioDto = {
            id: this.nextServicioId++,
            tipo: 'servicio',
            nombre: 'Masaje de Relajación',
            descripcion: 'Sesión de masaje corporal de 60 minutos.',
            precio: 30000,
            idCategoria: 2, // Belleza
            reseniaTexto: 'Excelente para aliviar el estrés.',
            reseniaPuntaje: 10,
        };

        this.servicios.push(dummyServicio1, dummyServicio2);
        return this.servicios;
    }

    // --- Métodos CRUD ---

    getAllServicios(): ServicioDto[] {
        return this.servicios;
    }

    getServicioById(id: number): ServicioDto {
        const servicio = this.servicios.find(s => s.id === id);
        if (!servicio) {
            throw new NotFoundException(`Servicio con ID ${id} no encontrado.`);
        }
        return servicio;
    }

    crearServicio(servicioNuevo: ServicioDto): ServicioDto {
        // Validar que la categoría exista (simulación simple)
        const categoria = this.categorias.find(c => c.id === servicioNuevo.idCategoria);
        if (!categoria) {
            throw new NotFoundException(`La categoría con ID ${servicioNuevo.idCategoria} no existe.`);
        }
        
        servicioNuevo.id = this.nextServicioId++;
        this.servicios.push(servicioNuevo);
        return servicioNuevo;
    }
}