import { Injectable, NotFoundException } from '@nestjs/common';
import { ServicioDto } from './servicio.dto';
import { CategoriaDto } from 'src/producto/dto/categoria.dto'; // Usamos el DTO de categoría existente
import { UpdateServicioDto } from './update-servicio.dto';

@Injectable()
export class ServicioService {
    private servicios: ServicioDto[] = [];
    private nextServicioId = 1;
    // Asumimos que las categorías se cargan de otro servicio,
    // pero para el dummy usaremos un arreglo simple
    private categorias: CategoriaDto[] = [
        { id: 1, nombre: 'Salud', activa: true } as CategoriaDto,
        { id: 2, nombre: 'Belleza', activa: true } as CategoriaDto,
        { id: 3, nombre: 'Tecnologia', activa: true} as CategoriaDto,
    ];

    constructor() {
        this.cargarServiciosDummy();
    }
    getAllCategoriasServicio(): CategoriaDto[] {
        // En una aplicación real, esto llamaría a un CategoryService o la base de datos.
        // Aquí retornamos las categorías dummy que inicializamos.
        return this.categorias;
    }

    cargarServiciosDummy(): ServicioDto[] {
        this.servicios = [];
        this.nextServicioId = 1;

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

    modificarServicio(id: number, updateData: UpdateServicioDto): ServicioDto {
        const index = this.servicios.findIndex(s => s.id === id);

        if (index === -1) {
            throw new NotFoundException(`Servicio con ID ${id} no encontrado para modificar.`);
        }

        const servicioActual = this.servicios[index];

        // 1. Validar si la nueva categoría existe (si se está actualizando)
        if (updateData.idCategoria) {
             const categoria = this.categorias.find(c => c.id === updateData.idCategoria);
             if (!categoria) {
                 throw new NotFoundException(`La categoría con ID ${updateData.idCategoria} no existe.`);
             }
        }

        // 2. Aplicar las actualizaciones al objeto existente
        const servicioActualizado = Object.assign(servicioActual, updateData);

        // 3. Reemplazar en el array (opcional si Object.assign ya lo modificó por referencia)
        this.servicios[index] = servicioActualizado;

        return servicioActualizado;
    }
    eliminarServicio(id: number): { mensaje: string } {
        const index = this.servicios.findIndex(s => s.id === id);

        if (index === -1) {
            throw new NotFoundException(`Servicio con ID ${id} no encontrado para eliminar.`);
        }

        // Eliminar 1 elemento en la posición 'index'
        this.servicios.splice(index, 1);

        return { mensaje: `Servicio con ID ${id} eliminado satisfactoriamente.` };
    }
}
