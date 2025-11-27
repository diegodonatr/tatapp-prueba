import { Injectable, PipeTransform, BadRequestException, NotFoundException } from '@nestjs/common';
import { ProductoService } from 'src/producto/producto.service';

@Injectable()
export class ProductoValidationPipe implements PipeTransform {

  constructor(private readonly productoService: ProductoService) {}

  async transform(value: any) {

    // Si el valor es número se valida como ID
    if (typeof value === 'number') {
      const productos = await this.productoService.getTodoElProducto();
      const existe = productos.some(p => p.id === value);

      if (!existe) {
        throw new NotFoundException(`No existe un producto con el ID ${value}`);
      }

      return value;
    }

    //  validamos nombre duplicado
    if (typeof value === 'object' && value !== null) {

      if (value.nombre) {
        const existeNombre = this.productoService.existsByName(value.nombre);

        if (existeNombre) {
          throw new BadRequestException(`Ya existe un producto llamado "${value.nombre}"`);
        }
      }

      return value;
    }

    return value;
  }
}

