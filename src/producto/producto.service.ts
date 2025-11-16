import { Injectable, NotFoundException } from '@nestjs/common';
import { Categoria } from './entities/categoria.entity';
import { TipoUsuario } from 'src/usuario/enum/tipo-usuario.enum';
import { ProductoDto } from './dto/producto.dto';
import { CategoriaDto } from './dto/categoria.dto';
import { ReseniaDto } from './dto/resenia.dto';
import { UsuarioDto } from 'src/usuario/dto/usuario.dto';
import { UpdateItemProductoDto } from './dto/update.producto.dto';


@Injectable()
export class ProductoService {
  private producto: ProductoDto[] = [];
  private categorias: CategoriaDto[] = [];
  private resenias: ReseniaDto[] = [];
  private usuarios: UsuarioDto[] = [];

  // Contadores para simular IDs autoincrementables de BD
  private nextProductoId = 1;
  private nextCategoriaId = 1;

  constructor(){
    this.cargarProductoDummy();
  }

  cargarProductoDummy() {
    this.producto = [];
    this.categorias = [];
    this.resenias = [];
    this.usuarios = [];
    this.nextProductoId = 1;  
    this.nextCategoriaId = 1;  

    const dummyCategoriaDto1 = new CategoriaDto();
    dummyCategoriaDto1.id = this.nextCategoriaId++; 
    dummyCategoriaDto1.nombre = 'Alimentos';
    dummyCategoriaDto1.activa = true;

    const dummyCategoriaDto2 = new CategoriaDto();
    dummyCategoriaDto2.id = this.nextCategoriaId++; 
    dummyCategoriaDto2.nombre = 'Salud';
    dummyCategoriaDto2.activa = true;

    const dummyCategoriaDto3 = new CategoriaDto();
    dummyCategoriaDto3.id = this.nextCategoriaId++;
    dummyCategoriaDto3.nombre = 'Belleza';
    dummyCategoriaDto3.activa = true;

    this.categorias.push(dummyCategoriaDto1, dummyCategoriaDto2, dummyCategoriaDto3);


    const dummyUsuarioDto1 = new UsuarioDto();
    dummyUsuarioDto1.nombre = 'Diego';
    dummyUsuarioDto1.rut = '77777777-7';
    dummyUsuarioDto1.telefono = '987654321';
    dummyUsuarioDto1.correo = 'diego@donat.com';
    dummyUsuarioDto1.tipo = TipoUsuario.ADMIN;

    const dummyUsuarioDto2 = new UsuarioDto();
    dummyUsuarioDto2.nombre = 'Ermin';
    dummyUsuarioDto2.rut = '77777777-7';
    dummyUsuarioDto2.telefono = '987654321';
    dummyUsuarioDto2.correo = 'ermin@volke.com';
    dummyUsuarioDto2.tipo = TipoUsuario.CLIENTE;

    const dummyUsuarioDto3 = new UsuarioDto();
    dummyUsuarioDto3.nombre = 'Valentina';
    dummyUsuarioDto3.rut = '77777777-7';
    dummyUsuarioDto3.telefono = '987654321';
    dummyUsuarioDto3.correo = 'valentina@villanueva.com';
    dummyUsuarioDto3.tipo = TipoUsuario.PROVEEDOR;

    this.usuarios.push(dummyUsuarioDto1, dummyUsuarioDto2, dummyUsuarioDto3);


    const dummyReseniaDto1 = new ReseniaDto();
    dummyReseniaDto1.texto = 'Muy buen producto';
    dummyReseniaDto1.calificacion = 9;
    dummyReseniaDto1.usuario = {id: 1, nombre: 'Diego'};

    const dummyReseniaDto2 = new ReseniaDto();
    dummyReseniaDto2.texto = 'Muy buen servicio';
    dummyReseniaDto2.calificacion = 9;
    dummyReseniaDto2.usuario = {id: 1, nombre: 'Ermin'};

    this.resenias.push(dummyReseniaDto1, dummyReseniaDto2);

    
    const dummyItemProductoDto1 = new ProductoDto();
    dummyItemProductoDto1.id = this.nextProductoId++; // 1
    dummyItemProductoDto1.tipo = 'producto';
    dummyItemProductoDto1.nombre = 'Leche en polvo 1 kg';
    dummyItemProductoDto1.descripcion = 'Bolsa de leche en polvo';
    dummyItemProductoDto1.precio = 5990;
    dummyItemProductoDto1.enOferta = true;
    dummyItemProductoDto1.descuento = 10;
    dummyItemProductoDto1.idCategoria = 1;
    dummyItemProductoDto1.ubicacionX = '888555';
    dummyItemProductoDto1.ubicacionY = '789555';
    dummyItemProductoDto1.reseniaTexto = dummyReseniaDto1.texto;
    dummyItemProductoDto1.reseniaPuntaje = dummyReseniaDto1.calificacion;

    const dummyItemProductoDto2 = new ProductoDto();
    dummyItemProductoDto2.id = this.nextProductoId++; // 2
    dummyItemProductoDto2.tipo = 'producto';
    dummyItemProductoDto2.nombre = 'Shampoo cubre canas';
    dummyItemProductoDto2.descripcion = 'Producto para cambiar, cubrir canas o realzar el color del cabello';
    dummyItemProductoDto2.precio = 25000;
    dummyItemProductoDto2.enOferta = true;
    dummyItemProductoDto2.descuento = 5;
    dummyItemProductoDto2.idCategoria = 2;
    dummyItemProductoDto2.ubicacionX = '888555';
    dummyItemProductoDto2.ubicacionY = '789555';
    dummyItemProductoDto2.reseniaTexto = dummyReseniaDto2.texto;
    dummyItemProductoDto2.reseniaPuntaje = dummyReseniaDto2.calificacion;

    this.producto.push(dummyItemProductoDto1, dummyItemProductoDto2);
    return this.producto;
  }

  getTodoElProducto(): ProductoDto[] {
    return this.producto;
  }

  filtrarProductoByCategoriaId(categoriaId: number): ProductoDto[] {
        const productosFiltrados = this.producto.filter((elemento) => elemento.idCategoria === categoriaId);
        if (productosFiltrados.length === 0) {
            throw new NotFoundException(`No se encontraron productos para la categoría con ID ${categoriaId}`);
        }
        // ⚠️ Podrías considerar lanzar NotFoundException si productosFiltrados.length === 0
        return productosFiltrados;
    }

    filtrarProductoByTexto(texto: string): ProductoDto[] {
        if (!texto || texto.trim() === '') {
             throw new NotFoundException(`Debe ingresar un texto para realizar la búsqueda.`);
        }
        const textoLowerCase = texto ? texto.toLowerCase() : '';
        const productosFiltrados = this.producto.filter((elemento) => 
            elemento.nombre.toLowerCase().includes(textoLowerCase) ||
            elemento.descripcion.toLowerCase().includes(textoLowerCase)
        );
        
        if (productosFiltrados.length === 0) {
             // 🛠️ Agregada NotFoundException
            throw new NotFoundException(`No se encontraron productos con el texto: "${texto}"`); 
        }

        return productosFiltrados;
  }
 
  getDetalleItem(idItem: number): ProductoDto {
    const item = this.producto.find((p) => p.id === idItem);
    if (!item) {
      // Importante: Lanza un error si no se encuentra
      throw new NotFoundException(`Producto con ID ${idItem} no encontrado`);
    }
    return item;
  }

  agregarItemAlProducto(itemNuevo: ProductoDto): ProductoDto {
    // Validamos que la categoría exista
    const categoria = this.categorias.find(
      (c) => c.id === itemNuevo.idCategoria,
    );
    if (!categoria) {
      throw new NotFoundException(
        `La categoría con ID ${itemNuevo.idCategoria} no existe`,
      );
    }

    // (Opcional: crear la reseña en this.resenias)
    // ...

    // Asignamos un nuevo ID
    itemNuevo.id = this.nextProductoId++;

    this.producto.push(itemNuevo);
    return itemNuevo;
  
    
  }
 

  // Servicios para el Home:

  getAllCategorias(): CategoriaDto[] {
    return this.categorias;
  }

  getOfertas(): ProductoDto[] {
    // Filtra por la propiedad enOferta, no solo el primero
    return this.producto.filter((p) => p.enOferta === true);
  }

  editarItemProducto(
    itemId: number,
    updateItemProductoDto: UpdateItemProductoDto,
  ): ProductoDto {
    // 1. Encontrar el producto
    const itemIndex = this.producto.findIndex((p) => p.id === itemId);
    if (itemIndex === -1) {
      throw new NotFoundException(`Producto con ID ${itemId} no encontrado`);
    }

    // 2. Obtener la referencia al item actual
    const itemActual = this.producto[itemIndex];

  // 3. Validar si la nueva categoría existe (si se está actualizando)
        if (updateItemProductoDto.idCategoria) {
            const categoria = this.categorias.find(
                (c) => c.id === updateItemProductoDto.idCategoria,
            );
            if (!categoria) {
                 throw new NotFoundException(
                    `La categoría con ID ${updateItemProductoDto.idCategoria} no existe`,
                );
            }
        }

        // 4. Aplicar las actualizaciones
        const itemActualizado = Object.assign(itemActual, updateItemProductoDto);

        // 5. Reemplazar en el array
        this.producto[itemIndex] = itemActualizado;

        return itemActualizado;
      }
    }